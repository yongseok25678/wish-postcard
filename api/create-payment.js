export const USD_TO_KRW = 1380;
export const FREE_CHAR_LIMIT = 600;
export const OVERAGE_STEP_CHARS = 1000;
export const OVERAGE_USD_PER_STEP = 1;

export const ALLOWED_PAY_CURRENCIES = [
  'usdttrc20',
  'usdtmatic',
  'trx',
  'ltc',
  'xrp',
  'btc',
  'eth'
];

export const CREDIT_PACKS = {
  pack_10k: { id: 'pack_10k', krw: 10000, label: '10,000원 충전권' },
  pack_30k: { id: 'pack_30k', krw: 30000, label: '30,000원 충전권' },
  pack_50k: { id: 'pack_50k', krw: 50000, label: '50,000원 충전권' }
};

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
  return Number((Number(krw || 0) / USD_TO_KRW).toFixed(2));
}

export function sanitizePayCurrency(payCurrency) {
  if (typeof payCurrency !== 'string') return undefined;
  const normalized = payCurrency.trim().toLowerCase();
  if (!normalized || normalized === 'auto') return undefined;
  return ALLOWED_PAY_CURRENCIES.includes(normalized) ? normalized : undefined;
}

export function calculateCharOverage(charCount) {
  const n = Math.max(0, Math.floor(Number(charCount) || 0));
  const extraChars = Math.max(0, n - FREE_CHAR_LIMIT);
  const steps = extraChars > 0 ? Math.ceil(extraChars / OVERAGE_STEP_CHARS) : 0;
  const overageUsd = steps * OVERAGE_USD_PER_STEP;
  const overageKrw = overageUsd * USD_TO_KRW;
  return { charCount: n, extraChars, steps, overageUsd, overageKrw };
}

export function calculateCreditPackPrice(packId) {
  const key = typeof packId === 'string' ? packId.trim().toLowerCase() : '';
  const pack = CREDIT_PACKS[key];
  if (!pack) {
    return { error: `Unknown credit pack: ${key || 'missing'}`, status: 400 };
  }
  return {
    orderType: 'credit_pack',
    packId: pack.id,
    label: pack.label,
    baseKrw: pack.krw,
    baseUsd: krwToUsd(pack.krw),
    charCount: 0,
    extraChars: 0,
    steps: 0,
    overageUsd: 0,
    overageKrw: 0,
    totalKrw: pack.krw,
    totalUsd: krwToUsd(pack.krw)
  };
}

export function calculateAuthoritativePrice({ destination, planetId, isMoonFree, moonUsedCount, charCount }) {
  let destKey = typeof destination === 'string' && destination.trim()
    ? destination.trim().toLowerCase()
    : (planetId !== undefined && PLANET_ID_TO_KEY[Number(planetId)]
        ? PLANET_ID_TO_KEY[Number(planetId)]
        : '');

  if (!destKey || !(destKey in KRW_PRICING_TABLE)) {
    return { error: `Unknown destination: ${destKey || 'missing'}`, status: 400 };
  }

  const freeMoonEligible =
    destKey === 'moon' &&
    (isMoonFree === true || (Number.isFinite(Number(moonUsedCount)) && Number(moonUsedCount) < 3));

  let baseKrw = 0;
  if (destKey === 'moon') {
    if (freeMoonEligible) {
      baseKrw = 0;
    } else {
      destKey = 'moon_extra';
      baseKrw = KRW_PRICING_TABLE.moon_extra;
    }
  } else {
    baseKrw = KRW_PRICING_TABLE[destKey];
  }

  const overage = calculateCharOverage(charCount);
  const totalKrw = baseKrw + overage.overageKrw;
  const totalUsd = Number((krwToUsd(baseKrw) + overage.overageUsd).toFixed(2));

  return {
    orderType: 'single',
    destination: destKey,
    freeMoonEligible,
    baseKrw,
    baseUsd: krwToUsd(baseKrw),
    ...overage,
    totalKrw,
    totalUsd
  };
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
      orderType,
      packId,
      payCurrency,
      destination,
      planetId,
      isMoonFree,
      moonUsedCount,
      charCount,
      orderDescription,
      planetName,
      senderName
    } = body;

    const isCreditPack = orderType === 'credit_pack' || Boolean(packId);
    const quote = isCreditPack
      ? calculateCreditPackPrice(packId)
      : calculateAuthoritativePrice({
          destination,
          planetId,
          isMoonFree,
          moonUsedCount,
          charCount
        });

    if (quote.error) {
      return res.status(quote.status || 400).json({ error: quote.error });
    }

    if (quote.totalKrw <= 0 || quote.totalUsd <= 0) {
      return res.status(400).json({
        error: 'Moon launches 1–3 within 600 chars are free (0 KRW). Payment is not required.',
        quote
      });
    }

    const cleanPayCurrency = sanitizePayCurrency(payCurrency);
    const proto = req.headers['x-forwarded-proto'] || 'https';
    const host = req.headers['x-forwarded-host'] || req.headers.host;
    const origin = req.headers.origin || `${proto}://${host}`;
    const prefix = isCreditPack ? 'WPU-CR' : 'WPU';
    const orderId = `${prefix}-${Date.now()}-${Math.floor(Math.random() * 10000).toString().padStart(4, '0')}`;

    const overageLabel = quote.steps > 0 ? ` + ${quote.extraChars}자 (+$${quote.overageUsd})` : '';
    const defaultDesc = isCreditPack
      ? `WISH-POSTCARD UNIVERSALEON · ${quote.label} (${quote.totalKrw.toLocaleString('ko-KR')}원) · ${senderName || 'Traveler'}`
      : `WISH-POSTCARD UNIVERSALEON · ${planetName || quote.destination} (${quote.totalKrw.toLocaleString('ko-KR')}원${overageLabel}) · ${senderName || 'Traveler'}`;

    const invoicePayload = {
      price_amount: quote.totalUsd,
      price_currency: 'usd',
      order_id: orderId,
      order_description: orderDescription || defaultDesc,
      ipn_callback_url: `${origin}/api/ipn`,
      success_url: `${origin}/?payment=success&order_id=${encodeURIComponent(orderId)}`,
      cancel_url: `${origin}/?payment=cancel&order_id=${encodeURIComponent(orderId)}`
    };
    if (cleanPayCurrency) {
      invoicePayload.pay_currency = cleanPayCurrency;
    }

    const response = await fetch('https://api.nowpayments.io/v1/invoice', {
      method: 'POST',
      headers: {
        'x-api-key': apiKey,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(invoicePayload)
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
      return res.status(response.status || 500).json({ error: 'Failed to create NOWPayments invoice' });
    }

    return res.status(200).json({
      invoice_id: data.id,
      invoice_url: data.invoice_url,
      paymentUrl: data.invoice_url,
      order_id: orderId,
      order_type: quote.orderType,
      pack_id: quote.packId || null,
      pay_currency: cleanPayCurrency || null,
      destination: quote.destination || null,
      base_krw: quote.baseKrw,
      overage_usd: quote.overageUsd,
      overage_krw: quote.overageKrw,
      char_count: quote.charCount,
      price_krw: quote.totalKrw,
      price_usd: quote.totalUsd,
      usd_to_krw: USD_TO_KRW
    });
  } catch (err) {
    console.error('create-payment error:', err);
    return res.status(500).json({ error: 'Server error' });
  }
}
