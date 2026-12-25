export const ALLOWED_MIN_CURRENCIES = [
  'usdttrc20',
  'usdtmatic',
  'trx',
  'ltc',
  'xrp',
  'btc',
  'eth'
];

export function sanitizeCurrency(val) {
  if (typeof val !== 'string') return '';
  const c = val.trim().toLowerCase();
  return ALLOWED_MIN_CURRENCIES.includes(c) ? c : '';
}

export default async function handler(req, res) {
  if (req.method !== 'GET') {
    res.setHeader('Allow', 'GET');
    return res.status(405).json({ ok: false, error: 'Method not allowed' });
  }

  const query = req.query || {};
  const currency = sanitizeCurrency(query.currency || '');
  const requestedUsd = Number(query.amountUsd || 0);

  if (!currency) {
    return res.status(400).json({
      ok: false,
      fallback: true,
      note: '지원 코인(usdttrc20, usdtmatic, trx, ltc, xrp, btc, eth)을 선택해 주세요.'
    });
  }

  if (!Number.isFinite(requestedUsd) || requestedUsd <= 0) {
    return res.status(400).json({
      ok: false,
      fallback: true,
      currency,
      note: '유효한 결제 금액(USD)이 필요합니다.'
    });
  }

  const apiKey = process.env.NOWPAYMENTS_API_KEY;
  if (!apiKey) {
    return res.status(200).json({
      ok: false,
      fallback: true,
      currency,
      requestedUsd: Number(requestedUsd.toFixed(2)),
      note: '실시간 최소 금액 조회 설정이 대기 중입니다. 소액(7,000원 미만)은 충전권 결제를 권장합니다.'
    });
  }

  try {
    const url = `https://api.nowpayments.io/v1/min-amount?currency_from=${encodeURIComponent(currency)}&fiat_equivalent=usd`;
    const response = await fetch(url, {
      method: 'GET',
      headers: {
        'x-api-key': apiKey,
        'Accept': 'application/json'
      }
    });

    const rawText = await response.text();
    let data = {};
    try {
      data = rawText ? JSON.parse(rawText) : {};
    } catch {
      return res.status(200).json({
        ok: false,
        fallback: true,
        currency,
        requestedUsd: Number(requestedUsd.toFixed(2)),
        note: '실시간 최소 금액 응답을 읽지 못했습니다. 소액 결제는 충전권 탭을 이용해 주세요.'
      });
    }

    if (!response.ok) {
      return res.status(200).json({
        ok: false,
        fallback: true,
        currency,
        requestedUsd: Number(requestedUsd.toFixed(2)),
        note: '실시간 최소 금액을 불러오지 못했습니다. 소액 결제는 충전권 탭을 권장합니다.'
      });
    }

    const minAmountCrypto = Number(data.min_amount);
    const minAmountUsd = Number(data.fiat_equivalent);
    const hasUsd = Number.isFinite(minAmountUsd) && minAmountUsd > 0;
    const meetsMinimum = hasUsd ? requestedUsd >= minAmountUsd : null;

    return res.status(200).json({
      ok: true,
      currency,
      minAmountCrypto: Number.isFinite(minAmountCrypto) ? minAmountCrypto : null,
      minAmountUsd: hasUsd ? Number(minAmountUsd.toFixed(2)) : null,
      requestedUsd: Number(requestedUsd.toFixed(2)),
      meetsMinimum,
      note: meetsMinimum === true
        ? `현재 금액($${requestedUsd.toFixed(2)})은 ${currency.toUpperCase()} 최소 한도를 충족합니다.`
        : (meetsMinimum === false
            ? `현재 ${currency.toUpperCase()} 최소 결제 금액은 약 $${minAmountUsd.toFixed(2)}입니다.`
            : '최소 금액 정보를 확인했습니다.')
    });
  } catch (err) {
    console.error('check-min-amount error:', err);
    return res.status(200).json({
      ok: false,
      fallback: true,
      currency,
      requestedUsd: Number(requestedUsd.toFixed(2)),
      note: '네트워크 오류로 실시간 조회를 건너뛰었습니다. 소액은 충전권 결제를 권장합니다.'
    });
  }
}
