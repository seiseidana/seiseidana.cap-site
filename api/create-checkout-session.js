// /api/create-checkout-session.js
// Vercel Serverless function
import Stripe from 'stripe';

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY, {
  apiVersion: '2024-06-20',
});

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ error: 'Method Not Allowed' });
  }

  const {
    name, email, tel, address, theme, photoUrl, notes
  } = req.body || {};

  try {
    const session = await stripe.checkout.sessions.create({
      mode: 'payment',
      locale: 'ja',
      currency: 'jpy',
      line_items: [{
        price_data: {
          currency: 'jpy',
          product_data: {
            name: '一点物キャップ オーダー',
            description: 'CAPS by Taketo | 先払い（送料着払い）',
          },
          unit_amount: 24200, // ¥24,200
        },
        quantity: 1
      }],
      customer_email: email || undefined,
      success_url: `${req.headers.origin}/success.html`,
      cancel_url: `${req.headers.origin}/cancel.html`,
      automatic_tax: { enabled: false },
      shipping_address_collection: { // 住所はStripe側でも取得
        allowed_countries: ['JP']
      },
      metadata: {
        name: safe(name),
        tel: safe(tel),
        address: safe(address),
        theme: safe(theme),
        photoUrl: safe(photoUrl),
        notes: safe(notes)
      }
    });

    return res.status(200).json({ url: session.url });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: 'Failed to create session' });
  }
}

function safe(v){
  if (!v) return '';
  return String(v).slice(0, 500); // metadata制限
}
