import crypto from 'node:crypto';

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
    return res.status(200).json({
      received: true,
      order_id: body.order_id || null,
      payment_status: body.payment_status || null,
      supabase: dbResult
    });
  } catch (err) {
    console.error('IPN processing error:', err);
    return res.status(500).json({ error: 'Internal server error' });
  }
}
