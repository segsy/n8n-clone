// app/api/webhooks/paypal/route.ts
import { upsertSubscription } from "@/src/payments/webhooks";

export const runtime = "nodejs";

export async function POST(req: Request) {
  // TODO: verify with PayPal "Verify Webhook Signature" API.
  // For now, we accept payload and require an internal shared secret header.
  const shared = process.env.PAYPAL_WEBHOOK_SHARED_SECRET;
  if (!shared) return new Response("PayPal not configured", { status: 500 });

  const provided = req.headers.get("x-flowwhip-webhook-secret");
  if (provided !== shared) return new Response("Invalid signature", { status: 400 });

  const evt = await req.json();
  const resource = evt?.resource ?? {};

  // Expect workspaceId + plan stored in custom_id or metadata equivalent
  const workspaceId = resource?.custom_id || resource?.customId || resource?.metadata?.workspaceId;
  const plan = resource?.metadata?.plan ?? "pro";

  if (!workspaceId) return Response.json({ ok: true });

  if (evt?.event_type?.includes("BILLING.SUBSCRIPTION.ACTIVATED")) {
    await upsertSubscription({
      workspaceId,
      provider: "paypal",
      plan,
      status: "active",
      currentPeriodEnd: null,
    });
  }

  if (evt?.event_type?.includes("BILLING.SUBSCRIPTION.CANCELLED")) {
    await upsertSubscription({
      workspaceId,
      provider: "paypal",
      plan: "free",
      status: "canceled",
      currentPeriodEnd: null,
    });
  }

  return Response.json({ received: true });
}
