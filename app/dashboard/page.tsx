// app/(app)/dashboard/page.tsx
import { requireWorkspace } from "@/src/auth/workspace";

export default async function DashboardHomePage() {
  const { workspace } = await requireWorkspace();

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Overview</h1>
        <p className="mt-1 text-sm text-white/60">
          Welcome to <span className="text-white/85">{workspace.name}</span>.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-6 shadow-[0_0_0_1px_rgba(255,255,255,0.04)_inset]">
          <div className="text-sm text-white/60">Active workflows</div>
          <div className="mt-2 text-3xl font-semibold">3</div>
        </div>

        <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-6 shadow-[0_0_0_1px_rgba(255,255,255,0.04)_inset]">
          <div className="text-sm text-white/60">Executions (30d)</div>
          <div className="mt-2 text-3xl font-semibold">1,248</div>
        </div>

        <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-6 shadow-[0_0_0_1px_rgba(255,255,255,0.04)_inset]">
          <div className="text-sm text-white/60">Success rate</div>
          <div className="mt-2 text-3xl font-semibold">98.7%</div>
        </div>
      </div>
    </div>
  );
}
