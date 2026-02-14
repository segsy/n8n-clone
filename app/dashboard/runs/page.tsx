// app/(app)/dashboard/runs/page.tsx
import { cookies } from "next/headers";

type Run = {
  id: string;
  workflowId: string;
  status: string | null;
  startedAt?: string | null;
  completedAt?: string | null;
};

async function getRuns(): Promise<Run[]> {
  const base = process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000";
  const cookie = cookies().toString();

  const res = await fetch(`${base}/api/runs?limit=50`, {
    headers: { cookie },
    cache: "no-store",
  });

  if (!res.ok) return [];
  const json = await res.json();
  return json.runs ?? [];
}

export default async function RunsPage() {
  const runs = await getRuns();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Runs</h1>
        <p className="mt-1 text-sm text-white/60">
          View execution history across all workflows.
        </p>
      </div>

      <div className="rounded-2xl border border-white/10 bg-white/[0.03] shadow-[0_0_0_1px_rgba(255,255,255,0.04)_inset]">
        <div className="border-b border-white/10 px-5 py-4 text-sm font-medium text-white/85">
          Latest runs
        </div>

        <div className="divide-y divide-white/5">
          {runs.length ? (
            runs.map((r) => (
              <div key={r.id} className="flex items-center justify-between px-5 py-4">
                <div className="min-w-0">
                  <div className="truncate text-sm font-medium text-white/85">{r.id}</div>
                  <div className="mt-1 text-xs text-white/50">
                    workflow: <span className="text-white/70">{r.workflowId}</span>
                  </div>
                </div>
                <span className="rounded-full border border-white/10 bg-white/10 px-3 py-1 text-xs text-white/70">
                  {(r.status ?? "queued").toLowerCase()}
                </span>
              </div>
            ))
          ) : (
            <div className="px-5 py-6 text-sm text-white/60">No runs found.</div>
          )}
        </div>
      </div>
    </div>
  );
}
