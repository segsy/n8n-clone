// src/workflows/limits.ts
// Plan limits + enforcement helpers (server-side)

export type Plan = "free" | "pro" | "business" | "enterprise";

export type LimitKey =
  | "maxWorkflows"
  | "maxRunsPerMonth"
  | "maxNodesPerWorkflow"
  | "maxConcurrentRuns"
  | "maxIntegrationsConnected"
  | "maxSeats";

export type Limits = Record<LimitKey, number>;

export const PLAN_LIMITS: Record<Plan, Limits> = {
  free: {
    maxWorkflows: 3,
    maxRunsPerMonth: 200,
    maxNodesPerWorkflow: 25,
    maxConcurrentRuns: 2,
    maxIntegrationsConnected: 3,
    maxSeats: 1,
  },
  pro: {
    maxWorkflows: 25,
    maxRunsPerMonth: 5_000,
    maxNodesPerWorkflow: 150,
    maxConcurrentRuns: 20,
    maxIntegrationsConnected: 30,
    maxSeats: 5,
  },
  business: {
    maxWorkflows: 150,
    maxRunsPerMonth: 50_000,
    maxNodesPerWorkflow: 400,
    maxConcurrentRuns: 100,
    maxIntegrationsConnected: 200,
    maxSeats: 25,
  },
  enterprise: {
    maxWorkflows: 10_000,
    maxRunsPerMonth: 1_000_000,
    maxNodesPerWorkflow: 2_000,
    maxConcurrentRuns: 2_000,
    maxIntegrationsConnected: 5_000,
    maxSeats: 10_000,
  },
};

export class LimitError extends Error {
  code = "LIMIT_EXCEEDED" as const;
  limitKey: LimitKey;
  allowed: number;
  current?: number;

  constructor(args: { limitKey: LimitKey; allowed: number; current?: number; message?: string }) {
    super(args.message ?? `Limit exceeded: ${args.limitKey}`);
    this.limitKey = args.limitKey;
    this.allowed = args.allowed;
    this.current = args.current;
  }
}

export function getLimits(plan: Plan): Limits {
  return PLAN_LIMITS[plan] ?? PLAN_LIMITS.free;
}

export function assertLimit(args: {
  plan: Plan;
  key: LimitKey;
  current: number;
  extra?: number; // additional units being requested
}) {
  const limits = getLimits(args.plan);
  const allowed = limits[args.key];
  const needed = args.current + (args.extra ?? 0);

  if (needed > allowed) {
    throw new LimitError({
      limitKey: args.key,
      allowed,
      current: needed,
      message: `Plan limit exceeded for ${args.key} (allowed ${allowed}, got ${needed})`,
    });
  }
}
