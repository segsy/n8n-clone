// src/payments/webhooks.ts
// Normalizes incoming webhooks from multiple providers into a single internal shape
// Then you update your `subscriptions` table accordingly.

import { db } from "@/src/db";
import { subscriptions, workspaces } from "@/src/db/schema";
import { eq } from "drizzle-orm";

export type BillingProvider = "stripe" | "paystack" | "paypal" | "cryptomus";
export type Plan = "free" | "pro" | "business" | "enterprise";
export type SubscriptionStatus = "active" | "canceled" | "past_due" | "trialing";

export type NormalizedSubscriptionEvent = {
  provider: BillingProvider;
  workspaceId: string;
  plan: Plan;
  status: SubscriptionStatus;
  currentPeriodEnd?: Date | null;
  externalId?: string | null; // stripe subscription id / paypal sub id etc
};

function parsePlan(raw?: string | null): Plan {
  const p = (raw ?? "").toLowerCase();
  if (p.includes("enterprise")) return "enterprise";
  if (p.includes("business")) return "business";
  if (p.includes("pro")) return "pro";
  return "free";
}


export async function applySubscriptionEvent(evt: NormalizedSubscriptionEvent) {
  // Upsert subscription row for this workspace + provider
  const existing = await db.query.subscriptions.findFirst({
    where: (s, { and, eq }) => and(eq(s.workspaceId, evt.workspaceId), eq(s.provider, evt.provider)),
  });

  if (existing) {
    await db
      .update(subscriptions)
      .set({
        plan: evt.plan,
        status: evt.status,
        currentPeriodEnd: evt.currentPeriodEnd ?? null,
      } as any)
      .where(eq(subscriptions.id, existing.id));
  } else {
    await db.insert(subscriptions).values({
      workspaceId: evt.workspaceId,
      provider: evt.provider,
      plan: evt.plan,
      status: evt.status,
      currentPeriodEnd: evt.currentPeriodEnd ?? null,
    } as any);
  }

  // Also update workspace.plan for quick access (optional but handy)
  await db
    .update(workspaces)
    .set({ plan: evt.plan } as any)
    .where(eq(workspaces.id, evt.workspaceId));
}
export async function upsertSubscription(params: {
  workspaceId: string;
  provider: "stripe" | "paystack" | "paypal" | "cryptomus";
  plan: string;
  status: string;
  currentPeriodEnd?: Date | null;
}) {

  // naive upsert: find existing by workspace+provider
  const existing = await db.query.subscriptions.findFirst({
    where: (t, { and, eq }) =>
      and(eq(t.workspaceId, params.workspaceId as any), eq(t.provider, params.provider)),
  });

  if (existing) {
    const [updated] = await db
      .update(subscriptions)
      .set({
        plan: params.plan,
        status: params.status,
        currentPeriodEnd: params.currentPeriodEnd ?? null,
      })
      .where(eq(subscriptions.id, existing.id))
      .returning();
    return updated!;
  }
   const [created] = await db
    .insert(subscriptions)
    .values({
      workspaceId: params.workspaceId as any,
      provider: params.provider,
      plan: params.plan,
      status: params.status,
      currentPeriodEnd: params.currentPeriodEnd ?? null,
    })
    .returning();

  return created!;
}
// ----------------------
// Provider mappers
// ----------------------

export function normalizeStripeSubscription(args: {
  workspaceId: string;
  stripeSub: any;
}): NormalizedSubscriptionEvent {
  const status = String(args.stripeSub?.status ?? "active");

  return {
    provider: "stripe",
    workspaceId: args.workspaceId,
    plan: parsePlan(args.stripeSub?.metadata?.plan ?? args.stripeSub?.items?.data?.[0]?.price?.nickname),
    status:
      status === "active"
        ? "active"
        : status === "trialing"
        ? "trialing"
        : status === "past_due"
        ? "past_due"
        : "canceled",
    currentPeriodEnd: args.stripeSub?.current_period_end
      ? new Date(args.stripeSub.current_period_end * 1000)
      : null,
    externalId: args.stripeSub?.id ?? null,
  };
}

export function normalizePaystack(args: {
  workspaceId: string;
  payload: any;
}): NormalizedSubscriptionEvent {
  // Paystack events vary by product. You may map "charge.success" or "subscription.create"
  const data = args.payload?.data ?? {};
  const status = String(data?.status ?? "success");

  return {
    provider: "paystack",
    workspaceId: args.workspaceId,
    plan: parsePlan(data?.metadata?.plan ?? data?.plan?.name),
    status: status === "success" ? "active" : "canceled",
    currentPeriodEnd: data?.paid_at ? new Date(data.paid_at) : null,
    externalId: data?.subscription_code ?? data?.reference ?? null,
  };
}

export function normalizePaypal(args: {
  workspaceId: string;
  payload: any;
}): NormalizedSubscriptionEvent {
  // PayPal webhooks: BILLING.SUBSCRIPTION.ACTIVATED, CANCELLED, etc.
  const eventType = String(args.payload?.event_type ?? "");
  const resource = args.payload?.resource ?? {};

  const status =
    eventType.includes("ACTIVATED") ? "active" : eventType.includes("CANCELLED") ? "canceled" : "active";

  return {
    provider: "paypal",
    workspaceId: args.workspaceId,
    plan: parsePlan(resource?.custom_id ?? resource?.plan_id),
    status,
    currentPeriodEnd: resource?.billing_info?.next_billing_time
      ? new Date(resource.billing_info.next_billing_time)
      : null,
    externalId: resource?.id ?? null,
  };
}

export function normalizeCryptomus(args: {
  workspaceId: string;
  payload: any;
}): NormalizedSubscriptionEvent {
  // Cryptomus callback payload usually includes: status, order_id, amount, currency, etc.
  const status = String(args.payload?.status ?? "");
  const meta = args.payload?.additional_data ?? args.payload?.metadata ?? {};

  return {
    provider: "cryptomus",
    workspaceId: args.workspaceId,
    plan: parsePlan(meta?.plan ?? args.payload?.order_id),
    status: status === "paid" ? "active" : status === "cancel" ? "canceled" : "past_due",
    currentPeriodEnd: null, // crypto invoices are often one-off; if you implement recurring, set this
    externalId: args.payload?.uuid ?? args.payload?.order_id ?? null,
  };
}
