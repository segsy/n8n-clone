// src/db/queries.ts
import { db } from "./index";
import { users, workspaces,workflows, workflowRuns, workspaceMembers } from "./schema";
import { and, eq, desc } from "drizzle-orm";


// Create a run row immediately
export async function createRun(params: {
  workflowId: string;
  workflowVersionId?: string | null;
  status: string;
  startedAt?: Date | null;
}) {
  const [run] = await db
    .insert(workflowRuns)
    .values({
      workflowId: params.workflowId as any,
      workflowVersionId: (params.workflowVersionId ?? null) as any,
      status: params.status,
      startedAt: params.startedAt ?? null,
    })
    .returning();

  return run!;
}

function slugify(name: string) {
  return name
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .slice(0, 48);
}

export async function ensureUser(params: {
  id: string;
  email: string;
  name?: string | null;
  avatarUrl?: string | null;
}) {
  const existing = await db.query.users.findFirst({
    where: eq(users.id, params.id as any),
  });

  if (existing) return existing;

  const [created] = await db
    .insert(users)
    .values({
      id: params.id as any,
      email: params.email,
      name: params.name ?? null,
      avatarUrl: params.avatarUrl ?? null,
    })
    .returning();

  return created!;
}

export async function getWorkspacesForUser(userId: string) {
  // membership list
  const memberships = await db.query.workspaceMembers.findMany({
    where: eq(workspaceMembers.userId, userId as any),
  });

  if (!memberships.length) return [];

  // fetch workspaces
  const ids = memberships.map((m) => m.workspaceId);
  const ws = await db.query.workspaces.findMany({
    where: (w, { inArray }) => inArray(w.id, ids as any),
  });

  // attach roles
  const roleByWs = new Map(memberships.map((m) => [m.workspaceId, m.role]));
  return ws.map((w) => ({
    ...w,
    role: (roleByWs.get(w.id) ?? "member") as "owner" | "admin" | "member",
  }));
}

export async function createDefaultWorkspaceForUser(userId: string, name?: string | null) {
  const base = name?.trim() || "My Workspace";
  const slug = slugify(base);

  const [ws] = await db
    .insert(workspaces)
    .values({
      name: base,
      slug,
      ownerId: userId as any,
      plan: "free",
    })
    .returning();

  await db.insert(workspaceMembers).values({
    workspaceId: ws.id,
    userId: userId as any,
    role: "owner",
  });

  return { ...ws, role: "owner" as const };
}

export async function getWorkspaceRole(userId: string, workspaceId: string) {
  const member = await db.query.workspaceMembers.findFirst({
    where: and(
      eq(workspaceMembers.userId, userId as any),
      eq(workspaceMembers.workspaceId, workspaceId as any)
    ),
  });

  return (member?.role ?? null) as null | "owner" | "admin" | "member";
}

export async function listRuns(params: { workflowId?: string | null; limit?: number }) {
  const limit = params.limit ?? 50;

  if (params.workflowId) {
    return db.query.workflowRuns.findMany({
      where: eq(workflowRuns.workflowId, params.workflowId as any),
      orderBy: (t) => [desc(t.startedAt)],
      limit,
    });
  }

  return db.query.workflowRuns.findMany({
    orderBy: (t) => [desc(t.startedAt)],
    limit,
  });
}

export async function getWorkflow(params: { workflowId: string }) {
  return db.query.workflows.findFirst({
    where: eq(workflows.id, params.workflowId as any),
  });
}

export async function ensureWorkspaceAccess(params: { workspaceId: string }) {
  // if you want more strict checks, join workspaceMembers here.
  const ws = await db.query.workspaces.findFirst({
    where: eq(workspaces.id, params.workspaceId as any),
  });
  return ws ?? null;
}
