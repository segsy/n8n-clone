// app/api/checkout/route.ts
import Stripe from "stripe";

export async function POST(req: Request) {
  const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!);

  const session = await stripe.checkout.sessions.create({
    mode: "subscription",
    line_items: [{ price: "price_pro", quantity: 1 }],
    success_url: "/dashboard",
    cancel_url: "/pricing",
  });

  return Response.json({ url: session.url });
}
