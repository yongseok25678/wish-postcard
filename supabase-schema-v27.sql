-- =============================================================================
-- WISH-POSTCARD UNIVERSALEON v27 — Admin, Postcards, Moderation & Audit Schema
-- Run in Supabase SQL Editor (idempotent, safe to re-run).
-- =============================================================================

-- 1) Customer postcards & wishes synced from frontend
CREATE TABLE IF NOT EXISTS public.postcards (
    id TEXT PRIMARY KEY,
    email TEXT NOT NULL DEFAULT '',
    title TEXT NOT NULL DEFAULT '',
    wish_text TEXT NOT NULL DEFAULT '',
    planet_id INTEGER NOT NULL DEFAULT 0,
    planet_name TEXT NOT NULL DEFAULT '',
    status TEXT NOT NULL DEFAULT 'active' CHECK (status IN ('active', 'achieved', 'deleted')),
    achieved_at TIMESTAMPTZ,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE INDEX IF NOT EXISTS idx_postcards_email ON public.postcards (email);
CREATE INDEX IF NOT EXISTS idx_postcards_status ON public.postcards (status);
CREATE INDEX IF NOT EXISTS idx_postcards_created_at ON public.postcards (created_at DESC);

-- 2) User-submitted edit/delete/report moderation requests
CREATE TABLE IF NOT EXISTS public.moderation_requests (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    postcard_id TEXT NOT NULL,
    requester_email TEXT NOT NULL DEFAULT '',
    request_type TEXT NOT NULL CHECK (request_type IN ('edit', 'delete', 'report')),
    reason TEXT NOT NULL DEFAULT '',
    requested_text TEXT NOT NULL DEFAULT '',
    status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'resolved', 'rejected')),
    handled_by TEXT,
    handled_at TIMESTAMPTZ,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE INDEX IF NOT EXISTS idx_modreq_status ON public.moderation_requests (status);
CREATE INDEX IF NOT EXISTS idx_modreq_postcard_id ON public.moderation_requests (postcard_id);

-- 3) Staff permissions (explicit Owner approval required before access)
CREATE TABLE IF NOT EXISTS public.staff_permissions (
    email TEXT PRIMARY KEY,
    display_name TEXT NOT NULL DEFAULT '',
    status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'approved', 'revoked')),
    can_view_all BOOLEAN NOT NULL DEFAULT FALSE,
    can_edit BOOLEAN NOT NULL DEFAULT FALSE,
    can_delete BOOLEAN NOT NULL DEFAULT FALSE,
    approved_by TEXT,
    approved_at TIMESTAMPTZ,
    access_token_hash TEXT,
    requested_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 4) Admin & staff immutable audit log
CREATE TABLE IF NOT EXISTS public.admin_audit_log (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    actor_email TEXT NOT NULL,
    actor_role TEXT NOT NULL,
    action TEXT NOT NULL,
    target_type TEXT NOT NULL DEFAULT '',
    target_id TEXT NOT NULL DEFAULT '',
    detail TEXT NOT NULL DEFAULT '',
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE INDEX IF NOT EXISTS idx_audit_created_at ON public.admin_audit_log (created_at DESC);

-- Enable Row Level Security (service_role bypasses / explicitly granted below)
ALTER TABLE public.postcards ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.moderation_requests ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.staff_permissions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.admin_audit_log ENABLE ROW LEVEL SECURITY;

-- Explicit grants to service_role (prevents PostgREST 403 / 42501 errors)
GRANT ALL ON TABLE public.postcards TO service_role;
GRANT ALL ON TABLE public.moderation_requests TO service_role;
GRANT ALL ON TABLE public.staff_permissions TO service_role;
GRANT ALL ON TABLE public.admin_audit_log TO service_role;

-- Reload PostgREST schema cache immediately
NOTIFY pgrst, 'reload schema';
