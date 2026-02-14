// src/auth/permissions.ts
export type Role = "owner" | "admin" | "member";
export type Plan = "free" | "pro" | "business" | "enterprise";

export function canManageBilling(role: Role) {
  return role === "owner" || role === "admin";
}
export function canEditWorkflows(role: Role) {
  return role !== "member" ? true : true; // members can edit by default; change if needed
}

export function canUseFeature(plan: Plan, feature:
  | "aiAgents"
  | "advancedIntegrations"
  | "sso"
  | "auditLogs"
  | "customLimits"
) {
  const matrix: Record<Plan, Record<string, boolean>> = {
    free: {
      aiAgents: true,
      advancedIntegrations: false,
      sso: false,
      auditLogs: false,
      customLimits: false,
    },
    pro: {
      aiAgents: true,
      advancedIntegrations: true,
      sso: false,
      auditLogs: false,
      customLimits: false,
    },
    business: {
      aiAgents: true,
      advancedIntegrations: true,
      sso: true,
      auditLogs: true,
      customLimits: false,
    },
    enterprise: {
      aiAgents: true,
      advancedIntegrations: true,
      sso: true,
      auditLogs: true,
      customLimits: true,
    },
  };

  return matrix[plan]?.[feature] ?? false;
}

export type Permission =
  | "workflow:read"
  | "workflow:write"
  | "workflow:run"
  | "integration:read"
  | "integration:write"
  | "billing:read"
  | "billing:write"
  | "admin:manage"
  | "audit:read";

const rolePermissions: Record<Role, Set<Permission>> = {
  owner: new Set([
    "workflow:read",
    "workflow:write",
    "workflow:run",
    "integration:read",
    "integration:write",
    "billing:read",
    "billing:write",
    "admin:manage",
    "audit:read",
  ]),
  admin: new Set([
    "workflow:read",
    "workflow:write",
    "workflow:run",
    "integration:read",
    "integration:write",
    "billing:read",
    "billing:write",
    "audit:read",
  ]),
  member: new Set(["workflow:read", "workflow:write", "workflow:run", "integration:read"]),
};

export type FeatureKey =
  | "workflows"
  | "workflowRuns"
  | "aiAgents"
  | "teamMembers"
  | "sso"
  | "auditLogs"
  | "customDomains"
  | "advancedIntegrations";

const planFeatures: Record<Plan, Set<FeatureKey>> = {
  free: new Set(["workflows", "workflowRuns"]),
  pro: new Set(["workflows", "workflowRuns", "aiAgents", "advancedIntegrations"]),
  business: new Set([
    "workflows",
    "workflowRuns",
    "aiAgents",
    "teamMembers",
    "advancedIntegrations",
    "auditLogs",
  ]),
  enterprise: new Set([
    "workflows",
    "workflowRuns",
    "aiAgents",
    "teamMembers",
    "advancedIntegrations",
    "auditLogs",
    "sso",
    "customDomains",
  ]),
};

export function hasPermission(role: Role, permission: Permission) {
  return rolePermissions[role]?.has(permission) ?? false;
}

export function canAccessFeature(plan: Plan, feature: FeatureKey) {
  return planFeatures[plan]?.has(feature) ?? false;
}

export function assertPermission(role: Role, permission: Permission) {
  if (!hasPermission(role, permission)) {
    const err = new Error("FORBIDDEN");
    (err as any).code = "FORBIDDEN";
    throw err;
  }
}

export function assertFeature(plan: Plan, feature: FeatureKey) {
  if (!canAccessFeature(plan, feature)) {
    const err = new Error("FEATURE_NOT_AVAILABLE");
    (err as any).code = "FEATURE_NOT_AVAILABLE";
    throw err;
  }
}
