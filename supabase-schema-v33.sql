-- =============================================================================
-- WISH-POSTCARD UNIVERSALEON v33 — Vault Password & Email Reset Schema
-- Idempotent migration (safe to re-run in Supabase SQL Editor).
-- Passwords and 6-digit reset codes are stored ONLY as per-user salted hashes.
-- =============================================================================

CREATE TABLE IF NOT EXISTS public.vault_credentials (
    email TEXT PRIMARY KEY,
    password_hash TEXT NOT NULL,
    password_salt TEXT NOT NULL,
    password_version INTEGER NOT NULL DEFAULT 1,
    reset_count INTEGER NOT NULL DEFAULT 0,
    is_locked BOOLEAN NOT NULL DEFAULT FALSE,
    last_changed_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    last_unlocked_at TIMESTAMPTZ,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.vault_reset_codes (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    email TEXT NOT NULL,
    code_hash TEXT NOT NULL,
    code_salt TEXT NOT NULL,
    attempts INTEGER NOT NULL DEFAULT 0,
    used BOOLEAN NOT NULL DEFAULT FALSE,
    expires_at TIMESTAMPTZ NOT NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE INDEX IF NOT EXISTS idx_vault_reset_email ON public.vault_reset_codes (email, created_at DESC);

-- Enable RLS (backend service_role only)
ALTER TABLE public.vault_credentials ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.vault_reset_codes ENABLE ROW LEVEL SECURITY;

-- Explicit grants to service_role (prevents 403 / 42501)
GRANT ALL ON TABLE public.vault_credentials TO service_role;
GRANT ALL ON TABLE public.vault_reset_codes TO service_role;

NOTIFY pgrst, 'reload schema';
