// app/(app)/dashboard/integrations/page.tsx
import { cookies } from "next/headers";

type Integration = { key: string; name: string; category: string };

async function getIntegrations(): Promise<Integration[]> {
  const base = process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000";
  const cookie = cookies().toString();

  const res = await fetch(`${base}/api/integrations`, {
    headers: { cookie },
    cache: "no-store",
  });

  if (!res.ok) return [];
  const json = await res.json();
  return json.integrations ?? [];
}

export default async function IntegrationsPage() {
  const integrations = await getIntegrations();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Integrations</h1>
        <p className="mt-1 text-sm text-white/60">Available providers and AI models.</p>
      </div>

      <div className="grid gap-3 md:grid-cols-2">
        {integrations.map((i) => (
          <div
            key={i.key}
            className="rounded-2xl border border-white/10 bg-white/[0.03] p-4 shadow-[0_0_0_1px_rgba(255,255,255,0.04)_inset]"
          >
            <div className="text-sm font-medium text-white/85">{i.name}</div>
            <div className="mt-1 text-xs text-white/55">{i.category}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
