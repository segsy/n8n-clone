// app/(app)/dashboard/workflows/page.tsx
import Link from "next/link";
import { cookies } from "next/headers";

type Workflow = {
  id: string;
  name: string;
  status: string | null;
  createdAt?: string | null;
};

async function getWorkflows(): Promise<Workflow[]> {
  const base = process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000";

  // forward cookies so Better Auth session works server-side
  const cookie = cookies().toString();
  const res = await fetch(`${base}/api/workflows`, {
    headers: { cookie },
    cache: "no-store",
  });

  if (!res.ok) return [];
  const json = await res.json();
  return json.workflows ?? [];
}

export default async function WorkflowsPage() {
  const workflows = await getWorkflows();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Workflows</h1>
        <p className="mt-1 text-sm text-white/60">
          Create, run, and monitor your automation workflows.
        </p>
      </div>

      <div className="grid gap-3">
        {workflows.length ? (
          workflows.map((wf) => (
            <Link
              key={wf.id}
              href={`/dashboard/workflows/${wf.id}`}
              className="group rounded-2xl border border-white/10 bg-white/[0.03] p-4 shadow-[0_0_0_1px_rgba(255,255,255,0.04)_inset] hover:bg-white/[0.06] transition"
            >
              <div className="flex items-center justify-between">
                <div>
                  <div className="font-medium text-white/90">{wf.name}</div>
                  <div className="mt-1 text-xs text-white/55">
                    Status: <span className="text-white/75">{wf.status ?? "draft"}</span>
                  </div>
                </div>
                <span className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-xs text-white/70">
                  Open
                </span>
              </div>
            </Link>
          ))
        ) : (
          <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-6 text-sm text-white/60">
            No workflows yet. Create one from the UI (we’ll wire “New workflow” next).
          </div>
        )}
      </div>
    </div>
  );
}
