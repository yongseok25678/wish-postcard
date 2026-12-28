// WISH-POSTCARD UNIVERSALEON v27 — Server-Side Admin, RBAC, Moderation & Audit API
// Security model:
// - NEVER trusts email alone.
// - Owner requires BOTH email === ADMIN_EMAIL (default yongseok25678@gmail.com)
//   AND constant-time match against process.env.ADMIN_ACCESS_TOKEN.
// - Staff requires DB row staff_permissions.status === 'approved'
//   AND constant-time match of SHA-256(token) against access_token_hash.
// - Fails closed if ADMIN_ACCESS_TOKEN or Supabase env vars are missing.
import crypto from 'crypto';

const DEFAULT_ADMIN_EMAIL = 'yongseok25678@gmail.com';

function sha256Hex(value) {
    return crypto.createHash('sha256').update(String(value || ''), 'utf8').digest('hex');
}

function safeEqual(a, b) {
    const ba = Buffer.from(String(a || ''), 'utf8');
    const bb = Buffer.from(String(b || ''), 'utf8');
    if (ba.length !== bb.length || ba.length === 0) return false;
    return crypto.timingSafeEqual(ba, bb);
}

function normalizeEmail(raw) {
    return String(raw || '').trim().toLowerCase();
}

function getSupabaseConfig() {
    const url = String(process.env.SUPABASE_URL || '').trim().replace(/\/+$/, '');
    const key = String(process.env.SUPABASE_SERVICE_ROLE_KEY || '').trim();
    if (!url || !key) return null;
    return { url, key };
}

function getAdminConfig() {
    return {
        adminEmail: normalizeEmail(process.env.ADMIN_EMAIL || DEFAULT_ADMIN_EMAIL),
        adminToken: String(process.env.ADMIN_ACCESS_TOKEN || '').trim()
    };
}

async function sbFetch(sb, path, opts = {}) {
    const res = await fetch(`${sb.url}/rest/v1/${path}`, {
        method: opts.method || 'GET',
        headers: {
            apikey: sb.key,
            Authorization: `Bearer ${sb.key}`,
            'Content-Type': 'application/json',
            Prefer: opts.prefer || 'return=representation',
            ...(opts.headers || {})
        },
        body: opts.body ? JSON.stringify(opts.body) : undefined
    });
    const text = await res.text();
    let data = null;
    try { data = text ? JSON.parse(text) : null; } catch (_) { data = text; }
    if (!res.ok) {
        const err = new Error(`Supabase ${res.status}: ${typeof data === 'string' ? data : JSON.stringify(data)}`);
        err.status = res.status;
        err.payload = data;
        throw err;
    }
    return data;
}

async function writeAuditLog(sb, actor, action, targetType, targetId, detail) {
    if (!sb) return;
    try {
        await sbFetch(sb, 'admin_audit_log', {
            method: 'POST',
            prefer: 'return=minimal',
            body: {
                actor_email: actor.email,
                actor_role: actor.role,
                action: String(action || ''),
                target_type: String(targetType || ''),
                target_id: String(targetId || ''),
                detail: String(detail || '').slice(0, 500)
            }
        });
    } catch (e) {
        console.warn('[v27 admin] audit log failed:', e.message);
    }
}

function extractAuthCredentials(req, body) {
    const authHeader = String((req.headers && req.headers.authorization) || '');
    const bearer = authHeader.toLowerCase().startsWith('bearer ') ? authHeader.slice(7).trim() : '';
    const headerToken = String((req.headers && (req.headers['x-admin-token'] || req.headers['x-staff-token'])) || '').trim();
    const headerEmail = String((req.headers && (req.headers['x-admin-email'] || req.headers['x-actor-email'])) || '').trim();
    const token = bearer || headerToken || String((body && body.token) || '').trim();
    const email = normalizeEmail(headerEmail || (body && body.email) || (req.query && req.query.email) || '');
    return { email, token };
}

/**
 * Pure RBAC resolver (also exported for local unit testing).
 * Returns { ok, status, error, actor }
 */
async function resolveActorAuth({ email, token, adminConfig, sb, lookupStaff }) {
    const normEmail = normalizeEmail(email);
    const tok = String(token || '').trim();
    if (!normEmail || !tok) {
        return { ok: false, status: 401, error: '인증 이메일과 관리자 토큰이 필요합니다.' };
    }

    // 1) Owner check (fail closed if ADMIN_ACCESS_TOKEN is not configured)
    if (normEmail === adminConfig.adminEmail) {
        if (!adminConfig.adminToken) {
            return { ok: false, status: 503, error: 'ADMIN_ACCESS_TOKEN 환경변수가 Vercel에 아직 설정되지 않았습니다.' };
        }
        if (!safeEqual(tok, adminConfig.adminToken)) {
            return { ok: false, status: 401, error: '오너 관리자 토큰이 일치하지 않습니다.' };
        }
        return {
            ok: true,
            status: 200,
            actor: {
                email: normEmail,
                role: 'owner',
                freePass: true,
                permissions: { can_view_all: true, can_edit: true, can_delete: true, can_manage_staff: true }
            }
        };
    }

    // 2) Staff check (must be explicitly approved by Owner in staff_permissions)
    let staffRow = null;
    if (typeof lookupStaff === 'function') {
        staffRow = await lookupStaff(normEmail);
    } else if (sb) {
        const rows = await sbFetch(sb, `staff_permissions?email=eq.${encodeURIComponent(normEmail)}&select=*`);
        staffRow = Array.isArray(rows) ? rows[0] : null;
    } else {
        return { ok: false, status: 503, error: 'Supabase가 아직 연결되지 않아 직원 권한을 확인할 수 없습니다.' };
    }

    if (!staffRow) {
        return { ok: false, status: 403, error: '등록된 관리자 또는 직원 계정이 아닙니다.' };
    }
    if (staffRow.status === 'pending') {
        return { ok: false, status: 403, error: '오너 승인 대기 중인 계정입니다. 승인 전에는 접근할 수 없습니다.' };
    }
    if (staffRow.status !== 'approved') {
        return { ok: false, status: 403, error: '회수되었거나 비활성화된 직원 계정입니다.' };
    }
    const expectedHash = String(staffRow.access_token_hash || '').trim();
    const actualHash = sha256Hex(tok);
    if (!expectedHash || !safeEqual(actualHash, expectedHash)) {
        return { ok: false, status: 401, error: '직원 접속 토큰이 일치하지 않습니다.' };
    }

    return {
        ok: true,
        status: 200,
        actor: {
            email: normEmail,
            role: 'staff',
            freePass: false,
            permissions: {
                can_view_all: Boolean(staffRow.can_view_all),
                can_edit: Boolean(staffRow.can_edit),
                can_delete: Boolean(staffRow.can_delete),
                can_manage_staff: false
            }
        }
    };
}

function sendJson(res, status, obj) {
    res.statusCode = status;
    res.setHeader('Content-Type', 'application/json; charset=utf-8');
    res.setHeader('Cache-Control', 'no-store');
    res.end(JSON.stringify(obj));
}

async function readJsonBody(req) {
    if (req.body && typeof req.body === 'object') return req.body;
    if (typeof req.body === 'string') {
        try { return JSON.parse(req.body); } catch (_) { return {}; }
    }
    return new Promise((resolve) => {
        let raw = '';
        req.on('data', (chunk) => { raw += chunk; });
        req.on('end', () => {
            try { resolve(raw ? JSON.parse(raw) : {}); } catch (_) { resolve({}); }
        });
        req.on('error', () => resolve({}));
    });
}

async function handler(req, res) {
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization, X-Admin-Token, X-Admin-Email, X-Staff-Token, X-Actor-Email');
    if (req.method === 'OPTIONS') { res.statusCode = 204; res.end(); return; }

    const sb = getSupabaseConfig();
    const adminConfig = getAdminConfig();
    const query = req.query || {};
    const body = req.method === 'POST' ? await readJsonBody(req) : {};
    const action = String(body.action || query.action || '').trim();

    try {
        // ---- PUBLIC / USER ACTIONS (graceful offline fallback when Supabase isn't connected) ----
        if (req.method === 'POST' && action === 'sync-postcard') {
            if (!sb) return sendJson(res, 200, { ok: true, configured: false });
            const p = body.postcard || {};
            const id = String(p.id || '').trim();
            if (!id) return sendJson(res, 400, { ok: false, error: 'postcard.id required' });
            const row = {
                id,
                email: normalizeEmail(p.email || ''),
                title: String(p.title || '').slice(0, 120),
                wish_text: String(p.wish_text || p.fullText || '').slice(0, 6000),
                planet_id: Number(p.planet_id ?? p.planetId ?? 0) || 0,
                planet_name: String(p.planet_name || p.destination || '').slice(0, 120),
                status: ['active', 'achieved', 'deleted'].includes(p.status) ? p.status : (p.achieved ? 'achieved' : 'active'),
                achieved_at: p.achieved_at || (p.achieved ? new Date().toISOString() : null),
                updated_at: new Date().toISOString()
            };
            await sbFetch(sb, 'postcards?on_conflict=id', {
                method: 'POST',
                headers: { Prefer: 'resolution=merge-duplicates,return=representation' },
                body: row
            });
            return sendJson(res, 200, { ok: true, configured: true, id });
        }

        if (req.method === 'POST' && action === 'user-delete-postcard') {
            const id = String(body.id || '').trim();
            const email = normalizeEmail(body.email || '');
            if (!id) return sendJson(res, 400, { ok: false, error: 'id required' });
            if (!sb) return sendJson(res, 200, { ok: true, configured: false, id });
            const existing = await sbFetch(sb, `postcards?id=eq.${encodeURIComponent(id)}&select=id,email`);
            if (Array.isArray(existing) && existing[0]) {
                if (existing[0].email && email && existing[0].email !== email) {
                    return sendJson(res, 403, { ok: false, error: '본인 소유의 소망만 삭제할 수 있습니다.' });
                }
                await sbFetch(sb, `postcards?id=eq.${encodeURIComponent(id)}`, {
                    method: 'PATCH',
                    body: { status: 'deleted', updated_at: new Date().toISOString() }
                });
            }
            return sendJson(res, 200, { ok: true, configured: true, id });
        }

        if (req.method === 'POST' && action === 'request-moderation') {
            const postcardId = String(body.postcardId || '').trim();
            const requesterEmail = normalizeEmail(body.requesterEmail || body.email || '');
            const requestType = ['edit', 'delete', 'report'].includes(body.requestType) ? body.requestType : 'delete';
            const reason = String(body.reason || '').trim().slice(0, 500);
            const requestedText = String(body.requestedText || '').trim().slice(0, 4000);
            if (!postcardId || !reason) {
                return sendJson(res, 400, { ok: false, error: '엽서 ID와 요청 사유를 입력해 주세요.' });
            }
            if (!sb) return sendJson(res, 200, { ok: true, configured: false, storedLocally: true });
            const rows = await sbFetch(sb, 'moderation_requests', {
                method: 'POST',
                body: {
                    postcard_id: postcardId,
                    requester_email: requesterEmail,
                    request_type: requestType,
                    reason,
                    requested_text: requestedText,
                    status: 'pending'
                }
            });
            return sendJson(res, 200, { ok: true, configured: true, request: rows && rows[0] });
        }

        if (req.method === 'POST' && action === 'request-staff') {
            const email = normalizeEmail(body.email || '');
            const displayName = String(body.displayName || '').trim().slice(0, 80);
            const accessToken = String(body.accessToken || '').trim();
            if (!email || !accessToken || accessToken.length < 6) {
                return sendJson(res, 400, { ok: false, error: '이메일과 6자 이상의 접속 비밀번호를 입력해 주세요.' });
            }
            if (email === adminConfig.adminEmail) {
                return sendJson(res, 400, { ok: false, error: '오너 계정은 직원 승인 요청 대상이 아닙니다.' });
            }
            if (!sb) return sendJson(res, 503, { ok: false, error: 'Supabase 연결 후 직원 권한을 신청할 수 있습니다.' });
            await sbFetch(sb, 'staff_permissions?on_conflict=email', {
                method: 'POST',
                headers: { Prefer: 'resolution=merge-duplicates,return=representation' },
                body: {
                    email,
                    display_name: displayName || email.split('@')[0],
                    status: 'pending',
                    can_view_all: false,
                    can_edit: false,
                    can_delete: false,
                    access_token_hash: sha256Hex(accessToken),
                    requested_at: new Date().toISOString()
                }
            });
            return sendJson(res, 200, { ok: true, status: 'pending', message: '오너 승인 대기 상태로 등록되었습니다.' });
        }

        // ---- AUTHENTICATED OWNER / STAFF ACTIONS ----
        const creds = extractAuthCredentials(req, body);
        const auth = await resolveActorAuth({ email: creds.email, token: creds.token, adminConfig, sb });
        if (!auth.ok) {
            return sendJson(res, auth.status, { ok: false, error: auth.error });
        }
        const { actor } = auth;

        if (req.method === 'POST' && action === 'owner-login') {
            await writeAuditLog(sb, actor, 'login', 'session', actor.email, `role=${actor.role}`);
            return sendJson(res, 200, {
                ok: true,
                configured: Boolean(sb),
                email: actor.email,
                role: actor.role,
                freePass: actor.freePass,
                permissions: actor.permissions
            });
        }

        if (req.method === 'GET' && action === 'overview') {
            if (!actor.permissions.can_view_all) {
                return sendJson(res, 403, { ok: false, error: '전체 조회 권한이 없습니다.' });
            }
            if (!sb) {
                return sendJson(res, 200, {
                    ok: true,
                    configured: false,
                    actor,
                    postcards: [],
                    moderationRequests: [],
                    creditAccounts: [],
                    creditLedger: [],
                    orders: [],
                    staffPermissions: [],
                    auditLogs: []
                });
            }
            const safeGet = async (p) => {
                try { return await sbFetch(sb, p); } catch (_) { return []; }
            };
            const [postcards, moderationRequests, creditAccounts, creditLedger, orders, staffPermissions, auditLogs, vaultAccounts] = await Promise.all([
                safeGet('postcards?order=created_at.desc&limit=200'),
                safeGet('moderation_requests?order=created_at.desc&limit=200'),
                safeGet('credit_accounts?order=updated_at.desc&limit=100'),
                safeGet('credit_ledger?order=created_at.desc&limit=100'),
                safeGet('postcard_orders?order=created_at.desc&limit=100'),
                actor.role === 'owner' ? safeGet('staff_permissions?order=requested_at.desc&limit=100') : Promise.resolve([]),
                safeGet('admin_audit_log?order=created_at.desc&limit=100'),
                safeGet('vault_credentials?select=email,password_version,reset_count,is_locked,last_changed_at,last_unlocked_at,updated_at&order=updated_at.desc&limit=100')
            ]);
            return sendJson(res, 200, {
                ok: true,
                configured: true,
                actor,
                postcards,
                moderationRequests,
                creditAccounts,
                creditLedger,
                orders,
                staffPermissions,
                auditLogs,
                vaultAccounts
            });
        }

        if (req.method === 'POST' && action === 'admin-edit-postcard') {
            if (!actor.permissions.can_edit) {
                return sendJson(res, 403, { ok: false, error: '엽서 수정 권한이 없습니다.' });
            }
            const id = String(body.id || '').trim();
            if (!id) return sendJson(res, 400, { ok: false, error: 'id required' });
            const patch = { updated_at: new Date().toISOString() };
            if (typeof body.title === 'string') patch.title = body.title.slice(0, 120);
            if (typeof body.wish_text === 'string') patch.wish_text = body.wish_text.slice(0, 6000);
            if (['active', 'achieved', 'deleted'].includes(body.status)) patch.status = body.status;
            if (!sb) return sendJson(res, 503, { ok: false, error: 'Supabase not configured' });
            await sbFetch(sb, `postcards?id=eq.${encodeURIComponent(id)}`, { method: 'PATCH', body: patch });
            await writeAuditLog(sb, actor, 'admin-edit-postcard', 'postcard', id, JSON.stringify({ status: patch.status, title: patch.title }));
            return sendJson(res, 200, { ok: true, id });
        }

        if (req.method === 'POST' && action === 'admin-delete-postcard') {
            if (!actor.permissions.can_delete) {
                return sendJson(res, 403, { ok: false, error: '엽서 삭제 권한이 없습니다.' });
            }
            const id = String(body.id || '').trim();
            if (!id) return sendJson(res, 400, { ok: false, error: 'id required' });
            if (!sb) return sendJson(res, 503, { ok: false, error: 'Supabase not configured' });
            if (body.hard === true) {
                await sbFetch(sb, `postcards?id=eq.${encodeURIComponent(id)}`, { method: 'DELETE', prefer: 'return=minimal' });
            } else {
                await sbFetch(sb, `postcards?id=eq.${encodeURIComponent(id)}`, {
                    method: 'PATCH',
                    body: { status: 'deleted', updated_at: new Date().toISOString() }
                });
            }
            await writeAuditLog(sb, actor, body.hard ? 'hard-delete-postcard' : 'soft-delete-postcard', 'postcard', id, '');
            return sendJson(res, 200, { ok: true, id });
        }

        if (req.method === 'POST' && action === 'resolve-moderation') {
            if (!actor.permissions.can_edit && !actor.permissions.can_delete) {
                return sendJson(res, 403, { ok: false, error: '요청 처리 권한이 없습니다.' });
            }
            const requestId = String(body.requestId || '').trim();
            const decision = ['resolved', 'rejected'].includes(body.decision) ? body.decision : 'resolved';
            if (!requestId) return sendJson(res, 400, { ok: false, error: 'requestId required' });
            if (!sb) return sendJson(res, 503, { ok: false, error: 'Supabase not configured' });
            await sbFetch(sb, `moderation_requests?id=eq.${encodeURIComponent(requestId)}`, {
                method: 'PATCH',
                body: { status: decision, handled_by: actor.email, handled_at: new Date().toISOString() }
            });
            await writeAuditLog(sb, actor, 'resolve-moderation', 'moderation_request', requestId, `decision=${decision}`);
            return sendJson(res, 200, { ok: true, requestId, decision });
        }

        if (req.method === 'POST' && action === 'staff-decision') {
            if (actor.role !== 'owner') {
                return sendJson(res, 403, { ok: false, error: '직원 권한 승인·회수는 오너 전용 기능입니다.' });
            }
            const targetEmail = normalizeEmail(body.targetEmail || '');
            const status = ['approved', 'revoked', 'pending'].includes(body.status) ? body.status : 'revoked';
            if (!targetEmail) return sendJson(res, 400, { ok: false, error: 'targetEmail required' });
            if (!sb) return sendJson(res, 503, { ok: false, error: 'Supabase not configured' });
            await sbFetch(sb, `staff_permissions?email=eq.${encodeURIComponent(targetEmail)}`, {
                method: 'PATCH',
                body: {
                    status,
                    can_view_all: status === 'approved' ? Boolean(body.canViewAll) : false,
                    can_edit: status === 'approved' ? Boolean(body.canEdit) : false,
                    can_delete: status === 'approved' ? Boolean(body.canDelete) : false,
                    approved_by: actor.email,
                    approved_at: status === 'approved' ? new Date().toISOString() : null
                }
            });
            await writeAuditLog(sb, actor, 'staff-decision', 'staff', targetEmail, `status=${status}`);
            return sendJson(res, 200, { ok: true, targetEmail, status });
        }


        // ---- v33 Vault & Security Management (Owner / Approved Staff RBAC) ----
        if (req.method === 'GET' && action === 'list-vaults') {
            if (!actor.permissions.can_view_all) return sendJson(res, 403, { ok: false, error: '조회 권한이 없습니다.' });
            if (!sb) return sendJson(res, 200, { ok: true, configured: false, vaults: [] });
            const vaults = await sbFetch(sb, 'vault_credentials?select=email,password_version,reset_count,is_locked,last_changed_at,last_unlocked_at,updated_at&order=updated_at.desc&limit=200');
            return sendJson(res, 200, { ok: true, configured: true, vaults });
        }

        if (req.method === 'POST' && action === 'admin-toggle-vault-lock') {
            if (actor.role !== 'owner' && !actor.permissions.can_edit) {
                return sendJson(res, 403, { ok: false, error: '금고 잠금 변경 권한이 없습니다.' });
            }
            const targetEmail = normalizeEmail(body.targetEmail || '');
            const isLocked = Boolean(body.isLocked);
            if (!targetEmail) return sendJson(res, 400, { ok: false, error: 'targetEmail required' });
            if (!sb) return sendJson(res, 503, { ok: false, error: 'Supabase not configured' });
            await sbFetch(sb, `vault_credentials?email=eq.${encodeURIComponent(targetEmail)}`, {
                method: 'PATCH',
                body: { is_locked: isLocked, updated_at: new Date().toISOString() }
            });
            await writeAuditLog(sb, actor, 'admin-toggle-vault-lock', 'vault', targetEmail, `is_locked=${isLocked}`);
            return sendJson(res, 200, { ok: true, targetEmail, isLocked });
        }

        if (req.method === 'POST' && action === 'admin-reset-vault') {
            if (actor.role !== 'owner') {
                return sendJson(res, 403, { ok: false, error: '금고 초기화는 오너 전용 기능입니다.' });
            }
            const targetEmail = normalizeEmail(body.targetEmail || '');
            if (!targetEmail) return sendJson(res, 400, { ok: false, error: 'targetEmail required' });
            if (!sb) return sendJson(res, 503, { ok: false, error: 'Supabase not configured' });
            await sbFetch(sb, `vault_credentials?email=eq.${encodeURIComponent(targetEmail)}`, {
                method: 'DELETE',
                prefer: 'return=minimal'
            });
            await writeAuditLog(sb, actor, 'admin-reset-vault', 'vault', targetEmail, 'cleared password credential');
            return sendJson(res, 200, { ok: true, targetEmail, cleared: true });
        }

        if (req.method === 'POST' && action === 'admin-send-vault-reset') {
            if (actor.role !== 'owner' && !actor.permissions.can_edit) {
                return sendJson(res, 403, { ok: false, error: '재설정 메일 발송 권한이 없습니다.' });
            }
            const targetEmail = normalizeEmail(body.targetEmail || '');
            if (!targetEmail) return sendJson(res, 400, { ok: false, error: 'targetEmail required' });
            if (!sb) return sendJson(res, 503, { ok: false, error: 'Supabase not configured' });
            const code = String(crypto.randomInt(100000, 1000000));
            const salt = crypto.randomBytes(16).toString('hex');
            const codeHash = crypto.scryptSync(code, salt, 64).toString('hex');
            const expiresAt = new Date(Date.now() + 10 * 60 * 1000).toISOString();
            await sbFetch(sb, 'vault_reset_codes', {
                method: 'POST',
                prefer: 'return=minimal',
                body: { email: targetEmail, code_hash: codeHash, code_salt: salt, attempts: 0, used: false, expires_at: expiresAt }
            });
            const apiKey = String(process.env.RESEND_API_KEY || '').trim();
            const fromEmail = String(process.env.CERTIFICATE_FROM_EMAIL || 'onboarding@resend.dev').trim();
            if (!apiKey) return sendJson(res, 503, { ok: false, error: 'RESEND_API_KEY 미설정' });
            const mr = await fetch('https://api.resend.com/emails', {
                method: 'POST',
                headers: { Authorization: `Bearer ${apiKey}`, 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    from: fromEmail,
                    to: [targetEmail],
                    subject: '[WISH-POSTCARD] 관리자 발송 · 금고 비밀번호 재설정 인증코드',
                    html: `<p>관리자 요청으로 발송된 6자리 인증코드입니다 (10분 유효):</p><h2>${code}</h2>`
                })
            });
            await writeAuditLog(sb, actor, 'admin-send-vault-reset', 'vault', targetEmail, `ok=${mr.ok}`);
            if (!mr.ok) return sendJson(res, 502, { ok: false, error: `Resend ${mr.status}` });
            return sendJson(res, 200, { ok: true, targetEmail, expiresAt });
        }

        
        // ============================================================
        // v49 Owner-Only Sovereign Control Room Actions
        // ============================================================
        if (action === 'owner_room_summary') {
            if (actor.role !== 'owner') {
                return sendJson(res, 403, { ok: false, error: '오너(관리자 방) 전용 권한입니다.' });
            }
            const [orders, modReqs, postcards, staff, audit] = await Promise.all([
                v49SafeSbList(sb, 'postcard_orders?select=*&order=created_at.desc&limit=500'),
                v49SafeSbList(sb, 'moderation_requests?select=*&order=created_at.desc&limit=100'),
                v49SafeSbList(sb, 'postcards?select=id,destination,author_email,status,created_at&order=created_at.desc&limit=100'),
                v49SafeSbList(sb, 'staff_permissions?select=id,email,role,status,created_at&order=created_at.desc&limit=50'),
                v49SafeSbList(sb, 'admin_audit_log?select=*&order=created_at.desc&limit=100')
            ]);
            const rollups = v49ComputeRollups(orders);
            const nowPayments = await v49FetchNowPayments();
            const resendKeyPresent = Boolean(String(process.env.RESEND_API_KEY || '').trim());
            const fromEmail = String(process.env.CERTIFICATE_FROM_EMAIL || 'onboarding@resend.dev').trim();
            const isTestSender = /onboarding@resend\.dev/i.test(fromEmail);
            const pendingMod = modReqs.filter(r => String(r.status || 'pending').toLowerCase() === 'pending').length;
            return sendJson(res, 200, {
                ok: true,
                ownerEmail: actor.email,
                generatedAt: new Date().toISOString(),
                rollups,
                counts: {
                    totalOrders: orders.length,
                    pendingModeration: pendingMod,
                    totalPostcards: postcards.length,
                    staffCount: staff.length,
                    auditCount: audit.length
                },
                orders: orders.slice(0, 100),
                moderationRequests: modReqs.slice(0, 50),
                postcards: postcards.slice(0, 50),
                staff: staff.slice(0, 50),
                audit: audit.slice(0, 50),
                nowPayments,
                health: {
                    supabase: { ok: true, label: '연결됨' },
                    nowPayments: { ok: nowPayments.configured, label: nowPayments.configured ? (nowPayments.balanceStatus === 200 ? 'API·잔액 정상' : `API 설정됨 (${nowPayments.balanceStatus || '확인중'})`) : '미설정' },
                    resend: { ok: resendKeyPresent, isTestSender, fromEmail, label: !resendKeyPresent ? '미설정' : (isTestSender ? '테스트 발신자(onboarding@resend.dev)' : `운영 발신자(${fromEmail})`) },
                    vaultAuth: { ok: true, label: 'scrypt 보안 활성화' }
                }
            });
        }

        if (action === 'owner_tax_export') {
            if (actor.role !== 'owner') {
                return sendJson(res, 403, { ok: false, error: '오너 전용 권한입니다.' });
            }
            const orders = await v49SafeSbList(sb, 'postcard_orders?select=*&order=created_at.desc&limit=2000');
            const rows = orders.map(o => ({
                date: String(o.created_at || '').slice(0, 10),
                orderId: o.order_id || o.id || '',
                planet: o.destination || o.planet || '',
                email: o.email || o.customer_email || '',
                currency: o.pay_currency || o.currency || 'USD',
                amountUsd: Number(o.amount_usd || o.price_usd || 0) || 0,
                amountKrw: Number(o.amount_krw || 0) || Math.round((Number(o.amount_usd || o.price_usd || 0) || 0) * V49_FX_KRW_PER_USD),
                status: o.status || o.payment_status || '',
                paymentId: o.payment_id || ''
            }));
            return sendJson(res, 200, { ok: true, fxRate: V49_FX_KRW_PER_USD, rows });
        }

        if (action === 'owner_notes_list') {
            if (actor.role !== 'owner') return sendJson(res, 403, { ok: false, error: '오너 전용 권한입니다.' });
            const rows = await v49SafeSbList(sb, 'admin_audit_log?select=id,actor_email,action,target_id,detail,created_at&action=eq.v49_owner_note&order=created_at.desc&limit=150');
            const notes = rows.map(r => {
                let parsed = {};
                try { parsed = JSON.parse(r.detail || '{}'); } catch (_) { parsed = { text: r.detail || '' }; }
                return {
                    id: r.id,
                    targetId: r.target_id,
                    author: parsed.author || '오너 의견',
                    priority: parsed.priority || '보통',
                    status: parsed.status || '접수',
                    text: parsed.text || '',
                    createdAt: r.created_at
                };
            });
            return sendJson(res, 200, { ok: true, notes });
        }

        if (action === 'owner_notes_save') {
            if (actor.role !== 'owner') return sendJson(res, 403, { ok: false, error: '오너 전용 권한입니다.' });
            const text = String(body.text || '').trim().slice(0, 1000);
            if (!text) return sendJson(res, 400, { ok: false, error: '내용을 입력해 주세요.' });
            const payload = {
                author: String(body.author || '오너 의견').slice(0, 40),
                priority: String(body.priority || '보통').slice(0, 20),
                status: String(body.status || '접수').slice(0, 20),
                text
            };
            const noteId = String(body.noteId || `note_${Date.now()}`);
            await writeAuditLog(sb, actor, 'v49_owner_note', 'owner_room', noteId, JSON.stringify(payload));
            return sendJson(res, 200, { ok: true, noteId, note: payload });
        }

        if (action === 'owner_notes_delete') {
            if (actor.role !== 'owner') return sendJson(res, 403, { ok: false, error: '오너 전용 권한입니다.' });
            const id = String(body.id || '').trim();
            if (!id) return sendJson(res, 400, { ok: false, error: 'id required' });
            try {
                await sbFetch(sb, `admin_audit_log?id=eq.${encodeURIComponent(id)}&action=eq.v49_owner_note`, { method: 'DELETE' });
            } catch (_) {}
            return sendJson(res, 200, { ok: true, id });
        }


        return sendJson(res, 400, { ok: false, error: `지원하지 않는 action입니다: ${action || '(empty)'}` });
    } catch (err) {
        console.error('[v27 admin] error:', err.message);
        return sendJson(res, err.status || 500, { ok: false, error: err.message });
    }
}


// ============================================================
// v49 Owner-Only Sovereign Room Helpers (NO hardcoded secrets!)
// ============================================================
const V49_FX_KRW_PER_USD = 1380;

async function v49SafeSbList(sb, path) {
    try {
        const rows = await sbFetch(sb, path, { method: 'GET' });
        return Array.isArray(rows) ? rows : [];
    } catch (_) {
        return [];
    }
}

function v49BucketKey(dateStr, mode) {
    const d = new Date(dateStr || Date.now());
    if (Number.isNaN(d.getTime())) return 'unknown';
    const y = d.getUTCFullYear();
    const m = String(d.getUTCMonth() + 1).padStart(2, '0');
    const day = String(d.getUTCDate()).padStart(2, '0');
    if (mode === 'daily') return `${y}-${m}-${day}`;
    if (mode === 'monthly') return `${y}-${m}`;
    if (mode === 'yearly') return `${y}`;
    // weekly (ISO-like YYYY-Www)
    const jan1 = new Date(Date.UTC(y, 0, 1));
    const week = Math.ceil((((d - jan1) / 86400000) + jan1.getUTCDay() + 1) / 7);
    return `${y}-W${String(week).padStart(2, '0')}`;
}

function v49ComputeRollups(orders) {
    const paidStatuses = new Set(['paid', 'finished', 'confirmed', 'completed', 'sending']);
    const roll = (mode) => {
        const map = new Map();
        for (const o of orders) {
            const st = String(o.status || o.payment_status || '').toLowerCase();
            const usd = Number(o.amount_usd || o.price_usd || 0) || 0;
            const krw = Number(o.amount_krw || 0) || Math.round(usd * V49_FX_KRW_PER_USD);
            const key = v49BucketKey(o.created_at || o.updated_at, mode);
            if (!map.has(key)) map.set(key, { period: key, orders: 0, paidOrders: 0, usd: 0, krw: 0 });
            const row = map.get(key);
            row.orders += 1;
            if (paidStatuses.has(st)) {
                row.paidOrders += 1;
                row.usd = Math.round((row.usd + usd) * 100) / 100;
                row.krw += krw;
            }
        }
        return Array.from(map.values()).sort((a, b) => b.period.localeCompare(a.period));
    };
    const daily = roll('daily');
    const weekly = roll('weekly');
    const monthly = roll('monthly');
    const yearly = roll('yearly');
    const now = new Date().toISOString();
    const sumFor = (arr, k) => (arr.find(r => r.period === k) || { orders: 0, paidOrders: 0, usd: 0, krw: 0 });
    return {
        daily, weekly, monthly, yearly,
        today: sumFor(daily, v49BucketKey(now, 'daily')),
        thisWeek: sumFor(weekly, v49BucketKey(now, 'weekly')),
        thisMonth: sumFor(monthly, v49BucketKey(now, 'monthly')),
        thisYear: sumFor(yearly, v49BucketKey(now, 'yearly')),
        totalPaidUsd: Math.round(yearly.reduce((s, r) => s + r.usd, 0) * 100) / 100,
        totalPaidKrw: yearly.reduce((s, r) => s + r.krw, 0)
    };
}

async function v49FetchNowPayments() {
    const apiKey = String(process.env.NOWPAYMENTS_API_KEY || '').trim();
    if (!apiKey) {
        return { configured: false, balances: null, recentPayments: [], statusNote: 'NOWPAYMENTS_API_KEY 미설정' };
    }
    const headers = { 'x-api-key': apiKey };
    const out = { configured: true, balances: null, recentPayments: [], balanceStatus: null, paymentsStatus: null, statusNote: '' };
    try {
        const br = await fetch('https://api.nowpayments.io/v1/balance', { method: 'GET', headers });
        out.balanceStatus = br.status;
        if (br.ok) {
            out.balances = await br.json().catch(() => null);
        } else {
            out.statusNote = `잔액 조회 HTTP ${br.status} (지갑 잔액 조회 권한 확인 필요)`;
        }
    } catch (e) {
        out.statusNote = `잔액 조회 오류: ${e.message}`;
    }
    try {
        const pr = await fetch('https://api.nowpayments.io/v1/payment/?limit=10&sortBy=created_at&orderBy=desc', { method: 'GET', headers });
        out.paymentsStatus = pr.status;
        if (pr.ok) {
            const pd = await pr.json().catch(() => ({}));
            out.recentPayments = Array.isArray(pd.data) ? pd.data : (Array.isArray(pd.payments) ? pd.payments : []);
        }
    } catch (_) {}
    return out;
}

export default handler;
export { resolveActorAuth, sha256Hex, safeEqual };
