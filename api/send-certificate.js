// WISH-POSTCARD UNIVERSALEON v34 — Certificate Email Sender with Duplicate Prevention
const DEDUP_TTL_MS = 10 * 60 * 1000; // 10 minutes
const recentCertSends = new Map();
const inFlightCertSends = new Set();

function buildDedupKey(email, seqNo, orderId) {
  const e = String(email || '').trim().toLowerCase();
  const s = String(seqNo || '#001').trim().toUpperCase();
  const o = String(orderId || '').trim();
  return o ? `${e}|${s}|${o}` : `${e}|${s}`;
}

function pruneExpired(now = Date.now()) {
  for (const [k, v] of recentCertSends.entries()) {
    if (now - v.ts > DEDUP_TTL_MS) recentCertSends.delete(k);
  }
}

async function checkSupabaseAlreadySent(key) {
  const url = process.env.SUPABASE_URL;
  const srk = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !srk) return false;
  try {
    const since = new Date(Date.now() - DEDUP_TTL_MS).toISOString();
    const qs = `action=eq.certificate_email_sent&target=eq.${encodeURIComponent(key)}&created_at=gte.${encodeURIComponent(since)}&select=id&limit=1`;
    const r = await fetch(`${url.replace(/\/$/, '')}/rest/v1/admin_audit_log?${qs}`, {
      headers: { apikey: srk, Authorization: `Bearer ${srk}` }
    });
    if (!r.ok) return false;
    const rows = await r.json().catch(() => []);
    return Array.isArray(rows) && rows.length > 0;
  } catch {
    return false;
  }
}

async function logSupabaseCertSent(email, key, resendId) {
  const url = process.env.SUPABASE_URL;
  const srk = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !srk) return;
  try {
    await fetch(`${url.replace(/\/$/, '')}/rest/v1/admin_audit_log`, {
      method: 'POST',
      headers: {
        apikey: srk,
        Authorization: `Bearer ${srk}`,
        'Content-Type': 'application/json',
        Prefer: 'return=minimal'
      },
      body: JSON.stringify({
        actor_email: String(email || '').trim().toLowerCase(),
        action: 'certificate_email_sent',
        target: key,
        details: { resend_id: resendId || null }
      })
    });
  } catch {
    // Non-blocking audit log write
  }
}

export function __resetCertDedupForTest() {
  recentCertSends.clear();
  inFlightCertSends.clear();
}

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ error: 'Method not allowed' });
  }

  let body = req.body || {};
  if (typeof body === 'string') {
    try {
      body = JSON.parse(body);
    } catch {
      return res.status(400).json({ error: 'Invalid JSON request body' });
    }
  }

  const { email, seqNo, orderId, title, destination, arrivedAt, pngBase64 } = body;
  const normalizedEmail = String(email || '').trim().toLowerCase();
  if (!normalizedEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalizedEmail)) {
    return res.status(400).json({ error: 'Valid email address is required' });
  }

  const resendKey = process.env.RESEND_API_KEY;
  const fromEmail = process.env.CERTIFICATE_FROM_EMAIL;
  if (!resendKey || !fromEmail) {
    return res.status(200).json({
      sent: false,
      configured: false,
      message: '이메일 발송 환경 변수(RESEND_API_KEY, CERTIFICATE_FROM_EMAIL)가 아직 설정되지 않았습니다. 인증 카드는 기기에 직접 다운로드할 수 있습니다.'
    });
  }

  const safeSeq = String(seqNo || '#001').slice(0, 24);
  const dedupKey = buildDedupKey(normalizedEmail, safeSeq, orderId);
  const now = Date.now();
  pruneExpired(now);

  // 1. In-flight or recent memory cache check
  if (inFlightCertSends.has(dedupKey)) {
    return res.status(200).json({
      sent: true,
      alreadySent: true,
      deduplicated: true,
      configured: true,
      message: '이미 발송 요청이 처리 중입니다 (중복 발송 방지).'
    });
  }
  const prev = recentCertSends.get(dedupKey);
  if (prev && now - prev.ts <= DEDUP_TTL_MS) {
    return res.status(200).json({
      sent: true,
      alreadySent: true,
      deduplicated: true,
      configured: true,
      id: prev.id || null,
      message: '이미 발송된 인증 카드입니다 (중복 발송 방지).'
    });
  }

  // 2. Cross-instance Supabase check (optional, fail-open)
  inFlightCertSends.add(dedupKey);
  try {
    const dbSeen = await checkSupabaseAlreadySent(dedupKey);
    if (dbSeen) {
      recentCertSends.set(dedupKey, { ts: Date.now(), id: null });
      return res.status(200).json({
        sent: true,
        alreadySent: true,
        deduplicated: true,
        configured: true,
        message: '이미 발송된 인증 카드입니다 (중복 발송 방지).'
      });
    }

    const safeTitle = String(title || '나의 소망 엽서').slice(0, 120);
    const safeDest = String(destination || '달 · 고요의 바다 기지').slice(0, 120);
    const safeDate = String(arrivedAt || new Date().toISOString().slice(0, 10)).slice(0, 32);

    const payload = {
      from: fromEmail,
      to: [normalizedEmail],
      subject: `[WISH-POSTCARD] 소망 도착 인증 카드 ${safeSeq} · ${safeTitle}`,
      html: `
        <div style="font-family: -apple-system, BlinkMacSystemFont, sans-serif; background:#090d1e; color:#fef3c7; padding:28px; border-radius:16px; max-width:520px; margin:0 auto; border:1px solid #f59e0b55;">
          <div style="font-size:11px; letter-spacing:2px; color:#fbbf24; font-weight:700;">WISH-POSTCARD UNIVERSALEON</div>
          <h2 style="margin:8px 0 14px; font-size:20px; color:#fffbeb;">소망이 안전히 도착하여 보관되었습니다</h2>
          <p style="font-size:13px; color:#e2e8f0; margin:4px 0;"><strong>순번호:</strong> ${safeSeq}</p>
          <p style="font-size:13px; color:#e2e8f0; margin:4px 0;"><strong>제목:</strong> ${safeTitle}</p>
          <p style="font-size:13px; color:#e2e8f0; margin:4px 0;"><strong>목적지:</strong> ${safeDest}</p>
          <p style="font-size:13px; color:#e2e8f0; margin:4px 0;"><strong>도착일:</strong> ${safeDate}</p>
          <p style="margin-top:18px; font-size:11px; color:#94a3b8;">안전히 도착 · 영원히 보관 · 개인 금고는 본인 및 승인된 관리자만 열람 가능합니다.</p>
        </div>`
    };

    if (typeof pngBase64 === 'string' && pngBase64.startsWith('data:image/png;base64,')) {
      payload.attachments = [{
        filename: `wish-certificate-${safeSeq.replace(/[^a-zA-Z0-9_-]/g, '') || 'card'}.png`,
        content: pngBase64.replace('data:image/png;base64,', '')
      }];
    }

    const resp = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${resendKey}`,
        'Content-Type': 'application/json',
        'Idempotency-Key': dedupKey.slice(0, 128)
      },
      body: JSON.stringify(payload)
    });

    const data = await resp.json().catch(() => ({}));
    if (!resp.ok) {
      console.error('Resend API error:', resp.status, data);
      return res.status(502).json({
        sent: false,
        configured: true,
        error: data.message || 'Email provider rejected request'
      });
    }

    recentCertSends.set(dedupKey, { ts: Date.now(), id: data.id || null });
    await logSupabaseCertSent(normalizedEmail, dedupKey, data.id || null);

    return res.status(200).json({
      sent: true,
      alreadySent: false,
      deduplicated: false,
      configured: true,
      id: data.id || null
    });
  } catch (err) {
    console.error('send-certificate error:', err);
    return res.status(500).json({ sent: false, configured: true, error: 'Server error' });
  } finally {
    inFlightCertSends.delete(dedupKey);
  }
}
