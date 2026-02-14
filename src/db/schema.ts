// src/db/schema.ts
import {
  pgTable,
  uuid,
  text,
  timestamp,
  integer,
  jsonb,
  index,
  uniqueIndex,
} from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";

/* USERS */
export const users = pgTable("users", {
  id: uuid("id").primaryKey().defaultRandom(),
  email: text("email").notNull().unique(),
  name: text("name"),
  avatarUrl: text("avatar_url"),
  createdAt: timestamp("created_at").defaultNow(),
});

/* WORKSPACES */
export const workspaces = pgTable(
  "workspaces",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    name: text("name").notNull(),
    slug: text("slug").unique(),
    ownerId: uuid("owner_id").references(() => users.id, { onDelete: "set null" }),
    plan: text("plan").default("free"), // free | pro | business | enterprise
    createdAt: timestamp("created_at").defaultNow(),
  },
  (t) => ({
    slugIdx: index("workspaces_slug_idx").on(t.slug),
    ownerIdx: index("workspaces_owner_idx").on(t.ownerId),
  })
);

/* WORKSPACE MEMBERS */
export const workspaceMembers = pgTable(
  "workspace_members",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    workspaceId: uuid("workspace_id")
      .notNull()
      .references(() => workspaces.id, { onDelete: "cascade" }),
    userId: uuid("user_id")
      .notNull()
      .references(() => users.id, { onDelete: "cascade" }),
    role: text("role").default("member"), // owner | admin | member
    createdAt: timestamp("created_at").defaultNow(),
  },
  (t) => ({
    workspaceUserIdx: index("workspace_members_workspace_user_idx").on(
      t.workspaceId,
      t.userId
    ),
  })
);

/* WORKFLOWS */
export const workflows = pgTable(
  "workflows",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    workspaceId: uuid("workspace_id")
      .notNull()
      .references(() => workspaces.id, { onDelete: "cascade" }),
    name: text("name").notNull(),
    description: text("description"),
    status: text("status").default("draft"), // draft | active | paused
    createdAt: timestamp("created_at").defaultNow(),
  },
  (t) => ({
    workspaceIdx: index("workflows_workspace_idx").on(t.workspaceId),
  })
);

/* WORKFLOW VERSIONS */
export const workflowVersions = pgTable(
  "workflow_versions",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    workflowId: uuid("workflow_id")
      .notNull()
      .references(() => workflows.id, { onDelete: "cascade" }),
    version: integer("version").notNull(),
    graph: jsonb("graph").notNull().default(sql`'{}'::jsonb`), // nodes/edges
    createdAt: timestamp("created_at").defaultNow(),
  },
  (t) => ({
    workflowVersionIdx: index("workflow_versions_workflow_version_idx").on(
      t.workflowId,
      t.version
    ),
  })
);

/* WORKFLOW NODES (optional normalization) */
export const workflowNodes = pgTable(
  "workflow_nodes",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    workflowVersionId: uuid("workflow_version_id")
      .notNull()
      .references(() => workflowVersions.id, { onDelete: "cascade" }),

    type: text("type").notNull(), // trigger | ai | action | condition | provider:openai
    config: jsonb("config").notNull().default(sql`'{}'::jsonb`),
    position: jsonb("position").notNull().default(sql`'{}'::jsonb`), // {x,y}

    createdAt: timestamp("created_at").defaultNow(),
  },
  (t) => ({
    versionIdx: index("workflow_nodes_version_idx").on(t.workflowVersionId),
  })
);

/* WORKFLOW RUNS */
export const workflowRuns = pgTable(
  "workflow_runs",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    workflowId: uuid("workflow_id")
      .notNull()
      .references(() => workflows.id, { onDelete: "cascade" }),
    workflowVersionId: uuid("workflow_version_id")
      .notNull()
      .references(() => workflowVersions.id, { onDelete: "cascade" }),

    status: text("status").default("queued"), // queued | running | success | error
    startedAt: timestamp("started_at"),
    completedAt: timestamp("completed_at"),
  },
  (t) => ({
    runsWorkflowIdx: index("workflow_runs_workflow_idx").on(t.workflowId),
    runsVersionIdx: index("workflow_runs_version_idx").on(t.workflowVersionId),
  })
);

/* RUN LOGS */
export const workflowRunLogs = pgTable(
  "workflow_run_logs",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    workflowRunId: uuid("workflow_run_id")
      .notNull()
      .references(() => workflowRuns.id, { onDelete: "cascade" }),

    level: text("level").notNull().default("info"), // info | error | warn | debug
    message: text("message").notNull(),
    metadata: jsonb("metadata").notNull().default(sql`'{}'::jsonb`),
    createdAt: timestamp("created_at").defaultNow(),
  },
  (t) => ({
    runIdx: index("workflow_run_logs_run_idx").on(t.workflowRunId),
    createdIdx: index("workflow_run_logs_created_idx").on(t.createdAt),
  })
);

/* INTEGRATIONS */
export const integrations = pgTable(
  "integrations",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    workspaceId: uuid("workspace_id")
      .notNull()
      .references(() => workspaces.id, { onDelete: "cascade" }),

    provider: text("provider").notNull(), // openai | claude | gemini | google | github | slack | hubspot | jira
    status: text("status").notNull().default("connected"), // connected | disabled | error

    externalId: text("external_id"),
    metadata: jsonb("metadata").notNull().default(sql`'{}'::jsonb`),

    createdAt: timestamp("created_at").defaultNow(),
  },
  (t) => ({
    wsIdx: index("integrations_workspace_idx").on(t.workspaceId),
    providerIdx: index("integrations_provider_idx").on(t.provider),
  })
);

/* SECRETS */
export const secrets = pgTable(
  "secrets",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    integrationId: uuid("integration_id")
      .notNull()
      .references(() => integrations.id, { onDelete: "cascade" }),

    key: text("key").notNull(),
    encryptedValue: text("encrypted_value").notNull(),
    createdAt: timestamp("created_at").defaultNow(),
  },
  (t) => ({
    integrationIdx: index("secrets_integration_idx").on(t.integrationId),
    keyUnique: uniqueIndex("secrets_integration_key_unique").on(
      t.integrationId,
      t.key
    ),
  })
);

/* SUBSCRIPTIONS */
export const subscriptions = pgTable(
  "subscriptions",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    workspaceId: uuid("workspace_id")
      .notNull()
      .references(() => workspaces.id, { onDelete: "cascade" }),

    provider: text("provider"), // stripe | paystack | paypal | cryptomus
    plan: text("plan"), // free | pro | business | enterprise
    status: text("status"), // active | canceled | past_due | trialing
    currentPeriodEnd: timestamp("current_period_end"),
  },
  (t) => ({
    subsWorkspaceIdx: index("subscriptions_workspace_idx").on(t.workspaceId),
  })
);

/* PAYMENTS */
export const payments = pgTable(
  "payments",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    workspaceId: uuid("workspace_id")
      .notNull()
      .references(() => workspaces.id, { onDelete: "cascade" }),

    provider: text("provider").notNull(), // stripe | paystack | paypal | cryptomus
    amount: integer("amount").notNull(), // cents
    currency: text("currency").notNull().default("usd"),
    status: text("status").notNull().default("pending"), // pending | paid | failed | refunded
    reference: text("reference"),
    metadata: jsonb("metadata").notNull().default(sql`'{}'::jsonb`),

    createdAt: timestamp("created_at").defaultNow(),
  },
  (t) => ({
    wsIdx: index("payments_workspace_idx").on(t.workspaceId),
    refIdx: index("payments_reference_idx").on(t.reference),
  })
);

/* USAGE */
export const usage = pgTable(
  "usage",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    workspaceId: uuid("workspace_id")
      .notNull()
      .references(() => workspaces.id, { onDelete: "cascade" }),

    workflowsCount: integer("workflows_count").notNull().default(0),
    runsCount: integer("runs_count").notNull().default(0),
    aiCreditsUsed: integer("ai_credits_used").notNull().default(0),

    period: text("period").notNull(), // YYYY-MM
    createdAt: timestamp("created_at").defaultNow(),
  },
  (t) => ({
    wsPeriodUnique: uniqueIndex("usage_workspace_period_unique").on(
      t.workspaceId,
      t.period
    ),
    wsIdx: index("usage_workspace_idx").on(t.workspaceId),
  })
);

// =======================================================
// Better Auth tables (Drizzle adapter needs these)
// =======================================================

export const authAccounts = pgTable(
  "auth_accounts",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    userId: uuid("user_id")
      .notNull()
      .references(() => users.id, { onDelete: "cascade" }),

    provider: text("provider").notNull(),
    providerAccountId: text("provider_account_id").notNull(),

    accessToken: text("access_token"),
    refreshToken: text("refresh_token"),
    expiresAt: timestamp("expires_at"),

    createdAt: timestamp("created_at").defaultNow(),
  },
  (t) => ({
    providerLookupIdx: index("auth_accounts_provider_lookup_idx").on(
      t.provider,
      t.providerAccountId
    ),
    userIdx: index("auth_accounts_user_idx").on(t.userId),
  })
);

export const authSessions = pgTable(
  "auth_sessions",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    userId: uuid("user_id")
      .notNull()
      .references(() => users.id, { onDelete: "cascade" }),

    sessionToken: text("session_token").notNull().unique(),
    expiresAt: timestamp("expires_at").notNull(),

    createdAt: timestamp("created_at").defaultNow(),
  },
  (t) => ({
    userIdx: index("auth_sessions_user_idx").on(t.userId),
  })
);

export const authVerificationTokens = pgTable(
  "auth_verification_tokens",
  {
    id: uuid("id").primaryKey().defaultRandom(),

    identifier: text("identifier").notNull(), // email
    token: text("token").notNull().unique(),
    expiresAt: timestamp("expires_at").notNull(),

    type: text("type").default("email_verification"),
    createdAt: timestamp("created_at").defaultNow(),
  },
  (t) => ({
    identifierIdx: index("auth_verification_identifier_idx").on(t.identifier),
  })
);

export const authPasswords = pgTable(
  "auth_passwords",
  {
    userId: uuid("user_id")
      .primaryKey()
      .references(() => users.id, { onDelete: "cascade" }),
    passwordHash: text("password_hash").notNull(),
    updatedAt: timestamp("updated_at").defaultNow(),
  },
  (t) => ({
    userIdx: index("auth_passwords_user_idx").on(t.userId),
  })
);
