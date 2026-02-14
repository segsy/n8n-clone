"use client";

import * as React from "react";
import Image from "next/image";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Check,
  ArrowRight,
  Sparkles,
  ShieldCheck,
  Layers3,
  Network,
  Globe,
  Zap,
  Code2,
  GitBranch,
  Database,
} from "lucide-react";

/**
 * Drop this file into: app/(marketing)/_components/limitless-integrations.tsx
 * Then render: <LimitlessIntegrationsPage />
 *
 * Replace image src with your own workflow screenshots if needed.
 */

const gradients =
  "bg-[radial-gradient(1200px_700px_at_35%_10%,rgba(255,110,80,0.16),transparent_55%),radial-gradient(900px_600px_at_85%_35%,rgba(120,90,255,0.18),transparent_60%),radial-gradient(700px_500px_at_30%_85%,rgba(60,210,255,0.12),transparent_60%)]";

const glass =
  "bg-white/5 border-white/10 backdrop-blur-xl shadow-[0_0_0_1px_rgba(255,255,255,0.04),0_25px_80px_rgba(0,0,0,0.45)]";

const subtleBorder = "border border-white/10";

type UseCase = {
  id: string;
  label: string;
  title: string;
  bullets: string[];
  cta: string;
};

const useCases: UseCase[] = [
  {
    id: "complex",
    label: "Complex systems at your fingertips",
    title: "Orchestrate any API, database, or internal tool into one workflow",
    bullets: [
      "Build advanced integration add-ons yourself (no vendor lock-in)",
      "Connect legacy + niche systems your CRM can’t support",
      "Route, enrich, and validate data before it hits the CRM",
    ],
    cta: "See the workflow",
  },
  {
    id: "features",
    label: "Unlock additional features",
    title: "Add capabilities your CRM doesn’t have—without switching platforms",
    bullets: [
      "Data enrichment, deduplication, and scoring",
      "Custom business logic with code nodes",
      "Automated alerts and approvals across teams",
    ],
    cta: "Browse examples",
  },
  {
    id: "path",
    label: "You define the path, n8n will follow",
    title: "Fully control routing logic for every edge case",
    bullets: [
      "If/else branches and conditional routing",
      "Retries, fallbacks, and error notifications",
      "Audit-friendly logs and version history",
    ],
    cta: "Learn more",
  },
];

type Plan = {
  name: string;
  price: string;
  billed: string;
  executions: string;
  buttonLabel: string;
  buttonVariant: "default" | "secondary";
  hosting: string;
  includesHeading: string;
  features: string[];
  highlight?: boolean;
};

const plans: Plan[] = [
  {
    name: "Starter",
    price: "$20",
    billed: "/mo, billed annually",
    executions: "2.5k workflow executions",
    buttonLabel: "Start free trial",
    buttonVariant: "default",
    hosting: "Hosted by n8n",
    includesHeading: "This plan includes:",
    features: [
      "1 shared project",
      "5 concurrent executions",
      "Unlimited users",
      "50 AI Workflow Builder credits",
      "Forum support",
    ],
  },
  {
    name: "Pro",
    price: "$50",
    billed: "/mo, billed annually",
    executions: "10k workflow executions",
    buttonLabel: "Start free trial",
    buttonVariant: "default",
    hosting: "Hosted by n8n",
    includesHeading: "Everything in Starter plan, plus:",
    features: [
      "3 shared projects",
      "20 concurrent executions",
      "7 days of insights",
      "150 AI Workflow Builder credits",
      "Admin roles",
      "Global variables",
      "Workflow history",
      "Execution search",
    ],
    highlight: true,
  },
  {
    name: "Business",
    price: "$800",
    billed: "/mo, billed annually",
    executions: "40k workflow executions",
    buttonLabel: "Start free trial",
    buttonVariant: "default",
    hosting: "Self-hosted",
    includesHeading: "Everything in Pro plan, plus:",
    features: [
      "6 shared projects",
      "SSO, SAML and LDAP",
      "30 days of insights",
      "Different environments",
      "Scaling options",
      "Version control using Git",
      "Forum support",
    ],
  },
  {
    name: "Enterprise",
    price: "Contact us",
    billed: "",
    executions: "Custom number of workflow executions",
    buttonLabel: "Contact sales",
    buttonVariant: "secondary",
    hosting: "Hosted by n8n or Self-hosted",
    includesHeading: "Everything in Business plan, plus:",
    features: [
      "Unlimited shared projects",
      "200+ concurrent executions",
      "365 days of insights",
      "External secret store integration",
      "Log streaming",
      "Extended data retention",
      "Dedicated support with SLA",
      "Invoice billing",
    ],
  },
];

type TemplateCard = {
  title: string;
  tags: string[];
  meta: string;
};

const templates: TemplateCard[] = [
  {
    title: "Validate email of new contacts in Mautic",
    tags: ["Forms", "Slack", "CRM"],
    meta: "+3",
  },
  {
    title: "Update HubSpot when a new invoice is registered in Stripe",
    tags: ["Stripe", "HubSpot", "Billing"],
    meta: "+2",
  },
  {
    title: "Capture leads in HubSpot from Typeform",
    tags: ["Typeform", "HubSpot", "Lead gen"],
    meta: "+3",
  },
  {
    title: "Enrich contact information with HubSpot and ClearBit",
    tags: ["Enrichment", "HubSpot", "CRM"],
    meta: "+3",
  },
  {
    title: "Generate PDF invoices with CustomJS API",
    tags: ["PDF", "CustomJS", "Docs"],
    meta: "+1",
  },
  {
    title: "Build an endpoint to perform CRUD operations (multiple HTTP methods)",
    tags: ["API", "CRUD", "HTTP"],
    meta: "+1",
  },
];

const howItWorks = [
  {
    icon: <Globe className="h-5 w-5" />,
    title: "Pull in data",
    desc: "Connect tools, services, and databases—without rebuilding your stack.",
  },
  {
    icon: <Network className="h-5 w-5" />,
    title: "Set up steps",
    desc: "Create multi-step workflows with branching, retries, and approvals.",
  },
  {
    icon: <Zap className="h-5 w-5" />,
    title: "Save time – every day",
    desc: "Automate repetitive ops and keep teams aligned with alerts and logs.",
  },
];

export function LimitlessIntegrationsPage() {
  return (
    <div className={`min-h-screen text-white ${gradients} bg-[#07060b]`}>
      <div className="mx-auto w-full max-w-6xl px-4 py-12 md:py-16">
        <HeroLimitlessIntegrations />
        <div className="mt-12 md:mt-16">
          <UseCasesTabs />
        </div>
        <div className="mt-14 md:mt-20">
          <PricingCards />
        </div>
        <div className="mt-14 md:mt-20">
          <TemplatesSection />
        </div>
        <div className="mt-14 md:mt-20">
          <HowItWorksCards />
        </div>
        <div className="mt-14 md:mt-20">
          <BigCTA />
        </div>
      </div>
    </div>
  );
}

function HeroLimitlessIntegrations() {
  return (
    <section className="grid gap-8 lg:grid-cols-2 lg:items-center">
      <div>
        <Badge className="bg-orange-500/15 text-orange-300 hover:bg-orange-500/15">
          1000+ integrations
        </Badge>

        <h1 className="mt-4 text-4xl font-semibold tracking-tight md:text-5xl">
          Limitless <span className="text-white/60">integrations</span>
        </h1>

        <p className="mt-4 max-w-xl text-white/70">
          Current tools have limits to integrations? With n8n, you can build the
          automation that meets your exact needs.
        </p>

        <div className="mt-7 flex flex-wrap gap-3">
          <Button className="bg-orange-500 text-white hover:bg-orange-500/90">
            Get Started
            <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
          <Button variant="secondary" className="bg-white/10 text-white hover:bg-white/15">
            Contact Sales
          </Button>
        </div>

        <div className="mt-8 grid gap-3 sm:grid-cols-2">
          <MiniBenefit
            icon={<Layers3 className="h-4 w-4" />}
            title="Connect anything"
            desc="APIs, DBs, CRMs, and internal tools."
          />
          <MiniBenefit
            icon={<Code2 className="h-4 w-4" />}
            title="Custom logic"
            desc="Branching, validation, and transforms."
          />
          <MiniBenefit
            icon={<GitBranch className="h-4 w-4" />}
            title="Production-ready"
            desc="Retries, logs, and version control."
          />
          <MiniBenefit
            icon={<ShieldCheck className="h-4 w-4" />}
            title="Controlled access"
            desc="Roles, SSO, and secure secrets."
          />
        </div>
      </div>

      <Card className={`${glass} rounded-2xl`}>
        <CardHeader className="pb-3">
          <CardTitle className="text-base font-medium text-white/90">
            Example workflow
          </CardTitle>
          <CardDescription className="text-white/60">
            Invoice → lookup → update → notify
          </CardDescription>
        </CardHeader>

        <CardContent className="pt-0">
          <div className="relative overflow-hidden rounded-xl border border-white/10 bg-white/5">
            {/* Replace with your own image */}
            <Image
              src="/workflow-demo.png"
              alt="Workflow preview"
              width={1200}
              height={700}
              className="h-auto w-full opacity-95"
            />
          </div>

          <div className="mt-4 grid gap-3 sm:grid-cols-3">
            <PillStat icon={<Database className="h-4 w-4" />} label="CRM + DB" />
            <PillStat icon={<Sparkles className="h-4 w-4" />} label="Enrich + validate" />
            <PillStat icon={<Zap className="h-4 w-4" />} label="Notify + route" />
          </div>
        </CardContent>
      </Card>
    </section>
  );
}

function MiniBenefit({
  icon,
  title,
  desc,
}: {
  icon: React.ReactNode;
  title: string;
  desc: string;
}) {
  return (
    <div className={`rounded-xl ${subtleBorder} bg-white/5 p-4`}>
      <div className="flex items-center gap-2 text-white/85">
        <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-white/5">
          {icon}
        </span>
        <span className="font-medium">{title}</span>
      </div>
      <p className="mt-2 text-sm text-white/60">{desc}</p>
    </div>
  );
}

function PillStat({ icon, label }: { icon: React.ReactNode; label: string }) {
  return (
    <div className="flex items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm text-white/75">
      {icon}
      <span>{label}</span>
    </div>
  );
}

function UseCasesTabs() {
  return (
    <section>
      <div className="text-center">
        <p className="text-sm font-medium text-orange-300">Common use cases</p>
        <h2 className="mt-3 text-3xl font-semibold tracking-tight md:text-4xl">
          How teams <span className="text-white/60">integrate</span> with n8n
        </h2>
      </div>

      <div className="mt-8">
        <Tabs defaultValue={useCases[0].id} className="w-full">
          <TabsList className="grid w-full grid-cols-1 gap-2 bg-transparent md:grid-cols-3">
            {useCases.map((u) => (
              <TabsTrigger
                key={u.id}
                value={u.id}
                className="justify-start rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-left text-white/70 data-[state=active]:bg-white/10 data-[state=active]:text-white"
              >
                {u.label}
              </TabsTrigger>
            ))}
          </TabsList>

          {useCases.map((u) => (
            <TabsContent key={u.id} value={u.id} className="mt-6">
              <div className="grid gap-6 lg:grid-cols-2 lg:items-center">
                <Card className={`${glass} rounded-2xl`}>
                  <CardHeader>
                    <CardTitle className="text-xl text-white/90">{u.title}</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    {u.bullets.map((b) => (
                      <div key={b} className="flex gap-3 text-white/70">
                        <Check className="mt-1 h-4 w-4 text-white/60" />
                        <p className="text-sm leading-relaxed">{b}</p>
                      </div>
                    ))}
                  </CardContent>
                  <CardFooter>
                    <Button className="bg-indigo-500/90 text-white hover:bg-indigo-500">
                      {u.cta}
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                  </CardFooter>
                </Card>

                <Card className={`${glass} rounded-2xl`}>
                  <CardHeader className="pb-3">
                    <CardTitle className="text-base text-white/85">
                      Workflow preview
                    </CardTitle>
                    <CardDescription className="text-white/60">
                      Replace this with your screenshot/graphic.
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="pt-0">
                    <div className="h-[260px] rounded-xl border border-white/10 bg-[radial-gradient(circle_at_30%_30%,rgba(255,255,255,0.08),transparent_55%),linear-gradient(to_bottom,rgba(255,255,255,0.06),transparent)] p-4">
                      <div className="grid gap-3">
                        <NodeRow label="Trigger: Webhook / Schedule" />
                        <NodeRow label="Fetch data: CRM / DB / API" />
                        <NodeRow label="Transform + validate" />
                        <NodeRow label="Route + notify (Slack/Email)" />
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>
          ))}
        </Tabs>
      </div>
    </section>
  );
}

function NodeRow({ label }: { label: string }) {
  return (
    <div className="flex items-center justify-between rounded-lg border border-white/10 bg-white/5 px-3 py-2">
      <span className="text-sm text-white/70">{label}</span>
      <span className="h-2.5 w-2.5 rounded-full bg-white/25" />
    </div>
  );
}

function PricingCards() {
  return (
    <section>
      <div className="text-left">
        <h3 className="text-4xl font-semibold tracking-tight">Pricing</h3>
        <p className="mt-3 max-w-2xl text-white/70">
          All plans include unlimited users & workflows and every integration.
          Pricing based on monthly workflow executions, regardless of complexity.
        </p>
      </div>

      <div className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {plans.map((p) => (
          <Card
            key={p.name}
            className={[
              glass,
              "rounded-2xl",
              p.highlight ? "ring-1 ring-white/15" : "",
            ].join(" ")}
          >
            <CardHeader>
              <CardTitle className="text-lg text-white/90">{p.name}</CardTitle>
              <CardDescription className="text-white/60">
                {p.name === "Starter" && "Great for getting started and seeing the power of n8n."}
                {p.name === "Pro" && "For solo builders and small teams running workflows in production."}
                {p.name === "Business" && "For companies with < 100 employees needing collaboration and scale."}
                {p.name === "Enterprise" && "For organisations with strict compliance and governance needs."}
              </CardDescription>
            </CardHeader>

            <CardContent className="space-y-4">
              <div>
                <div className="text-3xl font-semibold">{p.price}</div>
                {p.billed ? <div className="text-sm text-white/60">{p.billed}</div> : null}
              </div>

              <div className="rounded-xl border border-white/10 bg-white/5 p-3 text-sm text-white/70">
                <div className="font-medium text-white/85">{p.executions}</div>
                <div className="text-white/55">with unlimited steps</div>
              </div>

              <Button
                variant={p.buttonVariant === "secondary" ? "secondary" : "default"}
                className={
                  p.buttonVariant === "secondary"
                    ? "w-full bg-indigo-500/90 text-white hover:bg-indigo-500"
                    : "w-full bg-indigo-500/90 text-white hover:bg-indigo-500"
                }
              >
                {p.buttonLabel}
              </Button>

              <div className="flex items-center gap-2 text-sm text-white/65">
                <span className="h-2 w-2 rounded-full bg-white/40" />
                {p.hosting}
              </div>

              <Separator className="bg-white/10" />

              <div className="text-sm text-white/75">
                <div className="mb-3 font-medium text-white/80">{p.includesHeading}</div>
                <ul className="space-y-2">
                  {p.features.map((f) => (
                    <li key={f} className="flex gap-2">
                      <Check className="mt-0.5 h-4 w-4 text-white/50" />
                      <span className="leading-relaxed">{f}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
}

function TemplatesSection() {
  return (
    <section>
      <div className="text-center">
        <p className="text-sm text-white/60">More CRM & marketing automation workflow examples</p>
        <h3 className="mt-3 text-4xl font-semibold tracking-tight text-white/90">
          Ready to use templates
        </h3>
        <div className="mt-6">
          <Button className="bg-indigo-500/90 text-white hover:bg-indigo-500">
            Browse All Templates
          </Button>
        </div>
      </div>

      <div className="mt-10 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {templates.map((t) => (
          <Card key={t.title} className={`${glass} rounded-2xl`}>
            <CardHeader className="space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex gap-2">
                  {t.tags.slice(0, 2).map((tag) => (
                    <Badge
                      key={tag}
                      className="bg-white/5 text-white/70 hover:bg-white/5"
                    >
                      {tag}
                    </Badge>
                  ))}
                </div>
                <Badge className="bg-white/5 text-white/70 hover:bg-white/5">
                  {t.meta}
                </Badge>
              </div>
              <CardTitle className="text-lg text-white/90">{t.title}</CardTitle>
            </CardHeader>

            <CardFooter className="justify-between">
              <div className="text-sm text-white/55">Template</div>
              <Button variant="secondary" className="bg-white/10 text-white hover:bg-white/15">
                Use template
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>
    </section>
  );
}

function HowItWorksCards() {
  return (
    <section>
      <div className="text-center">
        <p className="text-sm font-medium text-orange-300">How it works</p>
        <h3 className="mt-3 text-5xl font-semibold tracking-tight">
          Connect. <span className="text-white/60">Customize.</span> Conquer.
        </h3>
        <p className="mx-auto mt-4 max-w-2xl text-white/65">
          Choose hosted or self-hosted. Build workflows the same way you write great code:
          iterate in small chunks and ship with confidence.
        </p>
      </div>

      <div className="mt-10 grid gap-4 md:grid-cols-3">
        {howItWorks.map((h) => (
          <Card key={h.title} className={`${glass} rounded-2xl`}>
            <CardHeader>
              <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-white/5">
                {h.icon}
              </div>
              <CardTitle className="mt-3 text-xl text-white/90">{h.title}</CardTitle>
              <CardDescription className="text-white/60">{h.desc}</CardDescription>
            </CardHeader>
            <CardContent />
          </Card>
        ))}
      </div>
    </section>
  );
}

function BigCTA() {
  return (
    <section>
      <Card className={`${glass} rounded-2xl overflow-hidden`}>
        <CardContent className="p-8 md:p-12">
          <div className="mx-auto max-w-3xl text-center">
            <h4 className="text-4xl font-semibold tracking-tight text-white/90">
              There’s nothing you can’t automate with n8n
            </h4>
            <p className="mt-4 text-white/65">
              Our customer’s words, not ours. Skeptical? Try it out and see for yourself.
            </p>
            <div className="mt-7 flex flex-wrap justify-center gap-3">
              <Button className="bg-orange-500 text-white hover:bg-orange-500/90">
                Start building
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
              <Button variant="secondary" className="bg-white/10 text-white hover:bg-white/15">
                Contact sales
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </section>
  );
}
