// src/payments/cryptomus.ts
import { http } from "@/src/integrations/http";
import crypto from "crypto";

/**
 * Cryptomus API (minimal)
 * env:
 * - CRYPTOMUS_API_KEY
 * - CRYPTOMUS_MERCHANT_ID
 *
 * NOTE: Cryptomus signs requests using md5/base64 rules depending on endpoint.
 * We'll implement the common signature approach: base64(json) + api_key -> md5
 * Adjust if your Cryptomus docs differ.
 */

function cryptomusSignature(body: any) {
  const apiKey = process.env.CRYPTOMUS_API_KEY;
  if (!apiKey) throw new Error("Missing CRYPTOMUS_API_KEY");
  const json = JSON.stringify(body);
  const base64 = Buffer.from(json).toString("base64");
  return crypto.createHash("md5").update(base64 + apiKey).digest("hex");
}

function cryptomusHeaders(body: any) {
  const merchantId = process.env.CRYPTOMUS_MERCHANT_ID;
  if (!merchantId) throw new Error("Missing CRYPTOMUS_MERCHANT_ID");
  return {
    merchant: merchantId,
    sign: cryptomusSignature(body),
    "Content-Type": "application/json",
  } as Record<string, string>;
}

export async function cryptomusCreateInvoice(args: {
  amount: string; // "19.99"
  currency: string; // "USD"
  orderId: string; // unique
  callbackUrl: string; // webhook url
  successUrl: string;
  failUrl: string;
  metadata?: Record<string, any>;
}) {
  const body = {
    amount: args.amount,
    currency: args.currency,
    order_id: args.orderId,
    url_callback: args.callbackUrl,
    url_return: args.successUrl,
    url_success: args.successUrl,
    url_fail: args.failUrl,
    metadata: args.metadata ?? {},
  };

  const res = await http<any>({
    url: "https://api.cryptomus.com/v1/payment",
    method: "POST",
    headers: cryptomusHeaders(body),
    body,
    timeoutMs: 30_000,
  });

  return res.data; // contains payment_url etc.
}

export async function cryptomusGetInvoice(args: { orderId: string }) {
  const body = { order_id: args.orderId };

  const res = await http<any>({
    url: "https://api.cryptomus.com/v1/payment/info",
    method: "POST",
    headers: cryptomusHeaders(body),
    body,
  });

  return res.data;
}
