/* =====================
   PRICING PAGE (n8n-STYLE)
   ===================== */

// app/(marketing)/pricing/page.tsx

export default function PricingPage() {
  return (
    <main className="relative mx-auto max-w-6xl px-6 pb-40 pt-32">
      {/* Header */}
      <section className="text-center">
        <h1 className="text-5xl font-semibold">Pricing</h1>
        <p className="mt-4 text-white/65 max-w-3xl mx-auto">
          All plans include unlimited users & workflows and every integration.
          Pricing is based on monthly workflow executions, regardless of complexity.
        </p>

        <div className="mt-8 flex items-center justify-center gap-4">
          <span className="text-sm">Monthly</span>
          <div className="h-6 w-11 rounded-full bg-white/20 relative">
            <span className="absolute left-1 top-1 h-4 w-4 rounded-full bg-indigo-500" />
          </div>
          <span className="text-sm text-indigo-400">Annually (Save 17%)</span>
        </div>
      </section>

      {/* Pricing Cards */}
      <section className="mt-20 grid gap-8 md:grid-cols-3">
        <PricingCard
          title="Starter"
          price="$20"
          executions="2.5k"
          cta="Start free trial"
          features={[
            "1 shared project",
            "5 concurrent executions",
            "Unlimited users",
            "50 AI Workflow Builder credits",
            "Forum support",
          ]}
        />

        <PricingCard
          highlight
          title="Pro"
          price="$50"
          executions="10k"
          cta="Start free trial"
          features={[
            "3 shared projects",
            "20 concurrent executions",
            "7 days of insights",
            "150 AI Workflow Builder credits",
            "Admin roles",
            "Global variables",
            "Workflow history",
            "Execution search",
          ]}
        />

        <PricingCard
          title="Business"
          price="$800"
          executions="40k"
          cta="Start free trial"
          features={[
            "6 shared projects",
            "SSO, SAML & LDAP",
            "30 days of insights",
            "Different environments",
            "Scaling options",
            "Version control using Git",
            "Forum support",
          ]}
        />
      </section>

      {/* Enterprise */}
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

      {/* Pay per execution CTA */}
      <section className="mt-24 rounded-3xl bg-gradient-to-br from-orange-600/30 to-red-600/30 border border-white/10 p-10">
        <h3 className="text-3xl font-semibold">Pay for full executions, not for each step</h3>
        <p className="mt-3 text-white/70 max-w-3xl">
          Unlike other tools that charge per step or per user, Flowwhip lets you build freely and only pay when a workflow runs from start to finish.
        </p>
        <button className="mt-6 rounded-full bg-orange-500 px-10 py-4 font-semibold">
          Read more →
        </button>
      </section>
    </main>
  );
}

function PricingCard({
  title,
  price,
  executions,
  cta,
  features,
  highlight,
}: {
  title: string;
  price: string;
  executions: string;
  cta: string;
  features: string[];
  highlight?: boolean;
}) {
  return (
    <div
      className={`rounded-3xl p-8 border ${
        highlight
          ? "bg-indigo-500/10 border-indigo-500"
          : "bg-white/[0.04] border-white/10"
      }`}
    >
      <h3 className="text-2xl font-semibold">{title}</h3>
      <div className="mt-4 text-4xl font-bold">
        {price}
        <span className="text-sm font-normal text-white/60">/mo, billed annually</span>
      </div>

      <div className="mt-4 rounded-xl bg-white/[0.06] border border-white/10 px-4 py-3 text-sm">
        {executions} workflow executions with unlimited steps
      </div>

      <button
        className={`mt-6 w-full rounded-full px-6 py-4 font-semibold ${
          highlight
            ? "bg-indigo-500"
            : "bg-gradient-to-r from-blue-500 to-purple-600"
        }`}
      >
        {cta}
      </button>

      <ul className="mt-6 space-y-2 text-sm text-white/70">
        {features.map((f) => (
          <li key={f}>✓ {f}</li>
        ))}
      </ul>
    </div>
  );
}

