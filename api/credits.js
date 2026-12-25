import { calculateAuthoritativePrice } from './create-payment.js';

function isValidEmail(email) {
  return typeof email === 'string' && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
}

export default async function handler(req, res) {
  const supabaseUrl = process.env.SUPABASE_URL;
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
  const configured = Boolean(supabaseUrl && serviceKey);

  if (req.method === 'GET') {
    const rawEmail = String((req.query && req.query.email) || '').trim().toLowerCase();
    if (!isValidEmail(rawEmail)) {
      return res.status(400).json({ ok: false, configured, error: '유효한 이메일 주소를 입력해 주세요.' });
    }

    if (!configured) {
      return res.status(200).json({
        ok: true,
        configured: false,
        email: rawEmail,
        balanceKrw: 0,
        note: 'Supabase 충전권 DB 연결 대기 중입니다. 설정 완료 후 실제 잔액이 표시됩니다.'
      });
    }

    try {
      const url = `${supabaseUrl.replace(/\/$/, '')}/rest/v1/credit_accounts?email=eq.${encodeURIComponent(rawEmail)}&select=email,balance_krw`;
      const resp = await fetch(url, {
        method: 'GET',
        headers: {
          apikey: serviceKey,
          Authorization: `Bearer ${serviceKey}`,
          Accept: 'application/json'
        }
      });
      if (!resp.ok) {
        return res.status(200).json({
          ok: false,
          configured: true,
          email: rawEmail,
          balanceKrw: 0,
          note: '잔액을 불러오지 못했습니다. 잠시 후 다시 확인해 주세요.'
        });
      }
      const rows = await resp.json().catch(() => []);
      const balanceKrw = Array.isArray(rows) && rows[0] ? Math.max(0, Number(rows[0].balance_krw) || 0) : 0;
      return res.status(200).json({ ok: true, configured: true, email: rawEmail, balanceKrw });
    } catch (err) {
      console.error('credits GET error:', err);
      return res.status(500).json({ ok: false, configured: true, error: 'Server error' });
    }
  }

  if (req.method === 'POST') {
    let body = req.body || {};
    if (typeof body === 'string') {
      try {
        body = JSON.parse(body);
      } catch {
        return res.status(400).json({ ok: false, error: 'Invalid JSON request body' });
      }
    }

    const { action, email, planetId, destination, charCount, wishTitle } = body;
    if (action !== 'spend') {
      return res.status(400).json({ ok: false, error: 'Unsupported action' });
    }

    const cleanEmail = String(email || '').trim().toLowerCase();
    if (!isValidEmail(cleanEmail)) {
      return res.status(400).json({ ok: false, error: '유효한 이메일 주소를 입력해 주세요.' });
    }

    if (!configured) {
      return res.status(503).json({
        ok: false,
        configured: false,
        error: 'Supabase 충전권 DB가 아직 연결되지 않았습니다.'
      });
    }

    // Server-side authoritative price check (Moon 4th+ = 1,500 KRW, +$1/1,000 chars over 600)
    const quote = calculateAuthoritativePrice({
      destination,
      planetId,
      isMoonFree: false,
      moonUsedCount: 3,
      charCount
    });
    if (quote.error) {
      return res.status(quote.status || 400).json({ ok: false, error: quote.error });
    }

    const orderId = `WPU-SP-${Date.now()}-${Math.floor(Math.random() * 10000).toString().padStart(4, '0')}`;
    try {
      const rpcUrl = `${supabaseUrl.replace(/\/$/, '')}/rest/v1/rpc/spend_credit_for_postcard`;
      const resp = await fetch(rpcUrl, {
        method: 'POST',
        headers: {
          apikey: serviceKey,
          Authorization: `Bearer ${serviceKey}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          p_email: cleanEmail,
          p_order_id: orderId,
          p_planet_id: Number(planetId ?? 0),
          p_char_count: Number(quote.charCount || 0),
          p_amount_krw: Number(quote.totalKrw),
          p_reason: `postcard_spend:${String(wishTitle || quote.destination || 'wish').slice(0, 40)}`
        })
      });

      const data = await resp.json().catch(() => null);
      if (!resp.ok || !Array.isArray(data) || !data[0]) {
        return res.status(502).json({ ok: false, error: '잔액 차감 처리에 실패했습니다.' });
      }
      const row = data[0];
      if (!row.success) {
        return res.status(402).json({
          ok: false,
          error: '보유 잔액이 부족합니다.',
          balanceKrw: Number(row.balance_krw || 0),
          requiredKrw: Number(quote.totalKrw)
        });
      }

      const remainingKrw = Number(row.balance_krw || 0);
      const spentKrw = Number(row.spent_krw || quote.totalKrw);
      return res.status(200).json({
        ok: true,
        configured: true,
        orderId,
        email: cleanEmail,
        spentKrw,
        remainingKrw,
        balanceKrw: remainingKrw,
        previousBalanceKrw: remainingKrw + spentKrw
      });
    } catch (err) {
      console.error('credits POST error:', err);
      return res.status(500).json({ ok: false, error: 'Server error' });
    }
  }

  res.setHeader('Allow', 'GET, POST');
  return res.status(405).json({ ok: false, error: 'Method not allowed' });
}
