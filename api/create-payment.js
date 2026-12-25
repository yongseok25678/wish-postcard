export const USD_TO_KRW = 1380;

export const KRW_PRICING_TABLE = {
  moon: 0,
  moon_extra: 1500,
  venus: 2500,
  mars: 4000,
  mercury: 5500,
  europa: 8000,
  titan: 11500,
  uranus: 15500,
  triton: 20000,
  pluto: 25000,
  alpha_centauri: 30000,
  sirius: 35000,
  ewha: 40000,
  orion_nebula: 45000,
  galaxy_edge: 50000,
  custom_ai: 50000
};

export const PLANET_ID_TO_KEY = {
  0: 'moon',
  10: 'venus',
  1: 'mars',
  11: 'mercury',
  2: 'europa',
  3: 'titan',
  12: 'uranus',
  4: 'triton',
  13: 'pluto',
  5: 'alpha_centauri',
  6: 'sirius',
  8: 'ewha',
  7: 'orion_nebula',
  9: 'galaxy_edge'
};

export function krwToUsd(krw) {
  return Number((krw / USD_TO_KRW).toFixed(2));
}

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const apiKey = process.env.NOWPAYMENTS_API_KEY;
  if (!apiKey) {
    return res.status(500).json({ error: 'NOWPAYMENTS_API_KEY is not configured' });
  }

  try {
    let body = req.body || {};
    if (typeof body === 'string') {
      try {
        body = JSON.parse(body);
      } catch {
        return res.status(400).json({ error: 'Invalid JSON request body' });
      }
    }

    const {
      destination,
      planetId,
      isMoonFree,
      moonUsedCount,
      orderDescription,
      planetName,
      senderName
    } = body;

    let destKey = typeof destination === 'string' && destination.trim()
      ? destination.trim().toLowerCase()
      : (planetId !== undefined && PLANET_ID_TO_KEY[Number(planetId)]
          ? PLANET_ID_TO_KEY[Number(planetId)]
          : '');

    if (!destKey || !(destKey in KRW_PRICING_TABLE)) {
      return res.status(400).json({ error: `Unknown destination: ${destKey || 'missing'}` });
    }

    // Moon free quota guard (1~3 launches free, 4th+ charged 1,500 KRW)
    if (destKey === 'moon') {
      if (isMoonFree === true || (Number.isFinite(Number(moonUsedCount)) && Number(moonUsedCount) < 3)) {
        return res.status(400).json({
          error: 'Moon launches 1–3 are free (0 KRW). Payment is only required from the 4th launch.'
        });
      }
      destKey = 'moon_extra';
    }

    const priceKrw = KRW_PRICING_TABLE[destKey];
    if (!Number.isFinite(priceKrw) || priceKrw <= 0) {
      return res.status(400).json({ error: 'Selected destination does not require payment.' });
    }

    const priceUsd = krwToUsd(priceKrw);
    const proto = req.headers['x-forwarded-proto'] || 'https';
    const host = req.headers['x-forwarded-host'] || req.headers.host;
    const origin = req.headers.origin || `${proto}://${host}`;
    const orderId = `WPU-${Date.now()}-${Math.floor(Math.random() * 10000).toString().padStart(4, '0')}`;

    const response = await fetch('https://api.nowpayments.io/v1/invoice', {
      method: 'POST',
      headers: {
        'x-api-key': apiKey,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        price_amount: priceUsd,
        price_currency: 'usd',
        order_id: orderId,
        order_description:
          orderDescription ||
          `WISH-POSTCARD UNIVERSALEON · ${planetName || destKey} (${priceKrw.toLocaleString('ko-KR')} KRW) · ${senderName || 'Traveler'}`,
        ipn_callback_url: `${origin}/api/ipn`,
        success_url: `${origin}/?payment=success&order_id=${encodeURIComponent(orderId)}`,
        cancel_url: `${origin}/?payment=cancel&order_id=${encodeURIComponent(orderId)}`
      })
    });

    const rawText = await response.text();
    let data = {};
    try {
      data = rawText ? JSON.parse(rawText) : {};
    } catch {
      console.error('NOWPayments returned non-JSON response:', response.status, rawText.slice(0, 300));
      return res.status(502).json({ error: 'Invalid response from NOWPayments' });
    }

    if (!response.ok || !data.invoice_url) {
      console.error('NOWPayments invoice creation failed:', response.status, data);
      return res.status(response.status || 500).json({
        error: 'Failed to create NOWPayments invoice'
      });
    }

    return res.status(200).json({
      invoice_id: data.id,
      invoice_url: data.invoice_url,
      paymentUrl: data.invoice_url,
      order_id: orderId,
      destination: destKey,
      price_krw: priceKrw,
      price_usd: priceUsd,
      usd_to_krw: USD_TO_KRW
    });
  } catch (err) {
    console.error('create-payment error:', err);
    return res.status(500).json({ error: 'Server error' });
  }
}
