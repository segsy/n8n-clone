// app/api/webhooks/paystack/route.ts
import crypto from "crypto";
import { upsertSubscription } from "@/src/payments/webhooks";

export const runtime = "nodejs";

export async function POST(req: Request) {
  const secret = process.env.PAYSTACK_WEBHOOK_SECRET;
  if (!secret) return new Response("Paystack not configured", { status: 500 });

  const raw = await req.text();
  const signature = req.headers.get("x-paystack-signature") ?? "";

  const hash = crypto.createHmac("sha512", secret).update(raw).digest("hex");
  if (hash !== signature) return new Response("Invalid signature", { status: 400 });

  const evt = JSON.parse(raw);

  // You decide mapping. Typical: subscription.create / charge.success
  // We'll expect workspaceId + plan in metadata.
  const data = evt?.data ?? {};
  const workspaceId = data?.metadata?.workspaceId;
  const plan = data?.metadata?.plan ?? "pro";

  if (!workspaceId) return Response.json({ ok: true });

  // Example status mapping:
  if (evt?.event === "subscription.create" || evt?.event === "charge.success") {
    await upsertSubscription({
      workspaceId,
      provider: "paystack",
      plan,
      status: "active",
      currentPeriodEnd: null,
    });
  }

  if (evt?.event === "subscription.disable") {
    await upsertSubscription({
      workspaceId,
      provider: "paystack",
      plan: "free",
      status: "canceled",
      currentPeriodEnd: null,
    });
  }

  return Response.json({ received: true });
}
