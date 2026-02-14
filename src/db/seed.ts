import "dotenv/config";
import { db } from "@/src/db";
import {
  users,
  workspaces,
  workspaceMembers,
  workflows,
  workflowVersions,
  workflowRuns,
  workflowRunLogs,
  integrations,
  secrets,
  subscriptions,
  payments,
  usage,
} from "@/src/db/schema";

function periodNow() {
  const d = new Date();
  const yyyy = d.getFullYear();
  const mm = String(d.getMonth() + 1).padStart(2, "0");
  return `${yyyy}-${mm}`;
}

async function main() {
  // 1) user
  const [u] = await db
    .insert(users)
    .values({
      email: "demo@flowwhip.dev",
      name: "Demo User",
      avatarUrl: "/avatars/nicolas.png",
    })
    .returning();

  // 2) workspace
  const [ws] = await db
    .insert(workspaces)
    .values({
      name: "Demo Workspace",
      slug: "demo",
      ownerId: u.id,
      plan: "pro",
    })
    .returning();

  // 3) member
  await db.insert(workspaceMembers).values({
    workspaceId: ws.id,
    userId: u.id,
    role: "owner",
  });

  // 4) workflow + version
  const [wf] = await db
    .insert(workflows)
    .values({
      workspaceId: ws.id,
      name: "Sales lead enrichment",
      description: "Enrich inbound leads with AI, score, and notify.",
      status: "active",
    })
    .returning();

  const [ver] = await db
    .insert(workflowVersions)
    .values({
      workflowId: wf.id,
      version: 1,
      graph: {
        nodes: [
          { id: "n1", type: "trigger.webhook", data: { label: "Webhook" }, position: { x: 100, y: 140 } },
          { id: "n2", type: "ai.openai", data: { label: "AI Enrich" }, position: { x: 380, y: 140 } },
          { id: "n3", type: "action.http", data: { label: "POST to CRM" }, position: { x: 660, y: 140 } },
        ],
        edges: [
          { id: "e1", source: "n1", target: "n2" },
          { id: "e2", source: "n2", target: "n3" },
        ],
      },
    })
    .returning();

  // 5) integration + secret
  const [intg] = await db
    .insert(integrations)
    .values({
      workspaceId: ws.id,
      provider: "openai",
      status: "connected",
      metadata: { model: "gpt-4.1-mini" },
    })
    .returning();

  await db.insert(secrets).values({
    integrationId: intg.id,
    key: "OPENAI_API_KEY",
    encryptedValue: "ENCRYPTED_DEMO_VALUE",
  });

  // 6) subscription
  await db.insert(subscriptions).values({
    workspaceId: ws.id,
    provider: "stripe",
    plan: "pro",
    status: "active",
    currentPeriodEnd: new Date(Date.now() + 1000 * 60 * 60 * 24 * 30),
  });

  // 7) payment
  await db.insert(payments).values({
    workspaceId: ws.id,
    provider: "stripe",
    amount: 2900,
    currency: "usd",
    status: "paid",
    reference: "pi_demo_123",
    metadata: { note: "Seed payment" },
  });

  // 8) usage
  await db.insert(usage).values({
    workspaceId: ws.id,
    workflowsCount: 1,
    runsCount: 0,
    aiCreditsUsed: 0,
    period: periodNow(),
  });

  // 9) run + logs
  const [run] = await db
    .insert(workflowRuns)
    .values({
      workflowId: wf.id,
      workflowVersionId: ver.id,
      status: "success",
      startedAt: new Date(Date.now() - 1000 * 20),
      completedAt: new Date(),
    })
    .returning();

  await db.insert(workflowRunLogs).values([
    {
      workflowRunId: run.id,
      level: "info",
      message: "Webhook received",
      metadata: { nodeId: "n1" },
    },
    {
      workflowRunId: run.id,
      level: "info",
      message: "AI enrichment completed",
      metadata: { nodeId: "n2" },
    },
    {
      workflowRunId: run.id,
      level: "info",
      message: "Posted to CRM",
      metadata: { nodeId: "n3" },
    },
  ]);

  console.log("✅ Seed complete");
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
