// src/payments/stripe.ts
import Stripe from "stripe";

if (!process.env.STRIPE_SECRET_KEY) {
  // allow local dev without Stripe, but prod should set it
}

export const stripe = new Stripe(process.env.STRIPE_SECRET_KEY || "", {
  apiVersion: "2024-06-20",
});

export type StripeCheckoutArgs = {
  customerEmail: string;
  priceId: string;
  successUrl: string;
  cancelUrl: string;
  metadata?: Record<string, string>;
};

export async function createStripeCheckoutSession(args: StripeCheckoutArgs) {
  const session = await stripe.checkout.sessions.create({
    mode: "subscription",
    customer_email: args.customerEmail,
    line_items: [{ price: args.priceId, quantity: 1 }],
    success_url: args.successUrl,
    cancel_url: args.cancelUrl,
    allow_promotion_codes: true,
    metadata: args.metadata,
  });

  return session;
}

export async function constructStripeEvent(params: {
  payload: string;
  signature: string;
}) {
  if (!process.env.STRIPE_WEBHOOK_SECRET) {
    throw new Error("Missing STRIPE_WEBHOOK_SECRET");
  }
  return stripe.webhooks.constructEvent(
    params.payload,
    params.signature,
    process.env.STRIPE_WEBHOOK_SECRET
  );
}
