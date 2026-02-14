import Image from "next/image";
import Link from "next/link";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { cn } from "@/lib/utils";

import { Check, ChevronDown, Cloud, Server, SlidersHorizontal } from "lucide-react";

type Plan = {
  name: string;
  description: string;
  priceMonthly?: number;
  priceAnnually?: number;
  billedLabel?: string;
  executionsLabel: string;
  executionsSubLabel: string;
  executionsHasDropdown?: boolean;
  cta: { label: string; href: string; variant: "gradient" | "outline" };
  badges?: Array<{ icon: "cloud" | "server" | "both"; label: string }>;
  includesTitle: string;
  features: Array<string>;
};

function formatPrice(n?: number) {
  if (n == null) return "";
  return `$${n.toLocaleString()}`;
}

function Badge({ kind, label }: { kind: "cloud" | "server" | "both"; label: string }) {
  const Icon =
    kind === "cloud" ? Cloud : kind === "server" ? Server : SlidersHorizontal;

  return (
    <div className="flex items-center gap-2 text-[13px] text-white/70">
      <Icon className="h-4 w-4 text-white/60" />
      <span>{label}</span>
    </div>
  );
}

function CTAButton({
  label,
  href,
  variant,
}: {
  label: string;
  href: string;
  variant: "gradient" | "outline";
}) {
  if (variant === "outline") {
    return (
      <Link
        href={href}
        className="inline-flex w-full items-center justify-center rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-sm font-semibold text-white hover:bg-white/10"
      >
        {label}
      </Link>
    );
  }

  return (
    <Link
      href={href}
      className="relative inline-flex w-full items-center justify-center rounded-xl px-4 py-3 text-sm font-semibold text-white shadow-[0_10px_30px_rgba(99,102,241,0.25)]"
    >
      <span className="absolute inset-0 rounded-xl bg-gradient-to-r from-sky-500 to-violet-600" />
      <span className="absolute inset-0 rounded-xl opacity-0 transition-opacity hover:opacity-100 bg-gradient-to-r from-sky-400 to-fuchsia-600" />
      <span className="relative">{label}</span>
    </Link>
  );
}

function PlanCard({
  plan,
  billing,
}: {
  plan: Plan;
  billing: "monthly" | "annually";
}) {
  const price =
    billing === "monthly" ? plan.priceMonthly : plan.priceAnnually;

  const billed =
    plan.billedLabel ??
    (billing === "monthly" ? "/mo" : "/mo, billed annually");

  return (
    <div className="relative h-full rounded-2xl border border-white/10 bg-white/[0.04] p-6 shadow-[0_30px_80px_rgba(0,0,0,0.35)]">
      {/* soft top glow like screenshot */}
      <div className="pointer-events-none absolute inset-x-0 -top-10 h-24 rounded-[28px] bg-gradient-to-b from-white/10 to-transparent blur-2xl" />

      <div className="relative">
        <h3 className="text-lg font-semibold text-white">{plan.name}</h3>
        <p className="mt-2 text-sm leading-relaxed text-white/70">
          {plan.description}
        </p>

        <div className="mt-6 flex items-end gap-2">
          {price == null ? (
            <div className="text-4xl font-semibold tracking-tight text-white">
              Contact us
            </div>
          ) : (
            <>
              <div className="text-4xl font-semibold tracking-tight text-white">
                {formatPrice(price)}
              </div>
              <div className="pb-1 text-sm text-white/60">{billed}</div>
            </>
          )}
        </div>

        {/* executions pill */}
        <div className="mt-5">
          <button
            type="button"
            className="flex w-full items-center justify-between rounded-2xl border border-white/10 bg-white/[0.06] px-4 py-4 text-left"
          >
            <div>
              <div className="text-lg font-semibold text-white">
                {plan.executionsLabel}
              </div>
              <div className="text-sm text-white/60">{plan.executionsSubLabel}</div>
            </div>
            {plan.executionsHasDropdown ? (
              <ChevronDown className="h-5 w-5 text-white/60" />
            ) : null}
          </button>
        </div>

        {/* CTA */}
        <div className="mt-4">
          <CTAButton
            label={plan.cta.label}
            href={plan.cta.href}
            variant={plan.cta.variant}
          />
          {plan.cta.variant === "gradient" ? (
            <div className="mt-1 text-center text-[12px] text-white/50">
              No credit card required
            </div>
          ) : null}
        </div>

        {/* badges row */}
        {plan.badges?.length ? (
          <div className="mt-6 flex flex-col gap-3">
            <div className="h-px w-full bg-white/10" />
            {plan.badges.map((b, i) => (
              <Badge key={i} kind={b.icon} label={b.label} />
            ))}
          </div>
        ) : (
          <div className="mt-6 h-px w-full bg-white/10" />
        )}

        {/* includes + features */}
        <div className="mt-5">
          <div className="text-sm font-semibold text-white/80">
            {plan.includesTitle}
          </div>

          <ul className="mt-4 space-y-3">
            {plan.features.map((f, idx) => (
              <li key={idx} className="flex gap-3 text-sm text-white/70">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-white/60" />
                <span className="[&_a]:underline [&_a]:underline-offset-4 [&_a]:text-white/80">
                  {f}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

export function PricingRow() {
  // Replace with your actual state/store if you already have a billing toggle
  const billing: "monthly" | "annually" = "annually";

  const plans: Plan[] = [
    {
      name: "Starter",
      description: "Great for getting started and seeing the power of n8n.",
      priceMonthly: 24,
      priceAnnually: 20,
      billedLabel: "/mo, billed annually",
      executionsLabel: "2.5k",
      executionsSubLabel: "workflow executions\nwith unlimited steps",
      cta: { label: "Start free trial", href: "/signup", variant: "gradient" },
      badges: [{ icon: "cloud", label: "Hosted by n8n" }],
      includesTitle: "This plan includes:",
      features: [
        `1 <a href="#" aria-label="shared project">shared project</a>`,
        `5 <a href="#" aria-label="concurrent executions">concurrent executions</a>`,
        `Unlimited <a href="#" aria-label="users">users</a>`,
        `50 <a href="#" aria-label="AI Workflow Builder credits">AI Workflow Builder credits</a>`,
        `Forum support`,
      ],
    },
    {
      name: "Pro",
      description: "For solo builders and small teams running workflows in production.",
      priceMonthly: 60,
      priceAnnually: 50,
      billedLabel: "/mo, billed annually",
      executionsLabel: "10k",
      executionsSubLabel: "workflow executions\nwith unlimited steps",
      executionsHasDropdown: true,
      cta: { label: "Start free trial", href: "/signup", variant: "gradient" },
      badges: [{ icon: "cloud", label: "Hosted by n8n" }],
      includesTitle: "Everything in Starter plan, plus:",
      features: [
        `3 <a href="#">shared projects</a>`,
        `20 <a href="#">concurrent executions</a>`,
        `7 days of <a href="#">insights</a>`,
        `150 <a href="#">AI Workflow Builder credits</a>`,
        `Admin <a href="#">roles</a>`,
        `Global <a href="#">variables</a>`,
        `Workflow <a href="#">history</a>`,
        `Execution <a href="#">search</a>`,
      ],
    },
    {
      name: "Business",
      description: "For companies with < 100 employees needing collaboration and scale.",
      priceMonthly: 960,
      priceAnnually: 800,
      billedLabel: "/mo, billed annually",
      executionsLabel: "40k",
      executionsSubLabel: "workflow executions\nwith unlimited steps",
      cta: { label: "Start free trial", href: "/signup", variant: "gradient" },
      badges: [{ icon: "server", label: "Self-hosted" }],
      includesTitle: "Everything in Pro plan, plus:",
      features: [
        `6 <a href="#">shared projects</a>`,
        `SSO, <a href="#">SAML</a> and <a href="#">LDAP</a>`,
        `30 days of <a href="#">insights</a>`,
        `AI Workflow Builder coming soon`,
        `Different <a href="#">environments</a>`,
        `Scaling <a href="#">options</a>`,
        `Version control using <a href="#">Git</a>`,
        `Forum support`,
      ],
    },
    {
      name: "Enterprise",
      description: "For organisations with strict compliance and governance needs.",
      executionsLabel: "Custom number of",
      executionsSubLabel: "workflow executions",
      cta: { label: "Contact sales", href: "/contact", variant: "gradient" },
      badges: [{ icon: "both", label: "Hosted by n8n or Self-hosted" }],
      includesTitle: "Everything in Business plan, plus:",
      features: [
        `<a href="#">Unlimited shared projects</a>`,
        `<a href="#">200+ concurrent executions</a>`,
        `<a href="#">365 days of insights</a>`,
        `1000 AI Workflow Builder credits (coming soon on self-hosted)`,
        `<a href="#">External secret store integration</a>`,
        `<a href="#">Log streaming</a>`,
        `<a href="#">Extended data retention</a>`,
        `<a href="#">Dedicated support with SLA</a>`,
        `<a href="#">Invoice billing</a>`,
      ],
    },
  ];

  return (
    <section className="relative">
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Header + toggle */}
        <div className="mb-8">
          <h2 className="text-4xl font-semibold tracking-tight text-white">
            Pricing
          </h2>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-white/70">
            All plans include unlimited users & workflows and every integration.
            Pricing based on monthly workflow executions, regardless of complexity.
          </p>

          <div className="mt-6 flex items-center gap-3 text-sm text-white/70">
            <span className={billing === "monthly" ? "text-white" : ""}>Monthly</span>

            {/* toggle look-alike */}
            <div className="relative h-6 w-11 rounded-full bg-white/10">
              <div
                className={[
                  "absolute top-0.5 h-5 w-5 rounded-full bg-white/80 transition-transform",
                  billing === "annually" ? "translate-x-5" : "translate-x-1",
                ].join(" ")}
              />
            </div>

            <span className={billing === "annually" ? "text-white" : ""}>
              Annually <span className="text-white/50">(Save 17%)</span>
            </span>
          </div>
        </div>

        {/* Cards */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {plans.map((p) => (
            <PlanCard key={p.name} plan={p} billing={billing} />
          ))}
        </div>
      </div>
    </section>
  );
}

type FeatureCard = {
  title: string;
  description: string;
  imageSrc: string;
};

type UseCaseTab = {
  key: string;
  label: string;
  blurb: string;
  bullets: string[];
  workflowImageSrc: string;
};

type TemplateCard = {
  title: string;
  icons: string[]; // emoji or short labels, you can replace with actual icons later
  author: string;
  authorAvatarSrc: string;
};

type BlogCard = {
  title: string;
  tagLeft: string;
  tagRight?: string;
  excerpt: string;
  imageSrc: string;
};

const featureCards: FeatureCard[] = [
  {
    title: "Improved data accuracy",
    description:
      "Minimize human errors by automating data entry and updates, ensuring your CRM data is always accurate and up-to-date.",
    imageSrc: "/crm/benefits-accuracy.png",
  },
  {
    title: "Seamless integrations",
    description:
      "Connect your CRM with other tools and applications to enable smooth data flow and eliminate manual data transfers.",
    imageSrc: "/crm/benefits-integrations.png",
  },
  {
    title: "Personalized interactions",
    description:
      "Automate personalized responses and follow-ups based on customer interactions to increase satisfaction and engagement.",
    imageSrc: "/crm/benefits-personalized.png",
  },
  {
    title: "Scalability",
    description:
      "Easily scale your CRM processes as your business grows, without needing extra resources or manual intervention.",
    imageSrc: "/crm/benefits-scalability.png",
  },
];

const useCaseTabs: UseCaseTab[] = [
  {
    key: "custom-data-integration",
    label: "Custom data integration",
    blurb:
      "Regular CRMs may have limited integrations or incur extra costs. Connect to any API or database and pull data from niche/legacy systems.",
    bullets: [
      "Bring data from any API or DB (even internal tools)",
      "Sync bi-directionally (CRM ↔ data warehouse)",
      "Build on top of existing CRM workflows",
    ],
    workflowImageSrc: "/crm/workflow-custom-data.png",
  },
  {
    key: "data-enrichment",
    label: "Automated data enrichment",
    blurb:
      "Enrich contacts automatically using third-party data sources and validation to reduce bounce rates and improve targeting.",
    bullets: [
      "Auto-enrich leads with firmographic signals",
      "Validate emails/phones before outreach",
      "Keep records updated continuously",
    ],
    workflowImageSrc: "/crm/workflow-enrichment.png",
  },
  {
    key: "lead-scoring-routing",
    label: "Advanced lead scoring and routing",
    blurb:
      "Score and route leads to the right owner using rules, branching logic, and real-time signals—without changing your CRM provider.",
    bullets: [
      "Score leads from multi-source signals",
      "Route by territory, size, intent, or SLA",
      "Notify teams instantly when priority changes",
    ],
    workflowImageSrc: "/crm/workflow-scoring.png",
  },
  {
    key: "alerts-notifications",
    label: "Custom notifications and alerts",
    blurb:
      "Create alerts for important CRM events and send them to Slack, email, or internal systems so teams never miss critical changes.",
    bullets: [
      "Real-time deal-stage alerts",
      "SLA breach notifications",
      "Ops + sales channel routing (Slack/Email)",
    ],
    workflowImageSrc: "/crm/workflow-alerts.png",
  },
  {
    key: "ai-personalization",
    label: "Automated personalization with AI",
    blurb:
      "Generate tailored follow-ups, summaries, and next steps using AI—while keeping human approval where needed.",
    bullets: [
      "Draft personalized outreach emails",
      "Summarize meetings & update CRM fields",
      "Suggest next actions based on history",
    ],
    workflowImageSrc: "/crm/workflow-ai.png",
  },
];

const templates: TemplateCard[] = [
  {
    title: "Gmail AI Auto-Responder: Create Draft Replies to incoming emails",
    icons: ["⚙️", "✉️", "▶️", "+4"],
    author: "Nicolas Chourrout",
    authorAvatarSrc: "/avatars/nicolas.png",
  },
  {
    title: "Actioning your meeting next steps using transcripts and AI",
    icons: ["🌐", "✏️", "🟩", "+11"],
    author: "Jimleuk",
    authorAvatarSrc: "/avatars/jimleuk.png",
  },
  {
    title: "Gmail campaign sender: Bulk-send emails and follow up automatically",
    icons: ["🟩", "⚙️", "✏️", "+7"],
    author: "David Roberts",
    authorAvatarSrc: "/avatars/david.png",
  },
  {
    title: "Update HubSpot when a new invoice is registered in Stripe",
    icons: ["⚙️", "🟦", "▶️", "+2"],
    author: "Jonathan",
    authorAvatarSrc: "/avatars/jonathan.png",
  },
  {
    title: "Create HubSpot contacts from LinkedIn post interactions",
    icons: ["🟪", "🕒", "</>", "+6"],
    author: "Pauline",
    authorAvatarSrc: "/avatars/pauline.png",
  },
  {
    title: "Capture leads in HubSpot from Typeform",
    icons: ["⚙️", "➡️", "✏️", "+3"],
    author: "Lorena",
    authorAvatarSrc: "/avatars/lorena.png",
  },
];

const blogs: BlogCard[] = [
  {
    title: "Agentic RAG: A Guide to Building Autonomous AI Systems",
    tagLeft: "AI",
    tagRight: "Guide",
    excerpt:
      "Standard RAG is accurate but inflexible. Agentic RAG uses smart AI agents in dynamic workflows to query tools and verify answers.",
    imageSrc: "/blog/agentic-rag.png",
  },
  {
    title: "Build a custom knowledge RAG chatbot using n8n",
    tagLeft: "AI",
    tagRight: "Tutorial",
    excerpt:
      "Step-by-step guide to connect knowledge sources, index in a vector DB, and ship an AI-powered assistant inside n8n.",
    imageSrc: "/blog/custom-rag.png",
  },
  {
    title: "Evaluating RAG, aka Optimizing the Optimization",
    tagLeft: "AI",
    excerpt:
      "Explore common evaluation mistakes, metrics, and how to improve RAG accuracy with practical testing workflows.",
    imageSrc: "/blog/evaluating-rag.png",
  },
];

const faqs = [
  {
    q: "What is CRM automation?",
    a: "CRM automation uses workflows to reduce manual CRM work—capturing leads, updating fields, routing deals, sending follow-ups, and syncing tools automatically.",
  },
  {
    q: "What tasks can be automated in CRM?",
    a: "Lead capture, enrichment, validation, scoring, routing, reminders, deal-stage updates, follow-ups, meeting summaries, reporting syncs, and custom alerts.",
  },
  {
    q: "Can I integrate my CRM with other tools?",
    a: "Yes. You can connect CRMs to apps, databases, and APIs. This enables syncing data across marketing, support, finance, and internal tools.",
  },
  {
    q: "How do I get started with CRM automation in n8n?",
    a: "Pick a use case (sync, enrichment, routing, alerts), connect your CRM and data sources, then start with a template and customize steps for your process.",
  },
  {
    q: "Is CRM automation only for enterprise-level organizations?",
    a: "No. Small teams often get the biggest time savings first. You can start with simple automations and scale to complex workflows later.",
  },
  {
    q: "What are the performance limits of n8n?",
    a: "It depends on your hosting, concurrency, and workflow design. You can scale with more resources, separate environments, queues, and good workflow patterns.",
  },
  {
    q: "Is n8n secure for CRM automation cases? Where is my data stored?",
    a: "For hosted plans, data is typically stored in the EU (e.g., Frankfurt). For self-hosted, you control data residency. Always review your security requirements and hosting model.",
  },
];

function PageShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-[#07040d] text-white">
      {/* background glow */}
      <div className="pointer-events-none fixed inset-0 -z-10">
        <div className="absolute inset-0 bg-[radial-gradient(60%_50%_at_50%_0%,rgba(255,90,0,0.18),transparent_60%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(40%_40%_at_20%_80%,rgba(120,70,255,0.18),transparent_60%)]" />
      </div>

      <main className="mx-auto w-full max-w-6xl px-4 py-10 md:px-8">
        {children}
      </main>
    </div>
  );
}

function GlowCard({
  className,
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <Card
      className={cn(
        "relative overflow-hidden rounded-2xl border-white/10 bg-white/5 shadow-[0_0_0_1px_rgba(255,255,255,0.06)]",
        "before:pointer-events-none before:absolute before:inset-0 before:bg-[radial-gradient(80%_80%_at_30%_20%,rgba(255,120,70,0.18),transparent_55%)]",
        className
      )}
    >
      {children}
    </Card>
  );
}

function SectionTitle({
  eyebrow,
  title,
  subtitle,
  center,
}: {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  center?: boolean;
}) {
  return (
    <div className={cn("mb-10", center && "text-center")}>
      {eyebrow ? (
        <div className="mb-3 text-sm font-semibold tracking-wide text-orange-400">
          {eyebrow}
        </div>
      ) : null}
      <h2
        className={cn(
          "text-3xl font-semibold leading-tight md:text-5xl",
          center && "mx-auto max-w-3xl"
        )}
      >
        {title}
      </h2>
      {subtitle ? (
        <p
          className={cn(
            "mt-4 text-sm text-white/70 md:text-base",
            center && "mx-auto max-w-3xl"
          )}
        >
          {subtitle}
        </p>
      ) : null}
    </div>
  );
}

function ImageFrame({ src, alt }: { src: string; alt: string }) {
  return (
    <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-white/5">
      <div className="absolute inset-0 bg-[radial-gradient(70%_60%_at_50%_40%,rgba(255,255,255,0.12),transparent_65%)]" />
      <div className="relative aspect-[16/9] w-full">
        <Image
          src={src}
          alt={alt}
          fill
          className="object-cover"
          sizes="(max-width: 768px) 100vw, 50vw"
          priority={false}
        />
      </div>
    </div>
  );
}

export default function CrmAutomationPage() {
  return (
    <PageShell>
      {/* HERO (already in your build, keep if you want) */}
      <div className="mb-14">
        <div className="text-sm font-semibold tracking-wide text-orange-400">
          Integrate everything, simplify anything
        </div>
        <h1 className="mt-3 text-4xl font-semibold leading-tight md:text-6xl">
          Supercharge <span className="text-white/60">your CRM</span>
          <br />
          workflow automation
        </h1>
        <p className="mt-6 max-w-2xl text-sm text-white/70 md:text-base">
          Unlock the full potential of your CRM with seamless automation—custom
          API integrations and data transformation to break free from app
          limitations.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Button className="rounded-xl bg-gradient-to-r from-orange-500 to-red-600 text-white hover:opacity-90">
            Get Started
          </Button>
          <Button
            variant="outline"
            className="rounded-xl border-white/15 bg-white/5 text-white hover:bg-white/10"
          >
            Contact Sales
          </Button>
        </div>
      </div>

      {/* BENEFIT CARDS (2x2) */}
      <SectionTitle
        eyebrow="Peace of mind"
        title="Security is top of your mind. Ours too."
        center
      />

      <div className="grid gap-6 md:grid-cols-2">
        {featureCards.map((c) => (
          <GlowCard key={c.title} className="p-0">
            <CardHeader className="pb-3">
              <div className="mb-4">
                <ImageFrame src={c.imageSrc} alt={c.title} />
              </div>
              <CardTitle className="text-xl">{c.title}</CardTitle>
              <CardDescription className="text-white/65">
                {c.description}
              </CardDescription>
            </CardHeader>
          </GlowCard>
        ))}
      </div>

      {/* COMMON USE CASES (tabs + workflow) */}
      <div className="mt-20">
        <SectionTitle
          eyebrow="Common use cases"
          title="Most popular CRM automation use cases"
          center
        />

        <UseCaseTabs />
      </div>

      {/* MORE TEMPLATES (cards grid) */}
      <div className="mt-20">
        <SectionTitle
          title="More CRM & marketing automation workflow examples"
          center
        />
        <div className="mb-10 flex justify-center">
          <Button className="rounded-xl bg-gradient-to-r from-blue-500 to-indigo-600 text-white hover:opacity-90">
            Browse All Templates
          </Button>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {templates.map((t) => (
            <GlowCard key={t.title} className="p-0">
              <CardHeader className="pb-2">
                <div className="flex items-center gap-2">
                  {t.icons.map((i, idx) => (
                    <span
                      key={`${t.title}-icon-${idx}`}
                      className="rounded-lg border border-white/10 bg-white/5 px-2 py-1 text-xs text-white/80"
                    >
                      {i}
                    </span>
                  ))}
                </div>
              </CardHeader>

              <CardContent className="pt-0">
                <div className="min-h-[72px] text-base font-semibold leading-snug">
                  {t.title}
                </div>

                <div className="mt-6 flex items-center gap-3">
                  <div className="relative h-9 w-9 overflow-hidden rounded-full border border-white/10 bg-white/10">
                    <Image
                      src={t.authorAvatarSrc}
                      alt={t.author}
                      fill
                      className="object-cover"
                      sizes="36px"
                    />
                  </div>
                  <div className="text-sm text-white/80">{t.author}</div>
                  <span className="ml-auto inline-flex h-5 w-5 items-center justify-center rounded-full bg-orange-500/90 text-[10px] font-bold text-black">
                    ✓
                  </span>
                </div>
              </CardContent>
            </GlowCard>
          ))}
        </div>
      </div>

      {/* FROM THE BLOG (3 cards) */}
      <div className="mt-20">
        <SectionTitle eyebrow="From the blog" title="CRM & marketing automation guides" center />

        <div className="grid gap-6 md:grid-cols-3">
          {blogs.map((b) => (
            <GlowCard key={b.title} className="p-0">
              <div className="p-4">
                <div className="relative aspect-[16/10] overflow-hidden rounded-2xl border border-white/10 bg-white/5">
                  <Image
                    src={b.imageSrc}
                    alt={b.title}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                </div>

                <div className="mt-4 flex items-center gap-2">
                  <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-white/80">
                    {b.tagLeft}
                  </span>
                  {b.tagRight ? (
                    <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-white/80">
                      {b.tagRight}
                    </span>
                  ) : null}
                </div>

                <div className="mt-4 text-lg font-semibold leading-snug">
                  {b.title}
                </div>
                <p className="mt-3 text-sm text-white/65">{b.excerpt}</p>

                <div className="mt-6">
                  <Link
                    href="#"
                    className="text-sm font-semibold text-orange-300 hover:text-orange-200"
                  >
                    Read more →
                  </Link>
                </div>
              </div>
            </GlowCard>
          ))}
        </div>
      </div>

      {/* FAQ (left title + right accordion) */}
      <div className="mt-20 grid gap-10 md:grid-cols-[1fr_1.4fr] md:items-start">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-white/75">
            FAQs
          </div>
          <h3 className="mt-4 text-4xl font-semibold leading-tight md:text-5xl">
            FAQ about <span className="text-white/60">CRM automation</span>
          </h3>
        </div>

        <GlowCard className="p-0">
          <CardContent className="p-6">
            <Accordion type="single" collapsible className="w-full">
              {faqs.map((f, idx) => (
                <AccordionItem
                  key={f.q}
                  value={`faq-${idx}`}
                  className="border-white/10"
                >
                  <AccordionTrigger className="text-left text-base font-medium text-white hover:no-underline">
                    {f.q}
                  </AccordionTrigger>
                  <AccordionContent className="text-sm text-white/65">
                    {f.a}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </CardContent>
        </GlowCard>
      </div>

      {/* FINAL CTA CARD */}
      <div className="mt-16">
        <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 px-6 py-14 text-center md:px-14">
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(80%_80%_at_50%_30%,rgba(255,120,70,0.25),transparent_60%)]" />
          <h3 className="relative text-4xl font-semibold md:text-6xl">
            Transform your CRM into a powerhouse
          </h3>
          <div className="relative mt-8 flex flex-wrap justify-center gap-3">
            <Button className="rounded-xl bg-gradient-to-r from-blue-500 to-indigo-600 text-white hover:opacity-90">
              Get started
            </Button>
            <Button
              variant="outline"
              className="rounded-xl border-white/15 bg-white/5 text-white hover:bg-white/10"
            >
              Contact Sales
            </Button>
          </div>
        </div>
      </div>
    </PageShell>
  );
}

function UseCaseTabs() {
  // lightweight tabs without extra deps
  // (works fine in Next.js app router, no shadcn Tabs required)
  const [active, setActive] = React.useState(useCaseTabs[0].key);
  const current = useCaseTabs.find((t) => t.key === active) ?? useCaseTabs[0];

  return (
    <div>
      <div className="mx-auto mb-10 flex max-w-5xl flex-wrap justify-center gap-x-8 gap-y-3 border-b border-white/10 pb-4">
        {useCaseTabs.map((t) => {
          const isActive = t.key === active;
          return (
            <button
              key={t.key}
              onClick={() => setActive(t.key)}
              className={cn(
                "text-sm transition",
                isActive ? "text-white" : "text-white/45 hover:text-white/70"
              )}
            >
              {t.label}
            </button>
          );
        })}
      </div>

      <div className="grid gap-10 md:grid-cols-[1fr_1.6fr] md:items-center">
        <div>
          <div className="flex items-start gap-3">
            <span className="mt-1 inline-flex h-5 w-5 items-center justify-center rounded-full bg-white/10 text-xs">
              ✓
            </span>
            <p className="text-sm text-white/70 md:text-base">{current.blurb}</p>
          </div>

          <ul className="mt-6 space-y-3 text-sm text-white/70">
            {current.bullets.map((b) => (
              <li key={b} className="flex gap-3">
                <span className="mt-1 inline-flex h-5 w-5 items-center justify-center rounded-full bg-white/10 text-xs">
                  ✓
                </span>
                <span>{b}</span>
              </li>
            ))}
          </ul>

          <div className="mt-8">
            <Button className="rounded-xl bg-gradient-to-r from-blue-500 to-indigo-600 text-white hover:opacity-90">
              See the workflow
            </Button>
          </div>
        </div>

        <GlowCard className="p-4">
          <div className="relative aspect-[16/9] overflow-hidden rounded-2xl border border-white/10 bg-white/5">
            <Image
              src={current.workflowImageSrc}
              alt={current.label}
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 60vw"
            />
          </div>
        </GlowCard>
      </div>
    </div>
  );
}

// React import needed for useState in the helper component
import React from "react";
