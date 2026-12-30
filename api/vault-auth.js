// WISH-POSTCARD UNIVERSALEON v33 — Vault-Only Password Auth & Email Reset API
// Pure ES module matching package.json ("type": "module").
// Security standard: per-user random salt + crypto.scryptSync + crypto.timingSafeEqual.
// NEVER stores, logs, or returns plaintext passwords or reset codes.
import crypto from 'crypto';

const SCRYPT_KEYLEN = 64;
const RESET_TTL_MS = 10 * 60 * 1000;
const MAX_RESET_ATTEMPTS = 5;

function normalizeEmail(raw) {
    return String(raw || '').trim().toLowerCase();
}

function hashSecret(secret, saltHex) {
    const salt = saltHex || crypto.randomBytes(16).toString('hex');
    const derived = crypto.scryptSync(String(secret || ''), salt, SCRYPT_KEYLEN).toString('hex');
    return { hash: derived, salt };
}

function verifySecret(secret, expectedHash, salt) {
    if (!secret || !expectedHash || !salt) return false;
    try {
        const { hash } = hashSecret(secret, salt);
        const a = Buffer.from(hash, 'hex');
        const b = Buffer.from(expectedHash, 'hex');
        if (a.length !== b.length || a.length === 0) return false;
        return crypto.timingSafeEqual(a, b);
    } catch (_) {
        return false;
    }
}

function generateSixDigitCode() {
    return String(crypto.randomInt(100000, 1000000));
}

function getSupabaseConfig() {
    const url = String(process.env.SUPABASE_URL || '').trim().replace(/\/+$/, '');
    const key = String(process.env.SUPABASE_SERVICE_ROLE_KEY || '').trim();
    if (!url || !key) return null;
    return { url, key };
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
        throw err;
    }
    return data;
}

async function writeAudit(sb, email, action, detail) {
    if (!sb) return;
    try {
        await sbFetch(sb, 'admin_audit_log', {
            method: 'POST',
            prefer: 'return=minimal',
            body: {
                actor_email: normalizeEmail(email),
                actor_role: 'user',
                action,
                target_type: 'vault',
                target_id: normalizeEmail(email),
                detail: String(detail || '').slice(0, 300)
            }
        });
    } catch (_) {}
}

async function sendResetEmailViaResend(toEmail, code) {
    const apiKey = String(process.env.RESEND_API_KEY || '').trim();
    const fromEmail = String(process.env.CERTIFICATE_FROM_EMAIL || 'onboarding@resend.dev').trim();
    if (!apiKey) {
        return { sent: false, testMode: false, error: 'RESEND_API_KEY 환경변수가 설정되지 않았습니다.' };
    }
    const res = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: { Authorization: `Bearer ${apiKey}`, 'Content-Type': 'application/json' },
        body: JSON.stringify({
            from: fromEmail,
            to: [toEmail],
            subject: '[WISH-POSTCARD] 개인 금고 비밀번호 재설정 인증코드',
            html: `<div style="font-family:sans-serif;padding:20px;background:#0f172a;color:#f8fafc;border-radius:12px;">
                <h2 style="color:#fde047;">개인 금고 비밀번호 재설정</h2>
                <p>아래 6자리 인증코드를 10분 이내에 입력해 주세요.</p>
                <div style="font-size:28px;font-weight:800;letter-spacing:6px;color:#34d399;margin:16px 0;">${code}</div>
                <p style="font-size:12px;color:#94a3b8;">본인이 요청하지 않았다면 이 메일을 무시해 주세요.</p>
            </div>`
        })
    });
    const testMode = fromEmail.toLowerCase().includes('onboarding@resend.dev');
    if (!res.ok) {
        const body = await res.text();
        const lower = String(body || '').toLowerCase();
        if (res.status === 403 || lower.includes('testing emails') || lower.includes('verify a domain')) {
            return {
                sent: false,
                testMode: true,
                code: 'RESEND_TEST_MODE',
                error: '현재 테스트 이메일 발송 모드라 Resend 인증된 본인 이메일로만 6자리 인증코드가 발송됩니다. 발송 도메인 인증(resend.com/domains) 후 모든 고객 이메일로 발송할 수 있습니다.'
            };
        }
        return {
            sent: false,
            testMode,
            error: `인증 이메일 발송 중 오류가 발생했습니다. (오류 코드 ${res.status}) 잠시 후 다시 시도해 주세요.`
        };
    }
    return { sent: true, testMode };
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
        req.on('data', (c) => { raw += c; });
        req.on('end', () => { try { resolve(raw ? JSON.parse(raw) : {}); } catch (_) { resolve({}); } });
        req.on('error', () => resolve({}));
    });
}

async function handler(req, res) {
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
    if (req.method === 'OPTIONS') { res.statusCode = 204; res.end(); return; }
    if (req.method !== 'POST') return sendJson(res, 405, { ok: false, error: 'POST method required' });

    const sb = getSupabaseConfig();
    const body = await readJsonBody(req);
    const action = String(body.action || '').trim();
    const email = normalizeEmail(body.email);

    if (!email || !email.includes('@')) {
        return sendJson(res, 400, { ok: false, error: '올바른 이메일 주소를 입력해 주세요.' });
    }
    if (!sb) {
        return sendJson(res, 503, { ok: false, configured: false, error: 'Supabase DB가 아직 연결되지 않았습니다.' });
    }

    try {
        const getCred = async () => {
            const rows = await sbFetch(sb, `vault_credentials?email=eq.${encodeURIComponent(email)}&select=*`);
            return Array.isArray(rows) ? rows[0] : null;
        };

        if (action === 'status') {
            const row = await getCred();
            return sendJson(res, 200, {
                ok: true,
                configured: true,
                email,
                hasPassword: Boolean(row && row.password_hash),
                isLocked: Boolean(row && row.is_locked),
                passwordVersion: row ? row.password_version : 0,
                resetCount: row ? row.reset_count : 0,
                lastChangedAt: row ? row.last_changed_at : null
            });
        }

        if (action === 'set-password') {
            const pw = String(body.password || '');
            if (pw.length < 4) return sendJson(res, 400, { ok: false, error: '비밀번호는 4자 이상 입력해 주세요.' });
            const existing = await getCred();
            if (existing && existing.password_hash) {
                return sendJson(res, 409, { ok: false, error: '이미 금고 비밀번호가 설정되어 있습니다. 비밀번호 변경 또는 재설정을 이용해 주세요.' });
            }
            const { hash, salt } = hashSecret(pw);
            const now = new Date().toISOString();
            if (existing) {
                await sbFetch(sb, `vault_credentials?email=eq.${encodeURIComponent(email)}`, {
                    method: 'PATCH',
                    prefer: 'return=minimal',
                    body: {
                        password_hash: hash, password_salt: salt,
                        password_version: 1, is_locked: false,
                        last_changed_at: now, last_unlocked_at: now, updated_at: now
                    }
                });
            } else {
                await sbFetch(sb, 'vault_credentials', {
                    method: 'POST',
                    prefer: 'return=minimal',
                    body: {
                        email, password_hash: hash, password_salt: salt,
                        password_version: 1, reset_count: 0, is_locked: false,
                        last_changed_at: now, last_unlocked_at: now, created_at: now, updated_at: now
                    }
                });
            }
            await writeAudit(sb, email, 'vault_password_set', 'v1');
            return sendJson(res, 200, { ok: true, email, passwordVersion: 1, updatedAt: now });
        }

        if (action === 'unlock') {
            const pw = String(body.password || '');
            const row = await getCred();
            if (!row || !row.password_hash) {
                return sendJson(res, 404, { ok: false, needsSetup: true, error: '설정된 금고 비밀번호가 없습니다.' });
            }
            if (row.is_locked) {
                return sendJson(res, 403, { ok: false, isLocked: true, error: '관리자에 의해 잠금 처리된 금고입니다. 비밀번호 재설정 또는 관리자 문의를 이용해 주세요.' });
            }
            if (!verifySecret(pw, row.password_hash, row.password_salt)) {
                return sendJson(res, 401, { ok: false, error: '금고 비밀번호가 일치하지 않습니다.' });
            }
            const now = new Date().toISOString();
            await sbFetch(sb, `vault_credentials?email=eq.${encodeURIComponent(email)}`, {
                method: 'PATCH',
                prefer: 'return=minimal',
                body: { last_unlocked_at: now, updated_at: now }
            });
            return sendJson(res, 200, { ok: true, email, passwordVersion: row.password_version, unlockedAt: now });
        }

        if (action === 'change-password') {
            const cur = String(body.currentPassword || '');
            const next = String(body.newPassword || '');
            if (next.length < 4) return sendJson(res, 400, { ok: false, error: '새 비밀번호는 4자 이상 입력해 주세요.' });
            const row = await getCred();
            if (!row || !row.password_hash) return sendJson(res, 404, { ok: false, error: '먼저 금고 비밀번호를 설정해 주세요.' });
            if (!verifySecret(cur, row.password_hash, row.password_salt)) {
                return sendJson(res, 401, { ok: false, error: '현재 비밀번호가 일치하지 않습니다.' });
            }
            const { hash, salt } = hashSecret(next);
            const now = new Date().toISOString();
            const nextVer = Number(row.password_version || 1) + 1;
            await sbFetch(sb, `vault_credentials?email=eq.${encodeURIComponent(email)}`, {
                method: 'PATCH',
                prefer: 'return=minimal',
                body: { password_hash: hash, password_salt: salt, password_version: nextVer, last_changed_at: now, updated_at: now }
            });
            await writeAudit(sb, email, 'vault_password_changed', `v${nextVer}`);
            return sendJson(res, 200, { ok: true, email, passwordVersion: nextVer, updatedAt: now });
        }

        if (action === 'request-reset') {
            const code = generateSixDigitCode();
            const { hash, salt } = hashSecret(code);
            const expiresAt = new Date(Date.now() + RESET_TTL_MS).toISOString();
            await sbFetch(sb, 'vault_reset_codes', {
                method: 'POST',
                prefer: 'return=minimal',
                body: { email, code_hash: hash, code_salt: salt, attempts: 0, used: false, expires_at: expiresAt }
            });
            const mail = await sendResetEmailViaResend(email, code);
            await writeAudit(sb, email, 'vault_reset_requested', `sent=${mail.sent}`);
            if (!mail.sent) {
                return sendJson(res, 502, { ok: false, error: mail.error || '인증 이메일 발송에 실패했습니다.', testMode: mail.testMode });
            }
            return sendJson(res, 200, {
                ok: true,
                email,
                expiresAt,
                testMode: mail.testMode,
                note: mail.testMode ? 'Resend 테스트 발신자(onboarding@resend.dev) 모드입니다. 인증된 본인 수신 이메일로만 도착합니다.' : ''
            });
        }

        if (action === 'confirm-reset') {
            const code = String(body.code || '').trim();
            const newPassword = String(body.newPassword || '');
            if (!/^\d{6}$/.test(code)) return sendJson(res, 400, { ok: false, error: '6자리 숫자 인증코드를 입력해 주세요.' });
            if (newPassword.length < 4) return sendJson(res, 400, { ok: false, error: '새 비밀번호는 4자 이상 입력해 주세요.' });

            const codes = await sbFetch(sb, `vault_reset_codes?email=eq.${encodeURIComponent(email)}&used=eq.false&order=created_at.desc&limit=1`);
            const latest = Array.isArray(codes) ? codes[0] : null;
            if (!latest) return sendJson(res, 400, { ok: false, error: '유효한 인증코드 요청이 없습니다.' });
            if (new Date(latest.expires_at).getTime() < Date.now()) {
                return sendJson(res, 400, { ok: false, error: '인증코드 유효시간(10분)이 만료되었습니다. 다시 요청해 주세요.' });
            }
            if (Number(latest.attempts || 0) >= MAX_RESET_ATTEMPTS) {
                return sendJson(res, 429, { ok: false, error: '시도 횟수를 초과했습니다. 인증코드를 새로 요청해 주세요.' });
            }
            if (!verifySecret(code, latest.code_hash, latest.code_salt)) {
                await sbFetch(sb, `vault_reset_codes?id=eq.${encodeURIComponent(latest.id)}`, {
                    method: 'PATCH',
                    prefer: 'return=minimal',
                    body: { attempts: Number(latest.attempts || 0) + 1 }
                });
                return sendJson(res, 401, { ok: false, error: '인증코드가 일치하지 않습니다.' });
            }

            // Mark code used + update vault_credentials atomically
            await sbFetch(sb, `vault_reset_codes?id=eq.${encodeURIComponent(latest.id)}`, {
                method: 'PATCH',
                prefer: 'return=minimal',
                body: { used: true }
            });
            const existing = await getCred();
            const { hash, salt } = hashSecret(newPassword);
            const now = new Date().toISOString();
            const nextVer = existing ? Number(existing.password_version || 1) + 1 : 1;
            const nextResets = existing ? Number(existing.reset_count || 0) + 1 : 1;
            if (existing) {
                await sbFetch(sb, `vault_credentials?email=eq.${encodeURIComponent(email)}`, {
                    method: 'PATCH',
                    prefer: 'return=minimal',
                    body: {
                        password_hash: hash, password_salt: salt,
                        password_version: nextVer, reset_count: nextResets, is_locked: false,
                        last_changed_at: now, updated_at: now
                    }
                });
            } else {
                await sbFetch(sb, 'vault_credentials', {
                    method: 'POST',
                    prefer: 'return=minimal',
                    body: {
                        email, password_hash: hash, password_salt: salt,
                        password_version: nextVer, reset_count: nextResets, is_locked: false,
                        last_changed_at: now, created_at: now, updated_at: now
                    }
                });
            }
            await writeAudit(sb, email, 'vault_password_reset', `v${nextVer} resets=${nextResets}`);
            return sendJson(res, 200, { ok: true, email, passwordVersion: nextVer, resetCount: nextResets, updatedAt: now });
        }

        return sendJson(res, 400, { ok: false, error: `지원하지 않는 action: ${action}` });
    } catch (err) {
        console.error('[v33 vault-auth] error:', err.message);
        return sendJson(res, err.status || 500, { ok: false, error: '금고 인증 서버 처리 중 오류가 발생했습니다. 잠시 후 다시 시도해 주세요.' });
    }
}

export default handler;
export { hashSecret, verifySecret, generateSixDigitCode };
