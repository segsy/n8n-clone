
import Link from "next/link";
import { Button } from "@/components/ui/button";

export function EnterpriseCTA() {
  return (

    <section className="mx-auto max-w-5xl px-6 pb-32 text-center">
      <h2 className="text-3xl font-semibold">Enterprise</h2>
        <section className="mt-24 rounded-3xl bg-white/[0.04] border border-white/10 p-10">
        <h2 className="text-3xl font-semibold">Enterprise</h2>
        <p className="mt-2 text-white/60">
          For organisations with strict compliance and governance needs.
        </p>
        
        <div className="mt-6 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          <div className="rounded-xl bg-white/[0.06] border border-white/10 px-6 py-4">
            Custom number of workflow executions
          </div>
          <button className="rounded-full bg-gradient-to-r from-blue-500 to-purple-600 px-10 py-4 font-semibold">
            Contact sales
          </button>
        </div>

        <ul className="mt-8 grid gap-3 text-sm text-white/70">
          <li>✓ Unlimited shared projects</li>
          <li>✓ 200+ concurrent executions</li>
          <li>✓ 365 days of insights</li>
          <li>✓ External secret store integration</li>
          <li>✓ Log streaming</li>
          <li>✓ Dedicated support with SLA</li>
          <li>✓ Invoice billing</li>
        </ul>
      </section>
      <section id="enterprise" className="mx-auto max-w-5xl px-6 pb-32 text-center">
        <h2 className="text-3xl md:text-4xl font-bold">Enterprise‑ready automation</h2>
        <p className="mt-4 text-white/70">
          Self‑host or use our secure cloud. Deploy AI workflows the same way you deploy code.
        </p>
        <div className="mt-8 flex justify-center gap-4">
          <Button size="lg" className="rounded-full">Explore enterprise</Button>
          <Button size="lg" variant="outline" className="rounded-full">Talk to sales</Button>
        </div>
      </section>
      <section className="mt-24 rounded-3xl bg-gradient-to-br from-orange-600/30 to-red-600/30 border border-white/10 p-10">
        <h3 className="text-3xl font-semibold">Pay for full executions, not for each step</h3>
        <p className="mt-3 text-white/70 max-w-3xl">
          Unlike other tools that charge per step or per user, Flowwhip lets you build freely and only pay when a workflow runs from start to finish.
        </p>
        <button className="mt-6 rounded-full bg-orange-500 px-10 py-4 font-semibold">
          Read more →
        </button>
      </section>
    
    </section>
  );
}
