-- 0001_init.sql
-- Enable uuid generation
CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- -------------------------
-- USERS
-- -------------------------
CREATE TABLE IF NOT EXISTS "users" (
  "id" uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  "email" text NOT NULL UNIQUE,
  "name" text,
  "avatar_url" text,
  "created_at" timestamp DEFAULT now()
);

-- -------------------------
-- WORKSPACES
-- -------------------------
CREATE TABLE IF NOT EXISTS "workspaces" (
  "id" uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  "name" text NOT NULL,
  "slug" text UNIQUE,
  "owner_id" uuid REFERENCES "users"("id") ON DELETE SET NULL,
  "plan" text DEFAULT 'free',
  "created_at" timestamp DEFAULT now()
);

-- -------------------------
-- WORKSPACE MEMBERS
-- -------------------------
CREATE TABLE IF NOT EXISTS "workspace_members" (
  "id" uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  "workspace_id" uuid REFERENCES "workspaces"("id") ON DELETE CASCADE,
  "user_id" uuid REFERENCES "users"("id") ON DELETE CASCADE,
  "role" text DEFAULT 'member',
  "created_at" timestamp DEFAULT now()
);

CREATE INDEX IF NOT EXISTS "workspace_members_workspace_user_idx"
  ON "workspace_members" ("workspace_id", "user_id");

-- -------------------------
-- WORKFLOWS
-- -------------------------
CREATE TABLE IF NOT EXISTS "workflows" (
  "id" uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  "workspace_id" uuid REFERENCES "workspaces"("id") ON DELETE CASCADE,
  "name" text NOT NULL,
  "description" text,
  "status" text DEFAULT 'draft',
  "created_at" timestamp DEFAULT now()
);

-- -------------------------
-- WORKFLOW VERSIONS
-- -------------------------
CREATE TABLE IF NOT EXISTS "workflow_versions" (
  "id" uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  "workflow_id" uuid REFERENCES "workflows"("id") ON DELETE CASCADE,
  "version" integer NOT NULL,
  "graph" jsonb NOT NULL,
  "created_at" timestamp DEFAULT now()
);

CREATE INDEX IF NOT EXISTS "workflow_versions_workflow_version_idx"
  ON "workflow_versions" ("workflow_id", "version");

-- -------------------------
-- WORKFLOW NODES (optional)
-- -------------------------
CREATE TABLE IF NOT EXISTS "workflow_nodes" (
  "id" uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  "workflow_version_id" uuid NOT NULL REFERENCES "workflow_versions"("id") ON DELETE CASCADE,
  "type" text NOT NULL,
  "config" jsonb NOT NULL DEFAULT '{}'::jsonb,
  "position" jsonb NOT NULL DEFAULT '{}'::jsonb,
  "created_at" timestamp DEFAULT now()
);

CREATE INDEX IF NOT EXISTS "workflow_nodes_version_idx"
  ON "workflow_nodes" ("workflow_version_id");

-- -------------------------
-- WORKFLOW RUNS
-- -------------------------
CREATE TABLE IF NOT EXISTS "workflow_runs" (
  "id" uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  "workflow_id" uuid NOT NULL REFERENCES "workflows"("id") ON DELETE CASCADE,
  "workflow_version_id" uuid NOT NULL REFERENCES "workflow_versions"("id") ON DELETE CASCADE,
  "status" text,
  "started_at" timestamp,
  "completed_at" timestamp
);

CREATE INDEX IF NOT EXISTS "workflow_runs_workflow_idx"
  ON "workflow_runs" ("workflow_id");

-- -------------------------
-- RUN LOGS
-- -------------------------
CREATE TABLE IF NOT EXISTS "workflow_run_logs" (
  "id" uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  "workflow_run_id" uuid NOT NULL REFERENCES "workflow_runs"("id") ON DELETE CASCADE,
  "level" text NOT NULL DEFAULT 'info',
  "message" text NOT NULL,
  "metadata" jsonb NOT NULL DEFAULT '{}'::jsonb,
  "created_at" timestamp DEFAULT now()
);

CREATE INDEX IF NOT EXISTS "workflow_run_logs_run_idx"
  ON "workflow_run_logs" ("workflow_run_id");
CREATE INDEX IF NOT EXISTS "workflow_run_logs_created_idx"
  ON "workflow_run_logs" ("created_at");

-- -------------------------
-- INTEGRATIONS
-- -------------------------
CREATE TABLE IF NOT EXISTS "integrations" (
  "id" uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  "workspace_id" uuid NOT NULL REFERENCES "workspaces"("id") ON DELETE CASCADE,
  "provider" text NOT NULL,
  "status" text NOT NULL DEFAULT 'connected',
  "external_id" text,
  "metadata" jsonb NOT NULL DEFAULT '{}'::jsonb,
  "created_at" timestamp DEFAULT now()
);

CREATE INDEX IF NOT EXISTS "integrations_workspace_idx"
  ON "integrations" ("workspace_id");
CREATE INDEX IF NOT EXISTS "integrations_provider_idx"
  ON "integrations" ("provider");

-- -------------------------
-- SECRETS
-- -------------------------
CREATE TABLE IF NOT EXISTS "secrets" (
  "id" uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  "integration_id" uuid NOT NULL REFERENCES "integrations"("id") ON DELETE CASCADE,
  "key" text NOT NULL,
  "encrypted_value" text NOT NULL,
  "created_at" timestamp DEFAULT now()
);

CREATE INDEX IF NOT EXISTS "secrets_integration_idx"
  ON "secrets" ("integration_id");
CREATE UNIQUE INDEX IF NOT EXISTS "secrets_integration_key_unique"
  ON "secrets" ("integration_id", "key");

-- -------------------------
-- SUBSCRIPTIONS
-- -------------------------
CREATE TABLE IF NOT EXISTS "subscriptions" (
  "id" uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  "workspace_id" uuid NOT NULL REFERENCES "workspaces"("id") ON DELETE CASCADE,
  "provider" text,
  "plan" text,
  "status" text,
  "current_period_end" timestamp
);

CREATE INDEX IF NOT EXISTS "subscriptions_workspace_idx"
  ON "subscriptions" ("workspace_id");

-- -------------------------
-- PAYMENTS
-- -------------------------
CREATE TABLE IF NOT EXISTS "payments" (
  "id" uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  "workspace_id" uuid NOT NULL REFERENCES "workspaces"("id") ON DELETE CASCADE,
  "provider" text NOT NULL,
  "amount" integer NOT NULL,
  "currency" text NOT NULL DEFAULT 'usd',
  "status" text NOT NULL DEFAULT 'pending',
  "reference" text,
  "metadata" jsonb NOT NULL DEFAULT '{}'::jsonb,
  "created_at" timestamp DEFAULT now()
);

CREATE INDEX IF NOT EXISTS "payments_workspace_idx"
  ON "payments" ("workspace_id");
CREATE INDEX IF NOT EXISTS "payments_reference_idx"
  ON "payments" ("reference");

-- -------------------------
-- USAGE
-- -------------------------
CREATE TABLE IF NOT EXISTS "usage" (
  "id" uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  "workspace_id" uuid NOT NULL REFERENCES "workspaces"("id") ON DELETE CASCADE,
  "workflows_count" integer NOT NULL DEFAULT 0,
  "runs_count" integer NOT NULL DEFAULT 0,
  "ai_credits_used" integer NOT NULL DEFAULT 0,
  "period" text NOT NULL,
  "created_at" timestamp DEFAULT now()
);

CREATE UNIQUE INDEX IF NOT EXISTS "usage_workspace_period_unique"
  ON "usage" ("workspace_id", "period");
CREATE INDEX IF NOT EXISTS "usage_workspace_idx"
  ON "usage" ("workspace_id");

-- =======================================================
-- Better Auth tables (Drizzle adapter)
-- =======================================================
CREATE TABLE IF NOT EXISTS "auth_accounts" (
  "id" uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  "user_id" uuid NOT NULL REFERENCES "users"("id") ON DELETE CASCADE,
  "provider" text NOT NULL,
  "provider_account_id" text NOT NULL,
  "access_token" text,
  "refresh_token" text,
  "expires_at" timestamp,
  "created_at" timestamp DEFAULT now()
);

CREATE INDEX IF NOT EXISTS "auth_accounts_provider_lookup_idx"
  ON "auth_accounts" ("provider", "provider_account_id");
CREATE INDEX IF NOT EXISTS "auth_accounts_user_idx"
  ON "auth_accounts" ("user_id");

CREATE TABLE IF NOT EXISTS "auth_sessions" (
  "id" uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  "user_id" uuid NOT NULL REFERENCES "users"("id") ON DELETE CASCADE,
  "session_token" text NOT NULL UNIQUE,
  "expires_at" timestamp NOT NULL,
  "created_at" timestamp DEFAULT now()
);

CREATE INDEX IF NOT EXISTS "auth_sessions_user_idx"
  ON "auth_sessions" ("user_id");

CREATE TABLE IF NOT EXISTS "auth_verification_tokens" (
  "id" uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  "identifier" text NOT NULL,
  "token" text NOT NULL UNIQUE,
  "expires_at" timestamp NOT NULL,
  "type" text DEFAULT 'email_verification',
  "created_at" timestamp DEFAULT now()
);

CREATE INDEX IF NOT EXISTS "auth_verification_identifier_idx"
  ON "auth_verification_tokens" ("identifier");

CREATE TABLE IF NOT EXISTS "auth_passwords" (
  "user_id" uuid PRIMARY KEY REFERENCES "users"("id") ON DELETE CASCADE,
  "password_hash" text NOT NULL,
  "updated_at" timestamp DEFAULT now()
);

CREATE INDEX IF NOT EXISTS "auth_passwords_user_idx"
  ON "auth_passwords" ("user_id");
