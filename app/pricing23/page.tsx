// app/pricing/page.tsx
import React from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import {
  Check,
  X,
  Menu,
  ChevronDown,
  Cloud,
  Server,
  Github,
  SlidersHorizontal,
  Plus,
  Sparkles,
  Shield,
  Wrench,
  Bug,
  LineChart,
  Users,
} from "lucide-react";

/**
 * n8n-inspired dark / glassy pricing page.
 * - Mobile-first stacked plan cards
 * - “What’s included?” comparison sections
 * - FAQ accordion
 * - “Looking for something else?” cards
 */

type PlanKey = "starter" | "pro" | "enterprise";

type Plan = {
  key: PlanKey;
  name: string;
  description: string;
  priceMonthly: number | null; // null for enterprise
  priceAnnual: number | null; // monthly equivalent when billed annually
  defaultExecutions: string;
  executions: { label: string; value: string }[];
  cta: string;
  ctaVariant?: "default" | "secondary";
  badge?: string;
  hostedLabel?: "Hosted by n8n" | "Self-hosted";
  bullets: string[];
};

const plans: Plan[] = [
  {
    key: "starter",
    name: "Starter",
    description: "Great for getting started and seeing the power of n8n.",
    priceMonthly: 24,
    priceAnnual: 20,
    defaultExecutions: "2.5k",
    executions: [
      { label: "2.5k", value: "2.5k" },
      { label: "5k", value: "5k" },
      { label: "10k", value: "10k" },
    ],
    cta: "Start free trial",
    hostedLabel: "Hosted by n8n",
    bullets: [
      "1 shared project",
      "5 concurrent executions",
      "Unlimited users",
      "50 AI Workflow Builder credits",
      "Forum support",
    ],
  },
  {
    key: "pro",
    name: "Pro",
    description: "For solo builders and small teams running workflows in production.",
    priceMonthly: 60,
    priceAnnual: 50,
    defaultExecutions: "10k",
    executions: [
      { label: "10k", value: "10k" },
      { label: "20k", value: "20k" },
      { label: "40k", value: "40k" },
    ],
    cta: "Start free trial",
    hostedLabel: "Self-hosted",
    bullets: [
      "3 shared projects",
      "20 concurrent executions",
      "7 days of insights",
      "150 AI Workflow Builder credits",
      "Admin roles",
      "Global variables",
      "Workflow history",
      "Execution search",
    ],
  },
  {
    key: "enterprise",
    name: "Enterprise",
    description: "For organisations with strict compliance and governance needs.",
    priceMonthly: null,
    priceAnnual: null,
    defaultExecutions: "Custom",
    executions: [
      { label: "Custom", value: "custom" },
      { label: "100k+", value: "100k" },
      { label: "200k+", value: "200k" },
    ],
    cta: "Contact sales",
    ctaVariant: "secondary",
    hostedLabel: "Hosted by n8n",
    bullets: [
      "Unlimited shared projects",
      "200+ concurrent executions",
      "365 days of insights",
      "1000 AI Workflow Builder credits (cloud)",
      "External secret store integration",
      "Log streaming",
      "Extended data retention",
      "Dedicated support with SLA",
      "Invoice billing",
    ],
  },
];

type Row = { label: string; starter: boolean | string; pro: boolean | string; enterprise: boolean | string };

type CompareSection = {
  title: string;
  icon: React.ReactNode;
  rows: Row[];
};

const compareSections: CompareSection[] = [
  {
    title: "Core features",
    icon: <Sparkles className="h-5 w-5" />,
    rows: [
      { label: "Leading editor UI", starter: true, pro: true, enterprise: true },
      { label: "All integrations (nodes)", starter: true, pro: true, enterprise: true },
      { label: "Data tables", starter: true, pro: true, enterprise: true },
      { label: "Streaming and bulk operations", starter: true, pro: true, enterprise: true },
      { label: "Easily merge data", starter: true, pro: true, enterprise: true },
      { label: "Workflow templates", starter: true, pro: true, enterprise: true },
      { label: "Workflow history – max days", starter: "1", pro: "5", enterprise: "365+" },
      { label: "AI Workflow Builder credits", starter: "50", pro: "150", enterprise: "1000" },
    ],
  },
  {
    title: "Developer tools",
    icon: <Wrench className="h-5 w-5" />,
    rows: [
      { label: "Code steps in workflows (JS/Python)", starter: true, pro: true, enterprise: true },
      { label: "Custom API requests (HTTP, GraphQL, etc.)", starter: true, pro: true, enterprise: true },
      { label: "Import cURL commands", starter: true, pro: true, enterprise: true },
      { label: "Trigger from webhooks, queues", starter: true, pro: true, enterprise: true },
      { label: "Control n8n via API", starter: true, pro: true, enterprise: true },
      { label: "Global Variables", starter: false, pro: true, enterprise: true },
      { label: "Run bash scripts", starter: "Available in self-hosted", pro: "Available in self-hosted", enterprise: "Available in self-hosted" },
      { label: "Control n8n via CLI", starter: "Available in self-hosted", pro: "Available in self-hosted", enterprise: "Available in self-hosted" },
      { label: "Custom nodes", starter: "Available in self-hosted", pro: "Available in self-hosted", enterprise: "Available in self-hosted" },
      { label: "Environments (dev, staging, prod, etc.)", starter: false, pro: false, enterprise: true },
      { label: "Number of environments per instance", starter: false, pro: false, enterprise: "2 instances (dev/prod) on cloud" },
    ],
  },
  {
    title: "Insights",
    icon: <LineChart className="h-5 w-5" />,
    rows: [
      { label: "Overview banner", starter: true, pro: true, enterprise: true },
      { label: "Table with workflow metrics and sorting", starter: false, pro: true, enterprise: true },
      { label: "Dashboard with evolution over time", starter: false, pro: true, enterprise: true },
      { label: "Filtering: date range", starter: false, pro: "7–14 days", enterprise: "24h to 365 days" },
      { label: "Granularity", starter: false, pro: "Days", enterprise: "Hourly, Daily, Weekly" },
    ],
  },
  {
    title: "Security",
    icon: <Shield className="h-5 w-5" />,
    rows: [
      { label: "Encrypted secrets store", starter: true, pro: true, enterprise: true },
      { label: "SSO SAML and LDAP", starter: false, pro: false, enterprise: true },
      { label: "Enforce 2FA across the instance", starter: false, pro: false, enterprise: true },
      { label: "External secret store integration", starter: false, pro: false, enterprise: true },
    ],
  },
  {
    title: "Debugging",
    icon: <Bug className="h-5 w-5" />,
    rows: [
      { label: "Execution logging", starter: true, pro: true, enterprise: true },
      { label: "Error workflows", starter: true, pro: true, enterprise: true },
      { label: "Debug in editor", starter: true, pro: true, enterprise: true },
      { label: "AI Assistant", starter: true, pro: true, enterprise: "Upon request" },
      { label: "Custom actions when workflow fails", starter: true, pro: true, enterprise: true },
      { label: "Search executions by data they contain", starter: false, pro: true, enterprise: true },
      { label: "Audit logging", starter: false, pro: false, enterprise: true },
      { label: "Stream logs to external services (e.g. Datadog)", starter: false, pro: false, enterprise: true },
    ],
  },
  {
    title: "Collaboration",
    icon: <Users className="h-5 w-5" />,
    rows: [
      { label: "Users", starter: "Unlimited", pro: "Unlimited", enterprise: "Unlimited" },
      { label: "Shared projects", starter: "1", pro: "3", enterprise: "Unlimited" },
      { label: "Project admins", starter: true, pro: true, enterprise: true },
      { label: "Project editors", starter: false, pro: true, enterprise: true },
      { label: "Instance admins", starter: false, pro: true, enterprise: true },
      { label: "Project viewers", starter: false, pro: false, enterprise: true },
    ],
  },
];

function cn(...classes: Array<string | false | undefined | null>) {
  return classes.filter(Boolean).join(" ");
}

function AvailabilityCell({ value }: { value: boolean | string }) {
  if (typeof value === "boolean") {
    return value ? (
      <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-emerald-500/20 ring-1 ring-emerald-500/30">
        <Check className="h-4 w-4 text-emerald-300" />
      </span>
    ) : (
      <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-white/5 ring-1 ring-white/10">
        <X className="h-4 w-4 text-white/45" />
      </span>
    );
  }

  return <span className="text-sm text-white/70">{value}</span>;
}

function Pill({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center gap-2 rounded-full bg-white/5 px-3 py-1 text-xs text-white/70 ring-1 ring-white/10">
      {children}
    </span>
  );
}

function SectionShell({ children, title, icon }: { children: React.ReactNode; title: string; icon: React.ReactNode }) {
  return (
    <Card className="border-white/10 bg-white/[0.03] shadow-[0_0_0_1px_rgba(255,255,255,0.06)]">
      <CardHeader className="pb-2">
        <div className="flex items-center gap-3">
          <div className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-white/5 ring-1 ring-white/10">
            {icon}
          </div>
          <h3 className="text-xl font-semibold text-white">{title}</h3>
        </div>
      </CardHeader>
      <CardContent className="pt-0">{children}</CardContent>
    </Card>
  );
}

function CompareTable({ rows }: { rows: Row[] }) {
  return (
    <div className="overflow-hidden rounded-3xl bg-black/20 ring-1 ring-white/10">
      <div className="grid grid-cols-[1fr_92px_92px_110px] items-center gap-2 border-b border-white/10 px-5 py-4">
        <div className="text-sm font-medium text-white/70">&nbsp;</div>
        <div className="text-sm font-semibold text-white/80">Starter</div>
        <div className="text-sm font-semibold text-white/80">Pro</div>
        <div className="text-sm font-semibold text-white/80">Enterprise</div>
      </div>

      <div className="divide-y divide-white/10">
        {rows.map((r, idx) => (
          <div
            key={idx}
            className="grid grid-cols-[1fr_92px_92px_110px] items-center gap-2 px-5 py-4"
          >
            <div className="pr-3">
              <div className="text-sm text-white/75">{r.label}</div>
              <div className="mt-2 h-px w-24 border-b border-dotted border-white/20" />
            </div>
            <div className="flex justify-start">
              <AvailabilityCell value={r.starter} />
            </div>
            <div className="flex justify-start">
              <AvailabilityCell value={r.pro} />
            </div>
            <div className="flex justify-start">
              <AvailabilityCell value={r.enterprise} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function GradientButton({ children, className, ...props }: React.ComponentProps<typeof Button>) {
  return (
    <Button
      {...props}
      className={cn(
        "h-12 w-full rounded-2xl bg-gradient-to-r from-blue-500 to-violet-600 text-base font-semibold text-white shadow-[0_18px_40px_rgba(59,130,246,0.18)]",
        "hover:opacity-95",
        className
      )}
    >
      {children}
    </Button>
  );
}

function GlassCard({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <div
      className={cn(
        "rounded-[28px] bg-white/[0.035] p-5 ring-1 ring-white/10",
        "shadow-[0_40px_120px_rgba(0,0,0,0.65)]",
        className
      )}
    >
      {children}
    </div>
  );
}

function PlanCard({ plan, billedAnnually }: { plan: Plan; billedAnnually: boolean }) {
  const price = billedAnnually ? plan.priceAnnual : plan.priceMonthly;
  const [execs, setExecs] = React.useState(plan.defaultExecutions);

  return (
    <GlassCard className="p-6">
      <div className="flex items-start justify-between gap-3">
        <div>
          <h3 className="text-3xl font-semibold text-white">{plan.name}</h3>
          <p className="mt-2 max-w-[34ch] text-sm leading-relaxed text-white/65">{plan.description}</p>
        </div>
        {plan.badge ? <Pill>{plan.badge}</Pill> : null}
      </div>

      <div className="mt-6">
        {price === null ? (
          <div className="text-6xl font-semibold tracking-tight text-white">Contact us</div>
        ) : (
          <div className="flex items-end gap-3">
            <div className="text-6xl font-semibold tracking-tight text-white">${price}</div>
            <div className="pb-2 text-base text-white/70">/mo, billed {billedAnnually ? "annually" : "monthly"}</div>
          </div>
        )}
      </div>

      <div className="mt-5">
        <div className="rounded-2xl bg-white/5 px-4 py-3 ring-1 ring-white/10">
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-baseline gap-3">
              <div className="text-4xl font-semibold text-white">{execs}</div>
              <div className="leading-tight">
                <div className="text-sm font-medium text-white/85">workflow executions</div>
                <div className="text-sm text-white/55">with unlimited steps</div>
              </div>
            </div>
            <div className="w-[118px]">
              <Select value={execs} onValueChange={setExecs}>
                <SelectTrigger className="h-10 rounded-xl border-white/10 bg-black/30 text-white/80">
                  <SelectValue placeholder="Executions" />
                </SelectTrigger>
                <SelectContent className="border-white/10 bg-zinc-950 text-white">
                  {plan.executions.map((o) => (
                    <SelectItem key={o.value} value={o.label} className="focus:bg-white/10">
                      {o.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-5">
        {plan.key === "enterprise" ? (
          <GradientButton>
            <span className="inline-flex items-center gap-2">
              {plan.cta} <ChevronDown className="h-4 w-4 opacity-70" />
            </span>
          </GradientButton>
        ) : (
          <GradientButton>
            <span className="inline-flex items-center gap-2">
              {plan.cta}
              <span className="text-white/70">•</span>
              <span className="text-white/70">No credit card</span>
            </span>
          </GradientButton>
        )}

        <div className="mt-4 flex items-center gap-3 text-sm text-white/70">
          {plan.hostedLabel === "Hosted by n8n" ? (
            <Cloud className="h-4 w-4 text-white/60" />
          ) : (
            <Server className="h-4 w-4 text-white/60" />
          )}
          <span>{plan.hostedLabel}</span>
        </div>

        <div className="mt-4 border-t border-dashed border-white/15 pt-4">
          <div className="text-sm text-white/75">
            <span className="font-medium text-white/85">Everything in {plan.key === "starter" ? "this plan" : plan.key === "pro" ? "Starter" : "Pro"} plan</span>
            {plan.key === "starter" ? ":" : ", plus:"}
          </div>

          <ul className="mt-3 space-y-3">
            {plan.bullets.map((b) => (
              <li key={b} className="flex items-start gap-3 text-sm text-white/70">
                <span className="mt-0.5 inline-flex h-6 w-6 items-center justify-center rounded-full bg-white/5 ring-1 ring-white/10">
                  <Check className="h-3.5 w-3.5 text-white/70" />
                </span>
                <span className="border-b border-dotted border-white/20 pb-1">{b}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </GlassCard>
  );
}

export default function PricingPage() {
  const [annual, setAnnual] = React.useState(true);

  return (
    <div className="min-h-screen bg-zinc-950 text-white">
      {/* Background */}
      <div className="pointer-events-none fixed inset-0 -z-10">
        <div className="absolute inset-0 bg-[radial-gradient(1200px_700px_at_50%_-10%,rgba(99,102,241,0.25),transparent_55%),radial-gradient(900px_540px_at_10%_30%,rgba(249,115,22,0.18),transparent_55%),radial-gradient(1000px_700px_at_90%_50%,rgba(168,85,247,0.18),transparent_55%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(to_bottom,rgba(0,0,0,0.2),rgba(0,0,0,0.75))]" />
      </div>

      {/* Top Banner (like screenshot) */}
      <div className="px-4 pt-4">
        <div className="mx-auto max-w-6xl rounded-3xl bg-gradient-to-r from-orange-500/25 via-rose-500/25 to-violet-500/25 p-[1px]">
          <div className="flex items-center justify-between gap-3 rounded-3xl bg-black/40 px-4 py-3">
            <div className="text-sm text-white/80">Go from prompt to possibility with AI Workflow Builder <span className="text-white/60">[Beta]</span></div>
            <Button className="h-10 rounded-2xl bg-gradient-to-r from-blue-500 to-violet-600 px-5 font-semibold text-white hover:opacity-95">
              Learn how
            </Button>
          </div>
        </div>
      </div>

      {/* Header */}
      <header className="sticky top-0 z-40 mt-4 border-b border-white/5 bg-black/40 backdrop-blur-xl">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3">
          <div className="flex items-center gap-3">
            <div className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-white/5 ring-1 ring-white/10">
              <div className="h-3 w-7 rounded-full bg-white/70" />
            </div>
            <div className="text-xl font-semibold tracking-tight">n8n</div>
          </div>

          <div className="flex items-center gap-2">
            <Button variant="ghost" className="h-11 rounded-2xl border border-white/10 bg-white/5 px-4 text-white/80 hover:bg-white/10">
              <Menu className="h-5 w-5" />
            </Button>
            <Button className="h-11 rounded-2xl bg-gradient-to-r from-orange-500 to-red-500 px-5 font-semibold text-white hover:opacity-95">
              Get Started
            </Button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 pb-24">
        {/* Hero */}
        <section className="pt-10">
          <h1 className="text-5xl font-semibold tracking-tight text-white sm:text-6xl">Pricing</h1>
          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-white/65">
            All plans include <span className="text-white/85">unlimited users & workflows</span> and every integration.
            Pricing is based on monthly workflow executions, regardless of complexity.
          </p>

          <div className="mt-7 flex items-center gap-4">
            <span className={cn("text-sm", annual ? "text-white/55" : "text-white")}>Monthly</span>
            <div className="flex items-center gap-3">
              <Switch checked={annual} onCheckedChange={setAnnual} />
              <span className={cn("text-sm", annual ? "text-white" : "text-white/55")}>Annually</span>
              <span className="rounded-full bg-white/5 px-3 py-1 text-xs text-white/70 ring-1 ring-white/10">Save 17%</span>
            </div>
          </div>
        </section>

        {/* Plans */}
        <section className="mt-8 grid gap-6 lg:grid-cols-3">
          {plans.map((p) => (
            <PlanCard key={p.key} plan={p} billedAnnually={annual} />
          ))}
        </section>

        {/* Promo card (like “Pay for full executions…”) */}
        <section className="mt-10">
          <div className="rounded-[28px] bg-gradient-to-br from-orange-500/25 via-rose-500/15 to-violet-500/20 p-[1px]">
            <div className="rounded-[28px] bg-black/45 p-6 ring-1 ring-white/10">
              <div className="flex items-start justify-between gap-6">
                <div>
                  <h2 className="text-3xl font-semibold tracking-tight">Pay for full executions, not for each step</h2>
                  <p className="mt-3 max-w-2xl text-white/65">
                    Unlike tools that charge per step or per user, you can build freely and only pay when a workflow runs from
                    start to finish.
                  </p>
                </div>
                <Button className="hidden h-11 rounded-2xl bg-gradient-to-r from-orange-500 to-red-500 px-5 font-semibold text-white hover:opacity-95 sm:inline-flex">
                  Read more <span className="ml-2">→</span>
                </Button>
              </div>
              <Button className="mt-5 h-11 w-full rounded-2xl bg-gradient-to-r from-orange-500 to-red-500 px-5 font-semibold text-white hover:opacity-95 sm:hidden">
                Read more <span className="ml-2">→</span>
              </Button>
            </div>
          </div>
        </section>

        {/* Logos strip */}
        <section className="mt-12 text-center">
          <p className="text-sm text-white/55">The world’s most popular workflow automation platform for technical teams including</p>
          <div className="mt-6 grid grid-cols-2 gap-6 opacity-80 sm:grid-cols-4">
            {[
              { name: "Wayfair" },
              { name: "Microsoft" },
              { name: "Paddle" },
              { name: "Vodafone" },
            ].map((l) => (
              <div key={l.name} className="rounded-3xl bg-white/5 py-5 ring-1 ring-white/10">
                <div className="text-xl font-semibold text-white/70">{l.name}</div>
              </div>
            ))}
          </div>
        </section>

        {/* What’s included */}
        <section className="mt-14">
          <h2 className="text-4xl font-semibold tracking-tight">What’s included?</h2>
          <p className="mt-3 max-w-2xl text-white/65">
            Compare features across plans. Built to feel like the mobile comparison tables in your screenshots.
          </p>

          <div className="mt-8 grid gap-6">
            {compareSections.map((s) => (
              <SectionShell key={s.title} title={s.title} icon={s.icon}>
                <CompareTable rows={s.rows} />
              </SectionShell>
            ))}
          </div>
        </section>

        {/* FAQs */}
        <section className="mt-14">
          <div className="flex items-center gap-3">
            <Pill>
              <span className="inline-flex items-center gap-2">
                <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-white/5 ring-1 ring-white/10">
                  <span className="text-sm">?</span>
                </span>
                FAQs
              </span>
            </Pill>
          </div>
          <h2 className="mt-4 text-5xl font-semibold tracking-tight text-white">Frequently asked questions</h2>

          <div className="mt-8 rounded-[28px] bg-white/[0.03] p-3 ring-1 ring-white/10">
            <Accordion type="single" collapsible className="divide-y divide-white/10">
              {[
                "What’s included in the free trial?",
                "What are executions and why are they more powerful than on other products?",
                "How can I assess how many production executions I need?",
                "How will I see how many production executions I’ve used?",
                "What does ‘collaborate on workflows’ mean?",
                "What happens after I subscribe? How does the upgrade from Community to Business work?",
                "On how many instances can I apply my Business or Enterprise plan license key?",
                "I subscribed to the Business or Enterprise plan. What happens when I hit my quota?",
                "Can I cancel my Business plan subscription?",
                "Can I pay by wire transfer?",
              ].map((q, i) => (
                <AccordionItem key={q} value={`faq-${i}`} className="border-none">
                  <AccordionTrigger
                    className="px-4 py-5 text-left text-base font-medium text-white/85 hover:no-underline"
                    chevron={
                      <span className="ml-4 inline-flex h-9 w-9 items-center justify-center rounded-2xl bg-white/5 ring-1 ring-white/10">
                        <Plus className="h-4 w-4 text-white/70" />
                      </span>
                    }
                  >
                    {q}
                  </AccordionTrigger>
                  <AccordionContent className="px-4 pb-5 text-sm leading-relaxed text-white/65">
                    This is placeholder copy. Replace with your product’s real FAQ answers.
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </section>

        {/* Looking for something else */}
        <section className="mt-14">
          <h2 className="text-5xl font-semibold tracking-tight">Looking for something else?</h2>

          <div className="mt-8 grid gap-6 lg:grid-cols-2">
            <GlassCard className="p-7">
              <h3 className="text-3xl font-semibold">Start-up Plan</h3>
              <p className="mt-3 text-white/65">
                Under 20 employees? Check if you qualify for our Start-up Plan and get 50% off Business.
              </p>
              <Button className="mt-6 h-12 w-full rounded-2xl border border-white/10 bg-white/5 text-white/85 hover:bg-white/10">
                Learn more
              </Button>
            </GlassCard>

            <GlassCard className="p-7">
              <h3 className="text-3xl font-semibold">Community Edition</h3>
              <p className="mt-3 text-white/65">A standard, self-hosted version of n8n is available on GitHub.</p>

              <div className="mt-6 grid gap-3">
                <Button className="h-12 w-full rounded-2xl border border-white/10 bg-white/5 text-white/85 hover:bg-white/10">
                  <span className="inline-flex items-center gap-3">
                    <Github className="h-5 w-5" /> GitHub <span className="text-white/55">★</span> 171,049
                  </span>
                </Button>
                <Button className="h-12 w-full rounded-2xl border border-white/10 bg-white/5 text-white/85 hover:bg-white/10">
                  View docs
                </Button>
              </div>
            </GlassCard>
          </div>
        </section>

        {/* Footer-like link list */}
        <section className="mt-14">
          <div className="rounded-[28px] bg-white/[0.03] p-7 ring-1 ring-white/10">
            <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
              <div className="space-y-3 text-white/70">
                <div className="text-lg font-semibold text-white">Company</div>
                {[
                  "Contact",
                  "Make vs n8n",
                  "Press",
                  "Legal",
                  "Become an expert",
                ].map((t) => (
                  <div key={t} className="text-sm hover:text-white/90">
                    {t}
                  </div>
                ))}
              </div>

              <div className="space-y-3 text-white/70">
                <div className="text-lg font-semibold text-white">Resources</div>
                {[
                  "Case Studies",
                  "Zapier vs n8n",
                  "Hire an expert",
                  "Tools",
                  "AI agent report",
                ].map((t) => (
                  <div key={t} className="text-sm hover:text-white/90">
                    {t}
                  </div>
                ))}
              </div>

              <div className="space-y-3 text-white/70">
                <div className="text-lg font-semibold text-white">More</div>
                {[
                  "Affiliate program",
                  "Merch",
                  "Join user tests, get a gift",
                  "Events",
                  "Brand Guideline",
                ].map((t) => (
                  <div key={t} className="text-sm hover:text-white/90">
                    {t}
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-10 border-t border-white/10 pt-6 text-center text-sm text-white/60">
              <span className="mx-2">Imprint</span> | <span className="mx-2">Security</span> | <span className="mx-2">Privacy</span> |{" "}
              <span className="mx-2">Report a vulnerability</span>
            </div>
          </div>
        </section>
      </main>

      {/* Floating helper button (bottom-left) */}
      <div className="fixed bottom-5 left-5 z-50">
        <button
          className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-violet-600/20 ring-1 ring-violet-400/25 backdrop-blur"
          aria-label="Support"
        >
          <SlidersHorizontal className="h-5 w-5 text-violet-200" />
        </button>
      </div>
    </div>
  );
}
