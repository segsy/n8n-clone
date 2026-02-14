// app/api/webhooks/stripe/route.ts
import Stripe from "stripe";
import { upsertSubscription } from "@/src/payments/webhooks";

export const runtime = "nodejs";

const stripeKey = process.env.STRIPE_SECRET_KEY;
const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET;

export async function POST(req: Request) {
  if (!stripeKey || !webhookSecret) {
    return new Response("Stripe not configured", { status: 500 });
  }

  const stripe = new Stripe(stripeKey, { apiVersion: "2024-06-20" as any });

  const sig = req.headers.get("stripe-signature");
  const body = await req.text();

  let event: Stripe.Event;
  try {
    event = stripe.webhooks.constructEvent(body, sig ?? "", webhookSecret);
  } catch (err: any) {
    return new Response(`Invalid signature: ${err?.message ?? "error"}`, { status: 400 });
  }

  // Expect workspaceId in metadata
  // In your checkout session / subscription metadata, set: workspaceId + plan
  if (event.type === "customer.subscription.created" || event.type === "customer.subscription.updated") {
    const sub = event.data.object as Stripe.Subscription;
    const workspaceId = (sub.metadata?.workspaceId ?? "") as string;
    const plan = (sub.metadata?.plan ?? "pro") as string;

    if (workspaceId) {
      const periodEnd = sub.current_period_end ? new Date(sub.current_period_end * 1000) : null;
      await upsertSubscription({
        workspaceId,
        provider: "stripe",
        plan,
        status: sub.status,
        currentPeriodEnd: periodEnd,
      });
    }
  }

  if (event.type === "customer.subscription.deleted") {
    const sub = event.data.object as Stripe.Subscription;
    const workspaceId = (sub.metadata?.workspaceId ?? "") as string;
    const plan = (sub.metadata?.plan ?? "free") as string;

    if (workspaceId) {
      await upsertSubscription({
        workspaceId,
        provider: "stripe",
        plan,
        status: "canceled",
        currentPeriodEnd: null,
      });
    }
  }

  return Response.json({ received: true });
}
