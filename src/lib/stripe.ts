import Stripe from 'stripe';

let _stripe: Stripe | null = null;

export function getStripe(): Stripe {
  if (!_stripe) {
    const key = process.env.STRIPE_SECRET_KEY;
    if (!key) {
      throw new Error('Falta STRIPE_SECRET_KEY');
    }
    _stripe = new Stripe(key, { apiVersion: '2025-02-24' as any });
  }
  return _stripe;
}

export const PRICES = {
  monthly: process.env.NEXT_PUBLIC_STRIPE_PRICE_MONTHLY || 'price_monthly',
  yearly: process.env.NEXT_PUBLIC_STRIPE_PRICE_YEARLY || 'price_yearly',
  lifetime: process.env.NEXT_PUBLIC_STRIPE_PRICE_LIFETIME || 'price_lifetime',
};

export async function createCheckoutSession(
  customerId: string | undefined,
  priceId: string,
  userId: string,
  successUrl: string,
  cancelUrl: string
) {
  const stripe = getStripe();
  const session = await stripe.checkout.sessions.create({
    customer: customerId,
    mode: 'subscription',
    line_items: [{ price: priceId, quantity: 1 }],
    success_url: successUrl,
    cancel_url: cancelUrl,
    metadata: { userId },
  });
  return session;
}

export async function createLifetimeCheckoutSession(
  priceId: string,
  userId: string,
  successUrl: string,
  cancelUrl: string
) {
  const stripe = getStripe();
  const session = await stripe.checkout.sessions.create({
    mode: 'payment',
    line_items: [{ price: priceId, quantity: 1 }],
    success_url: successUrl,
    cancel_url: cancelUrl,
    metadata: { userId, type: 'lifetime' },
  });
  return session;
}
