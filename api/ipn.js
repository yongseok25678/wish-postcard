import crypto from 'node:crypto';

export const PACK_TOPUP_MAP = {
  pack_10k: 10000,
  pack_30k: 30000,
  pack_50k: 50000
};

export function sortObjectKeysRecursive(value) {
  if (Array.isArray(value)) {
    return value.map(sortObjectKeysRecursive);
  }
  if (value !== null && typeof value === 'object') {
    const sorted = {};
    for (const key of Object.keys(value).sort()) {
      sorted[key] = sortObjectKeysRecursive(value[key]);
    }
    return sorted;
  }
  return value;
}

export function verifyNowPaymentsSignature(payload, signatureHex, ipnSecret) {
  if (!payload || typeof signatureHex !== 'string' || !signatureHex.trim() || !ipnSecret) {
    return false;
  }
  const canonical = JSON.stringify(sortObjectKeysRecursive(payload));
  const expectedHex = crypto
    .createHmac('sha512', ipnSecret)
    .update(canonical, 'utf8')
    .digest('hex');

  const sigBuf = Buffer.from(signatureHex.trim().toLowerCase(), 'utf8');
  const expBuf = Buffer.from(expectedHex.toLowerCase(), 'utf8');
  if (sigBuf.length !== expBuf.length) {
    return false;
  }
  return crypto.timingSafeEqual(sigBuf, expBuf);
}

export function detectCreditTopupAmount(orderPayload) {
  if (!orderPayload) return 0;
  const orderId = String(orderPayload.order_id || '');
  const desc = String(orderPayload.order_description || '');
  const isCreditOrder = orderId.startsWith('WPU-CR-') || /충전권|credit_pack|pack_10k|pack_30k|pack_50k/i.test(desc);
  if (!isCreditOrder) return 0;

  if (/pack_50k|50,000원/i.test(desc)) return PACK_TOPUP_MAP.pack_50k;
  if (/pack_30k|30,000원/i.test(desc)) return PACK_TOPUP_MAP.pack_30k;
  if (/pack_10k|10,000원/i.test(desc)) return PACK_TOPUP_MAP.pack_10k;

  const usd = Number(orderPayload.price_amount || 0);
  if (usd >= 34) return PACK_TOPUP_MAP.pack_50k;
  if (usd >= 20) return PACK_TOPUP_MAP.pack_30k;
  if (usd >= 6.5) return PACK_TOPUP_MAP.pack_10k;
  return 0;
}

async function updateSupabaseOrder(orderPayload) {
  const supabaseUrl = process.env.SUPABASE_URL;
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!supabaseUrl || !serviceKey || !orderPayload?.order_id) {
    return { skipped: true };
  }

  const endpoint = `${supabaseUrl.replace(/\/$/, '')}/rest/v1/postcard_orders?order_id=eq.${encodeURIComponent(orderPayload.order_id)}`;
  const resp = await fetch(endpoint, {
    method: 'PATCH',
    headers: {
      apikey: serviceKey,
      Authorization: `Bearer ${serviceKey}`,
      'Content-Type': 'application/json',
      Prefer: 'return=minimal'
    },
    body: JSON.stringify({
      payment_status: orderPayload.payment_status || 'unknown',
      payment_id: orderPayload.payment_id ? String(orderPayload.payment_id) : null,
      pay_currency: orderPayload.pay_currency || null,
      actually_paid: orderPayload.actually_paid ?? null,
      updated_at: new Date().toISOString()
    })
  });

  if (!resp.ok) {
    const text = await resp.text().catch(() => '');
    console.error('Supabase postcard_orders PATCH failed:', resp.status, text.slice(0, 200));
    return { skipped: false, ok: false, status: resp.status };
  }
  return { skipped: false, ok: true };
}

async function applySupabaseCreditTopup(orderPayload) {
  const supabaseUrl = process.env.SUPABASE_URL;
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
  const status = String(orderPayload?.payment_status || '').toLowerCase();
  if (status !== 'finished' && status !== 'confirmed') {
    return { skipped: true, reason: `status_${status || 'unknown'}` };
  }

  const amountKrw = detectCreditTopupAmount(orderPayload);
  if (amountKrw <= 0) {
    return { skipped: true, reason: 'not_credit_pack' };
  }

  if (!supabaseUrl || !serviceKey) {
    console.log('Supabase env vars not configured yet; skipping credit top-up RPC for order', orderPayload?.order_id);
    return { skipped: true, reason: 'supabase_not_configured', amountKrw };
  }

  // Extract email if present in order payload or fallback to payer_email/customer_email
  const emailMatch = String(orderPayload.order_description || '').match(/[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/);
  const email = String(orderPayload.customer_email || orderPayload.payer_email || (emailMatch ? emailMatch[0] : '')).trim().toLowerCase();
  if (!email) {
    return { skipped: true, reason: 'missing_email', amountKrw };
  }

  const rpcUrl = `${supabaseUrl.replace(/\/$/, '')}/rest/v1/rpc/apply_credit_topup`;
  const resp = await fetch(rpcUrl, {
    method: 'POST',
    headers: {
      apikey: serviceKey,
      Authorization: `Bearer ${serviceKey}`,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      p_email: email,
      p_payment_id: orderPayload.payment_id ? String(orderPayload.payment_id) : null,
      p_order_id: orderPayload.order_id || null,
      p_amount_krw: amountKrw,
      p_reason: `credit_pack_topup_${amountKrw}`
    })
  });

  if (!resp.ok) {
    const text = await resp.text().catch(() => '');
    console.error('Supabase apply_credit_topup RPC failed:', resp.status, text.slice(0, 200));
    return { skipped: false, ok: false, status: resp.status };
  }
  const result = await resp.json().catch(() => null);
  return { skipped: false, ok: true, amountKrw, result };
}

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const ipnSecret = process.env.NOWPAYMENTS_IPN_SECRET;
  if (!ipnSecret) {
    return res.status(500).json({ error: 'NOWPAYMENTS_IPN_SECRET is not configured' });
  }

  const signature = req.headers['x-nowpayments-sig'];
  if (!signature || typeof signature !== 'string') {
    return res.status(401).json({ error: 'Missing x-nowpayments-sig header' });
  }

  let body = req.body || {};
  if (typeof body === 'string') {
    try {
      body = JSON.parse(body);
    } catch {
      return res.status(400).json({ error: 'Invalid JSON body' });
    }
  }

  if (!verifyNowPaymentsSignature(body, signature, ipnSecret)) {
    return res.status(401).json({ error: 'Invalid IPN signature' });
  }

  try {
    const dbResult = await updateSupabaseOrder(body);
    const creditResult = await applySupabaseCreditTopup(body);
    return res.status(200).json({
      received: true,
      order_id: body.order_id || null,
      payment_status: body.payment_status || null,
      supabase: dbResult,
      creditTopup: creditResult
    });
  } catch (err) {
    console.error('IPN processing error:', err);
    return res.status(500).json({ error: 'Internal server error' });
  }
}
