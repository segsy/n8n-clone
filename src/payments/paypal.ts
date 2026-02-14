// src/payments/paypal.ts
import { http } from "@/src/integrations/http";

type PaypalToken = { access_token: string; token_type: string; expires_in: number };

async function paypalGetAccessToken() {
  const clientId = process.env.PAYPAL_CLIENT_ID;
  const secret = process.env.PAYPAL_CLIENT_SECRET;
  const base = process.env.PAYPAL_API_BASE || "https://api-m.paypal.com"; // use sandbox in dev

  if (!clientId || !secret) throw new Error("Missing PayPal env (PAYPAL_CLIENT_ID/SECRET)");

  const auth = Buffer.from(`${clientId}:${secret}`).toString("base64");

  const res = await fetch(`${base}/v1/oauth2/token`, {
    method: "POST",
    headers: {
      Authorization: `Basic ${auth}`,
      "Content-Type": "application/x-www-form-urlencoded",
    },
    body: new URLSearchParams({ grant_type: "client_credentials" }),
  });

  if (!res.ok) {
    const t = await res.text().catch(() => "");
    throw new Error(`PayPal token error (${res.status}): ${t}`);
  }

  return (await res.json()) as PaypalToken;
}

export async function paypalCreateSubscription(args: {
  planId: string;
  returnUrl: string;
  cancelUrl: string;
  customId?: string; // workspaceId
}) {
  const base = process.env.PAYPAL_API_BASE || "https://api-m.paypal.com";
  const tok = await paypalGetAccessToken();

  const res = await http<any>({
    url: `${base}/v1/billing/subscriptions`,
    method: "POST",
    headers: { Authorization: `Bearer ${tok.access_token}` },
    body: {
      plan_id: args.planId,
      custom_id: args.customId,
      application_context: {
        return_url: args.returnUrl,
        cancel_url: args.cancelUrl,
        user_action: "SUBSCRIBE_NOW",
      },
    },
  });

  return res.data; // contains approval links
}
