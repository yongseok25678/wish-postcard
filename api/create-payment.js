export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const apiKey = process.env.NOWPAYMENTS_API_KEY;
  if (!apiKey) {
    return res.status(500).json({ error: 'NOWPAYMENTS_API_KEY is not configured' });
  }

  try {
    const { amountUsd, orderDescription, planetName, senderName } = req.body || {};
    const numericAmount = Number(amountUsd);

    // TODO: Replace client-supplied amountUsd with server-side destination/tier price lookup.
    if (!Number.isFinite(numericAmount) || numericAmount < 5) {
      return res.status(400).json({ error: 'Minimum payment amount is $5.00 USD' });
    }

    const origin = req.headers.origin || `https://${req.headers.host}`;
    const orderId = `WP-${Date.now()}-${Math.floor(Math.random() * 1000)}`;

    const response = await fetch('https://api.nowpayments.io/v1/invoice', {
      method: 'POST',
      headers: {
        'x-api-key': apiKey,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        price_amount: numericAmount,
        price_currency: 'usd',
        order_id: orderId,
        order_description:
          orderDescription ||
          `WISH-POSTCARD UNIVERSAL Xi · ${planetName || 'Cosmic Voyage'} · ${senderName || 'Traveler'}`,
        success_url: `${origin}/?payment=success&order_id=${encodeURIComponent(orderId)}`,
        cancel_url: `${origin}/?payment=cancel&order_id=${encodeURIComponent(orderId)}`
      })
    });

    const data = await response.json();

    if (!response.ok || !data.invoice_url) {
      console.error('NOWPayments invoice creation failed:', response.status, data);
      return res.status(response.status || 500).json({
        error: 'Failed to create NOWPayments invoice'
      });
    }

    return res.status(200).json({
      invoice_id: data.id,
      invoice_url: data.invoice_url,
      order_id: orderId
    });
  } catch (err) {
    console.error('create-payment error:', err);
    return res.status(500).json({ error: 'Server error' });
  }
}
