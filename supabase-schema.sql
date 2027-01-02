-- WISH-POSTCARD UNIVERSALEON v25 · Real Supabase Credit Ledger Schema
-- Paste and run in Supabase SQL Editor once your project is resumed.

CREATE EXTENSION IF NOT EXISTS pgcrypto;

-- 1. Credit Accounts (per email, non-negative balance constraint)
CREATE TABLE IF NOT EXISTS public.credit_accounts (
    email TEXT PRIMARY KEY,
    balance_krw INTEGER NOT NULL DEFAULT 0 CHECK (balance_krw >= 0),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 2. Immutable Credit Ledger (idempotent on payment_id)
CREATE TABLE IF NOT EXISTS public.credit_ledger (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    email TEXT NOT NULL REFERENCES public.credit_accounts(email) ON DELETE CASCADE,
    payment_id TEXT UNIQUE,
    order_id TEXT,
    delta_krw INTEGER NOT NULL,
    reason TEXT NOT NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 3. Postcard & Credit Orders
CREATE TABLE IF NOT EXISTS public.postcard_orders (
    order_id TEXT PRIMARY KEY,
    email TEXT,
    planet_id INTEGER,
    char_count INTEGER DEFAULT 0,
    amount_krw INTEGER NOT NULL DEFAULT 0,
    status TEXT NOT NULL DEFAULT 'pending',
    payment_status TEXT,
    payment_id TEXT,
    pay_currency TEXT,
    actually_paid NUMERIC,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Enable Row Level Security (block all direct anon/public access)
ALTER TABLE public.credit_accounts ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.credit_ledger ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.postcard_orders ENABLE ROW LEVEL SECURITY;

-- Service-role-only atomic RPC: Top up credits idempotently
CREATE OR REPLACE FUNCTION public.apply_credit_topup(
    p_email TEXT,
    p_payment_id TEXT,
    p_order_id TEXT,
    p_amount_krw INTEGER,
    p_reason TEXT DEFAULT 'credit_pack_topup'
)
RETURNS TABLE (
    applied BOOLEAN,
    email TEXT,
    balance_krw INTEGER
)
LANGUAGE plpgsql
SECURITY DEFINER
AS $$
DECLARE
    v_email TEXT := LOWER(TRIM(p_email));
    v_existing_balance INTEGER;
BEGIN
    IF v_email IS NULL OR v_email = '' THEN
        RAISE EXCEPTION 'email is required';
    END IF;
    IF p_amount_krw IS NULL OR p_amount_krw <= 0 THEN
        RAISE EXCEPTION 'amount_krw must be positive';
    END IF;

    -- Ensure account row exists
    INSERT INTO public.credit_accounts (email, balance_krw, updated_at)
    VALUES (v_email, 0, NOW())
    ON CONFLICT (email) DO NOTHING;

    -- Idempotency check via unique payment_id
    IF p_payment_id IS NOT NULL AND EXISTS (
        SELECT 1 FROM public.credit_ledger WHERE payment_id = p_payment_id
    ) THEN
        SELECT ca.balance_krw INTO v_existing_balance
        FROM public.credit_accounts ca
        WHERE ca.email = v_email;
        RETURN QUERY SELECT FALSE, v_email, COALESCE(v_existing_balance, 0);
        RETURN;
    END IF;

    INSERT INTO public.credit_ledger (email, payment_id, order_id, delta_krw, reason)
    VALUES (v_email, p_payment_id, p_order_id, p_amount_krw, COALESCE(p_reason, 'credit_pack_topup'));

    UPDATE public.credit_accounts
    SET balance_krw = credit_accounts.balance_krw + p_amount_krw,
        updated_at = NOW()
    WHERE credit_accounts.email = v_email
    RETURNING credit_accounts.balance_krw INTO v_existing_balance;

    RETURN QUERY SELECT TRUE, v_email, v_existing_balance;
END;
$$;

-- Service-role-only atomic RPC: Spend credits for a single postcard
CREATE OR REPLACE FUNCTION public.spend_credit_for_postcard(
    p_email TEXT,
    p_order_id TEXT,
    p_planet_id INTEGER,
    p_char_count INTEGER,
    p_amount_krw INTEGER,
    p_reason TEXT DEFAULT 'postcard_spend'
)
RETURNS TABLE (
    success BOOLEAN,
    email TEXT,
    spent_krw INTEGER,
    balance_krw INTEGER
)
LANGUAGE plpgsql
SECURITY DEFINER
AS $$
DECLARE
    v_email TEXT := LOWER(TRIM(p_email));
    v_balance INTEGER;
BEGIN
    IF v_email IS NULL OR v_email = '' THEN
        RAISE EXCEPTION 'email is required';
    END IF;
    IF p_amount_krw IS NULL OR p_amount_krw <= 0 THEN
        RAISE EXCEPTION 'amount_krw must be positive';
    END IF;

    SELECT ca.balance_krw INTO v_balance
    FROM public.credit_accounts ca
    WHERE ca.email = v_email
    FOR UPDATE;

    IF v_balance IS NULL OR v_balance < p_amount_krw THEN
        RETURN QUERY SELECT FALSE, v_email, 0, COALESCE(v_balance, 0);
        RETURN;
    END IF;

    UPDATE public.credit_accounts
    SET balance_krw = credit_accounts.balance_krw - p_amount_krw,
        updated_at = NOW()
    WHERE credit_accounts.email = v_email
    RETURNING credit_accounts.balance_krw INTO v_balance;

    INSERT INTO public.credit_ledger (email, payment_id, order_id, delta_krw, reason)
    VALUES (v_email, NULL, p_order_id, -p_amount_krw, COALESCE(p_reason, 'postcard_spend'));

    INSERT INTO public.postcard_orders (order_id, email, planet_id, char_count, amount_krw, status, payment_status, updated_at)
    VALUES (p_order_id, v_email, p_planet_id, COALESCE(p_char_count, 0), p_amount_krw, 'paid_by_credit', 'finished', NOW())
    ON CONFLICT (order_id) DO NOTHING;

    RETURN QUERY SELECT TRUE, v_email, p_amount_krw, v_balance;
END;
$$;

REVOKE ALL ON FUNCTION public.apply_credit_topup(TEXT, TEXT, TEXT, INTEGER, TEXT) FROM PUBLIC;
REVOKE ALL ON FUNCTION public.spend_credit_for_postcard(TEXT, TEXT, INTEGER, INTEGER, INTEGER, TEXT) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.apply_credit_topup(TEXT, TEXT, TEXT, INTEGER, TEXT) TO service_role;
GRANT EXECUTE ON FUNCTION public.spend_credit_for_postcard(TEXT, TEXT, INTEGER, INTEGER, INTEGER, TEXT) TO service_role;
