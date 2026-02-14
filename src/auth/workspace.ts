// src/db/queries.ts
import { db } from "../db/index";
import { users, workspaces, workspaceMembers } from "../db/schema";
import { and, eq } from "drizzle-orm";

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
