// components/sections/CrmSuperchargeSection.tsx
import React from "react";

type Feature = {
  title: string;
  description: string;
};

type Template = {
  title: string;
  author: string;
  badges: string[];
};

const features: Feature[] = [
  {
    title: "Improved data accuracy",
    description:
      "Minimize human errors by automating data entry and updates, ensuring your CRM data is always accurate and up-to-date.",
  },
  {
    title: "Seamless integrations",
    description:
      "Connect your CRM with other tools and apps to enable smooth data flow and remove manual transfers.",
  },
  {
    title: "Personalized interactions",
    description:
      "Automate personalized follow-ups based on customer interactions to improve satisfaction and engagement.",
  },
  {
    title: "Scalability",
    description:
      "Scale your CRM processes as your business grows—without adding manual work or extra headcount.",
  },
];

const tabs = [
  "Custom data integration",
  "Automated data enrichment",
  "Advanced lead scoring and routing",
  "Custom notifications and alerts",
  "Automated personalization with AI",
];

const templates: Template[] = [
  {
    title: "Gmail AI Auto-Responder: Create Draft Replies to incoming emails",
    author: "Nicolas Chourrout",
    badges: ["AI", "Gmail", "+4"],
  },
  {
    title: "Actioning your meeting next steps using transcripts and AI",
    author: "Jimleuk",
    badges: ["AI", "Docs", "+11"],
  },
  {
    title:
      "Gmail campaign sender: Bulk-send emails and follow up automatically if no reply",
    author: "David Roberts",
    badges: ["Email", "Automation", "+7"],
  },
  {
    title: "Update HubSpot when a new invoice is registered in Stripe",
    author: "Jonathan",
    badges: ["Stripe", "HubSpot", "+2"],
  },
  {
    title: "Create HubSpot contacts from LinkedIn post interactions",
    author: "Pauline",
    badges: ["LinkedIn", "HubSpot", "+6"],
  },
  {
    title: "Capture leads in HubSpot from Typeform",
    author: "Lorena",
    badges: ["Typeform", "HubSpot", "+3"],
  },
];

function cn(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(" ");
}

function GradientSection({ children }: { children: React.ReactNode }) {
  return (
    <section className="relative overflow-hidden bg-[#090615]">
      {/* soft background blobs */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -left-40 -top-40 h-[520px] w-[520px] rounded-full bg-purple-700/20 blur-[120px]" />
        <div className="absolute right-[-180px] top-[-120px] h-[520px] w-[520px] rounded-full bg-orange-500/15 blur-[130px]" />
        <div className="absolute bottom-[-240px] left-1/3 h-[640px] w-[640px] rounded-full bg-fuchsia-600/10 blur-[140px]" />
      </div>
      <div className="relative mx-auto w-full max-w-6xl px-4 py-20 md:px-6">
        {children}
      </div>
    </section>
  );
}

function Pill({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-white/80">
      {children}
    </span>
  );
}

function PrimaryButton({
  children,
  variant = "primary",
}: {
  children: React.ReactNode;
  variant?: "primary" | "secondary";
}) {
  return (
    <button
      className={cn(
        "inline-flex items-center justify-center rounded-xl px-5 py-3 text-sm font-semibold transition",
        "focus:outline-none focus:ring-2 focus:ring-orange-400/60 focus:ring-offset-0",
        variant === "primary"
          ? "bg-gradient-to-r from-orange-500 to-red-500 text-white hover:opacity-90"
          : "border border-white/15 bg-white/5 text-white hover:bg-white/10"
      )}
    >
      {children}
    </button>
  );
}

function GlassCard({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "rounded-3xl border border-white/10 bg-white/[0.04] p-6 shadow-[0_20px_80px_rgba(0,0,0,0.35)]",
        className
      )}
    >
      {children}
    </div>
  );
}

function FeatureCard({ f }: { f: Feature }) {
  return (
    <GlassCard className="p-7">
      {/* faux illustration area */}
      <div className="mb-6 h-40 w-full rounded-2xl border border-white/10 bg-gradient-to-br from-white/10 to-white/0" />
      <h3 className="text-lg font-semibold text-white">{f.title}</h3>
      <p className="mt-2 text-sm leading-6 text-white/70">{f.description}</p>
    </GlassCard>
  );
}

function TabRow() {
  return (
    <div className="mt-14">
      <p className="text-center text-sm font-semibold text-orange-400">
        Common use cases
      </p>

      <h2 className="mt-4 text-center text-4xl font-semibold tracking-tight text-white md:text-5xl">
        Most popular{" "}
        <span className="text-white/70">CRM automation use cases</span>
      </h2>

      <div className="mt-10 grid grid-cols-1 gap-3 md:grid-cols-5">
        {tabs.map((t, idx) => (
          <button
            key={t}
            className={cn(
              "rounded-full px-4 py-2 text-sm transition",
              idx === 0
                ? "bg-white/10 text-white"
                : "text-white/50 hover:bg-white/5 hover:text-white/80"
            )}
          >
            {t}
          </button>
        ))}
      </div>
    </div>
  );
}

function WorkflowPanel() {
  return (
    <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2 md:items-center">
      <div>
        <div className="flex items-start gap-3">
          <span className="mt-1 inline-flex h-6 w-6 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white/80">
            ✓
          </span>
          <p className="text-sm leading-7 text-white/75">
            Regular CRMs may have limited integrations or incur extra costs. Connect to
            any API or database, including legacy or niche systems.
          </p>
        </div>

        <div className="mt-6">
          <button className="rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 px-5 py-3 text-sm font-semibold text-white hover:opacity-90">
            See the workflow
          </button>
        </div>
      </div>

      <div className="rounded-3xl border border-white/10 bg-white/[0.04] p-4">
        <div className="aspect-[16/9] w-full rounded-2xl bg-white">
          {/* Replace with your image/iframe later */}
          <div className="flex h-full items-center justify-center text-sm text-black/50">
            Workflow preview (image / embed)
          </div>
        </div>
      </div>
    </div>
  );
}

function TemplateCard({ t }: { t: Template }) {
  return (
    <div className="rounded-3xl border border-white/10 bg-white/[0.04] p-6 transition hover:bg-white/[0.06]">
      <div className="flex flex-wrap gap-2">
        {t.badges.map((b) => (
          <Pill key={b}>{b}</Pill>
        ))}
      </div>

      <h4 className="mt-5 text-lg font-semibold text-white">{t.title}</h4>

      <div className="mt-6 flex items-center gap-3">
        <div className="h-10 w-10 rounded-full border border-white/10 bg-white/10" />
        <p className="text-sm text-white/70">{t.author}</p>
      </div>
    </div>
  );
}

export default function CrmSuperchargeSection() {
  return (
    <GradientSection>
      {/* HERO */}
      <div className="grid grid-cols-1 gap-10 md:grid-cols-2 md:items-center">
        <div>
          <p className="text-sm font-semibold text-orange-400">
            Integrate everything, simplify anything
          </p>

          <h1 className="mt-4 text-5xl font-semibold leading-[1.05] tracking-tight text-white md:text-6xl">
            Supercharge <span className="text-white/70">your CRM</span>
            <br />
            <span className="text-white/70">workflow automation</span>
          </h1>

          <p className="mt-5 max-w-xl text-sm leading-7 text-white/70">
            Unlock the full potential of your CRM with seamless automation—custom API
            integrations and data transformation to break free from app limitations.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <PrimaryButton>Get Started</PrimaryButton>
            <PrimaryButton variant="secondary">Contact Sales</PrimaryButton>
          </div>
        </div>

        {/* right side intentionally empty (your page shows space/gradient) */}
        <div className="hidden md:block" />
      </div>

      {/* “Peace of mind” title area */}
      <div className="mt-20 text-center">
        <p className="text-sm font-semibold text-orange-400">Peace of mind</p>
        <h2 className="mt-4 text-4xl font-semibold tracking-tight text-white md:text-5xl">
          Security is top of <span className="text-white/70">your mind.</span>{" "}
          Ours too.
        </h2>
      </div>

      {/* FEATURE CARDS (2x2) */}
      <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
        {features.map((f) => (
          <FeatureCard key={f.title} f={f} />
        ))}
      </div>

      {/* TABS + WORKFLOW */}
      <TabRow />
      <WorkflowPanel />

      {/* MORE EXAMPLES + TEMPLATE GRID */}
      <div className="mt-20 text-center">
        <h3 className="text-4xl font-semibold tracking-tight text-white md:text-5xl">
          More CRM & marketing automation
          <br />
          <span className="text-white/70">workflow examples</span>
        </h3>

        <div className="mt-7">
          <button className="rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 px-6 py-3 text-sm font-semibold text-white hover:opacity-90">
            Browse All Templates
          </button>
        </div>
      </div>

      <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
        {templates.map((t) => (
          <TemplateCard key={t.title} t={t} />
        ))}
      </div>
    </GradientSection>
  );
}
