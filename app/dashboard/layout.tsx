// app/(app)/dashboard/layout.tsx
import type { ReactNode } from "react";
import DashboardShell from "@/components/dashboard/dashboard-shell";
import { requireWorkspace } from "@/src/auth/workspace";

export default async function DashboardLayout({ children }: { children: ReactNode }) {
  const ctx = await requireWorkspace();
  return <DashboardShell ctx={ctx}>{children}</DashboardShell>;
}
