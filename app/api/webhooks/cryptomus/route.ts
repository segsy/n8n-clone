// app/api/webhooks/cryptomus/route.ts
import crypto from "crypto";
import { upsertSubscription } from "@/src/payments/webhooks";

export const runtime = "nodejs";

/**
 * Typical Cryptomus verification:
 * - receive JSON body
 * - get "sign" header/value
 * - compute md5(base64(json)+API_KEY) or similar depending on docs/config
 * Your exact signature scheme may differ; adjust to Cryptomus docs for your mode.
 */

export async function POST(req: Request) {
  const apiKey = process.env.CRYPTOMUS_API_KEY;
  if (!apiKey) return new Response("Cryptomus not configured", { status: 500 });

  const raw = await req.text();
  const incomingSign = req.headers.get("sign") ?? req.headers.get("x-signature") ?? "";

  // Common scheme: md5(base64(body) + apiKey)
  const base64 = Buffer.from(raw).toString("base64");
  const computed = crypto.createHash("md5").update(base64 + apiKey).digest("hex");

  if (incomingSign && computed !== incomingSign) {
    return new Response("Invalid signature", { status: 400 });
  }

  const evt = JSON.parse(raw);

  // Expect you include workspaceId + plan in order_id or additional_data/metadata.
  const workspaceId =
    evt?.additional_data?.workspaceId ||
    evt?.metadata?.workspaceId ||
    (evt?.order_id ? String(evt.order_id).split(":")[0] : null);

  const plan = evt?.additional_data?.plan || evt?.metadata?.plan || "pro";
  const status = evt?.status || "unknown";

  if (workspaceId) {
    const mapped =
      status === "paid" || status === "paid_over"
        ? "active"
        : status === "cancel" || status === "fail"
        ? "canceled"
        : "pending";

    await upsertSubscription({
      workspaceId,
      provider: "cryptomus",
      plan,
      status: mapped,
      currentPeriodEnd: null,
    });
  }

  return Response.json({ received: true });
}
