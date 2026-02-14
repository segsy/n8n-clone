// src/payments/paystack.ts
import { http } from "@/src/integrations/http";

export type PaystackInitArgs = {
  email: string;
  amountKobo: number; // NGN in kobo
  callbackUrl: string;
  metadata?: Record<string, any>;
};

export async function paystackInitializeTransaction(args: PaystackInitArgs) {
  if (!process.env.PAYSTACK_SECRET_KEY) {
    throw new Error("Missing PAYSTACK_SECRET_KEY");
  }

  const res = await http<any>({
    url: "https://api.paystack.co/transaction/initialize",
    method: "POST",
    headers: { Authorization: `Bearer ${process.env.PAYSTACK_SECRET_KEY}` },
    body: {
      email: args.email,
      amount: args.amountKobo,
      callback_url: args.callbackUrl,
      metadata: args.metadata ?? {},
    },
  });

  return res.data; // contains authorization_url, reference
}

export async function paystackVerifyTransaction(reference: string) {
  if (!process.env.PAYSTACK_SECRET_KEY) {
    throw new Error("Missing PAYSTACK_SECRET_KEY");
  }

  const res = await http<any>({
    url: `https://api.paystack.co/transaction/verify/${encodeURIComponent(reference)}`,
    method: "GET",
    headers: { Authorization: `Bearer ${process.env.PAYSTACK_SECRET_KEY}` },
  });

  return res.data;
}
