"use client";

import * as React from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

type HeroSplitProps = {
  eyebrow?: string;
  title: string;
  description?: string;
  primaryCta?: { label: string; href?: string; onClick?: () => void };
  secondaryCta?: { label: string; href?: string; onClick?: () => void };
  image?: { src: string; alt: string };
  imageCardTitle?: string;
};

export function SectionShell({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <section
      className={cn(
        "relative w-full overflow-hidden bg-[#06040a] text-white",
        className
      )}
    >
      {/* subtle gradient wash */}
      <div className="pointer-events-none absolute inset-0 opacity-70">
        <div className="absolute -top-32 left-0 h-[520px] w-[520px] rounded-full bg-[radial-gradient(circle_at_center,rgba(255,90,0,0.20),transparent_60%)] blur-2xl" />
        <div className="absolute -bottom-40 right-0 h-[620px] w-[620px] rounded-full bg-[radial-gradient(circle_at_center,rgba(102,78,255,0.24),transparent_60%)] blur-2xl" />
      </div>

      <div className="relative mx-auto w-full max-w-6xl px-4 py-16 md:px-6">
        {children}
      </div>
    </section>
  );
}

export function GlassCard({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <Card
      className={cn(
        "border-white/10 bg-white/[0.04] backdrop-blur-xl",
        "shadow-[0_0_0_1px_rgba(255,255,255,0.06),0_30px_80px_rgba(0,0,0,0.55)]",
        "rounded-2xl",
        className
      )}
    >
      {children}
    </Card>
  );
}

export function HeroSplitCard({
  eyebrow,
  title,
  description,
  primaryCta,
  secondaryCta,
  image,
  imageCardTitle,
}: HeroSplitProps) {
  return (
    <div className="grid items-center gap-10 md:grid-cols-2">
      <div>
        {eyebrow ? (
          <div className="mb-3 text-sm font-semibold tracking-wide text-orange-400">
            {eyebrow}
          </div>
        ) : null}

        <h2 className="text-4xl font-semibold leading-tight md:text-5xl">
          {title}
        </h2>

        {description ? (
          <p className="mt-4 max-w-xl text-base leading-7 text-white/70">
            {description}
          </p>
        ) : null}

        <div className="mt-7 flex flex-wrap items-center gap-3">
          {primaryCta ? (
            <Button
              className="rounded-xl bg-gradient-to-r from-orange-500 to-red-600 text-white hover:opacity-95"
              onClick={primaryCta.onClick}
              asChild={!!primaryCta.href}
            >
              {primaryCta.href ? (
                <a href={primaryCta.href}>{primaryCta.label}</a>
              ) : (
                <span>{primaryCta.label}</span>
              )}
            </Button>
          ) : null}

          {secondaryCta ? (
            <Button
              variant="secondary"
              className="rounded-xl bg-white/10 text-white hover:bg-white/15"
              onClick={secondaryCta.onClick}
              asChild={!!secondaryCta.href}
            >
              {secondaryCta.href ? (
                <a href={secondaryCta.href}>{secondaryCta.label}</a>
              ) : (
                <span>{secondaryCta.label}</span>
              )}
            </Button>
          ) : null}
        </div>
      </div>

      <GlassCard className="p-4">
        {imageCardTitle ? (
          <div className="mb-3 text-sm font-medium text-white/70">
            {imageCardTitle}
          </div>
        ) : null}

        <div className="relative aspect-[16/9] w-full overflow-hidden rounded-xl bg-white/[0.04]">
          {image?.src ? (
            <Image
              src={image.src}
              alt={image.alt}
              fill
              className="object-contain"
              priority={false}
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center text-sm text-white/50">
              Replace with workflow screenshot
            </div>
          )}
        </div>
      </GlassCard>
    </div>
  );
}

export function ThreeStepCards({
  eyebrow = "How it works",
  title = "Connect. Customize. Conquer.",
  subtitle = "Choose hosted Cloud or self-host with a one-line command. Build workflows in minutes.",
  steps = [
    {
      title: "Pull in data",
      description:
        "Set up triggers for app events or specific times to fetch data across your stack.",
      imageSrc: "",
    },
    {
      title: "Set up steps",
      description:
        "Use nodes to create, read, and update the data you care about—without boilerplate.",
      imageSrc: "",
    },
    {
      title: "Save time — every day",
      description:
        "From monthly syncs to millions of executions, your workflow does the heavy lifting.",
      imageSrc: "",
    },
  ],
}: {
  eyebrow?: string;
  title?: string;
  subtitle?: string;
  steps?: { title: string; description: string; imageSrc?: string }[];
}) {
  return (
    <div>
      <div className="text-center">
        <div className="text-sm font-semibold text-orange-400">{eyebrow}</div>
        <h3 className="mt-3 text-4xl font-semibold md:text-5xl">{title}</h3>
        <p className="mx-auto mt-4 max-w-2xl text-white/70">{subtitle}</p>
      </div>

      <div className="mt-10 grid gap-6 md:grid-cols-3">
        {steps.map((s) => (
          <GlassCard key={s.title} className="overflow-hidden">
            <div className="p-4">
              <div className="relative aspect-[16/9] overflow-hidden rounded-xl bg-white/[0.04]">
                {s.imageSrc ? (
                  <Image
                    src={s.imageSrc}
                    alt={s.title}
                    fill
                    className="object-cover"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center text-sm text-white/50">
                    Add step illustration
                  </div>
                )}
              </div>
            </div>
            <CardHeader className="pt-0">
              <CardTitle className="text-xl">{s.title}</CardTitle>
            </CardHeader>
            <CardContent className="pb-6 text-sm leading-6 text-white/70">
              {s.description}
            </CardContent>
          </GlassCard>
        ))}
      </div>
    </div>
  );
}

export function PricingCardsN8nStyle({
  title = "Pricing",
  subtitle = "All plans include unlimited users & workflows and every integration. Pricing is based on monthly workflow executions.",
}: {
  title?: string;
  subtitle?: string;
}) {
  const plans = [
    {
      name: "Starter",
      blurb: "Great for getting started and seeing the power of flowwhip.",
      price: "$20",
      period: "/mo, billed annually",
      executions: "2.5k",
      cta: "Start free trial",
      ctaTone: "primary" as const,
      includes: [
        "1 shared project",
        "5 concurrent executions",
        "Unlimited users",
        "50 AI Workflow Builder credits",
        "Forum support",
      ],
      badge: "Hosted by flowwhip",
    },
    {
      name: "Pro",
      blurb: "For solo builders and small teams running workflows in production.",
      price: "$50",
      period: "/mo, billed annually",
      executions: "10k",
      cta: "Start free trial",
      ctaTone: "primary" as const,
      includes: [
        "3 shared projects",
        "20 concurrent executions",
        "7 days of insights",
        "150 AI Workflow Builder credits",
        "Admin roles",
        "Global variables",
        "Workflow history",
        "Execution search",
      ],
      badge: "Hosted by flowwhip",
    },
    {
      name: "Business",
      blurb: "For companies with < 100 employees needing collaboration and scale.",
      price: "$800",
      period: "/mo, billed annually",
      executions: "40k",
      cta: "Start free trial",
      ctaTone: "primary" as const,
      includes: [
        "6 shared projects",
        "SSO, SAML and LDAP",
        "30 days of insights",
        "AI Workflow Builder coming soon",
        "Different environments",
        "Scaling options",
        "Version control using Git",
        "Forum support",
      ],
      badge: "Self-hosted",
    },
    {
      name: "Enterprise",
      blurb: "For organizations with strict compliance and governance needs.",
      price: "Contact us",
      period: "",
      executions: "Custom",
      cta: "Contact sales",
      ctaTone: "secondary" as const,
      includes: [
        "Unlimited shared projects",
        "200+ concurrent executions",
        "365 days of insights",
        "External secret store integration",
        "Log streaming",
        "Extended data retention",
        "Dedicated support with SLA",
        "Invoice billing",
      ],
      badge: "Hosted or Self-hosted",
    },
  ];

  return (
    <div>
      <div>
        <h3 className="text-4xl font-semibold md:text-5xl">{title}</h3>
        <p className="mt-3 max-w-3xl text-white/70">{subtitle}</p>

        <div className="mt-6 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-2 text-xs text-white/70">
          <span>Monthly</span>
          <span className="h-4 w-8 rounded-full bg-white/10" />
          <span>Annually (Save 17%)</span>
        </div>
      </div>

      <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {plans.map((p) => (
          <GlassCard key={p.name} className="p-5">
            <div className="flex items-start justify-between gap-3">
              <div>
                <div className="text-xl font-semibold">{p.name}</div>
                <div className="mt-1 text-sm text-white/65">{p.blurb}</div>
              </div>
              <Badge className="border-white/10 bg-white/5 text-white/80">
                {p.badge}
              </Badge>
            </div>

            <div className="mt-5">
              <div className="text-4xl font-semibold">{p.price}</div>
              {p.period ? (
                <div className="mt-1 text-sm text-white/60">{p.period}</div>
              ) : null}
            </div>

            <div className="mt-5 rounded-xl border border-white/10 bg-white/5 px-4 py-3">
              <div className="text-lg font-semibold">{p.executions}</div>
              <div className="text-xs text-white/60">
                workflow executions with unlimited steps
              </div>
            </div>

            <div className="mt-4">
              {p.ctaTone === "primary" ? (
                <Button className="w-full rounded-xl bg-gradient-to-r from-[#267dff] to-[#7b35ff] hover:opacity-95">
                  {p.cta}
                </Button>
              ) : (
                <Button
                  variant="secondary"
                  className="w-full rounded-xl bg-gradient-to-r from-[#267dff] to-[#7b35ff] text-white hover:opacity-95"
                >
                  {p.cta}
                </Button>
              )}
              <div className="mt-2 text-center text-[11px] text-white/50">
                No credit card required
              </div>
            </div>

            <div className="mt-5 border-t border-white/10 pt-4">
              <div className="text-xs font-semibold text-white/70">
                This plan includes:
              </div>
              <ul className="mt-3 space-y-2 text-sm text-white/70">
                {p.includes.map((x) => (
                  <li key={x} className="flex gap-2">
                    <span className="mt-[6px] h-1.5 w-1.5 rounded-full bg-white/40" />
                    <span className="leading-6">{x}</span>
                  </li>
                ))}
              </ul>
            </div>
          </GlassCard>
        ))}
      </div>
    </div>
  );
}

export function UseCasesTabs({
  title = "How teams integrate with flowwhip",
  tabs = [
    {
      key: "complex",
      label: "Complex systems at your fingertips",
      bullets: [
        "Build advanced integration add-ons yourself—without paying extra.",
        "Orchestrate all your apps into one custom automation.",
      ],
      imageSrc: "",
    },
    {
      key: "features",
      label: "Unlock additional features",
      bullets: [
        "Ship features faster with reusable workflows and integrations.",
        "Add guardrails, validations, and automation logic at the edge.",
      ],
      imageSrc: "",
    },
    {
      key: "path",
      label: "You define the path, flowwhip will follow",
      bullets: [
        "Handle branching, retries, and fallbacks reliably.",
        "Scale from prototypes to production with confidence.",
      ],
      imageSrc: "",
    },
  ],
}: {
  title?: string;
  tabs?: {
    key: string;
    label: string;
    bullets: string[];
    imageSrc?: string;
  }[];
}) {
  return (
    <div>
      <div className="text-center">
        <div className="text-sm font-semibold text-orange-400">Common use cases</div>
        <h3 className="mt-3 text-4xl font-semibold md:text-5xl">{title}</h3>
      </div>

      <Tabs defaultValue={tabs[0]?.key} className="mt-10">
        <TabsList className="mx-auto grid w-full max-w-4xl grid-cols-3 rounded-2xl bg-white/5 p-1">
          {tabs.map((t) => (
            <TabsTrigger
              key={t.key}
              value={t.key}
              className="rounded-xl data-[state=active]:bg-white/10 data-[state=active]:text-white"
            >
              {t.label}
            </TabsTrigger>
          ))}
        </TabsList>

        {tabs.map((t) => (
          <TabsContent key={t.key} value={t.key} className="mt-8">
            <div className="grid items-center gap-8 md:grid-cols-2">
              <div className="space-y-3">
                <ul className="space-y-3 text-white/75">
                  {t.bullets.map((b) => (
                    <li key={b} className="flex gap-3">
                      <span className="mt-[7px] h-2 w-2 rounded-full bg-white/40" />
                      <span className="leading-7">{b}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <GlassCard className="p-4">
                <div className="relative aspect-[16/9] overflow-hidden rounded-xl bg-white/[0.04]">
                  {t.imageSrc ? (
                    <Image
                      src={t.imageSrc}
                      alt={t.label}
                      fill
                      className="object-contain"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center text-sm text-white/50">
                      Add workflow screenshot
                    </div>
                  )}
                </div>
              </GlassCard>
            </div>
          </TabsContent>
        ))}
      </Tabs>
    </div>
  );
}

export function TemplateCardsGrid({
  title = "Ready to use templates",
  ctaLabel = "Browse All Templates",
  cards = [
    {
      title: "Validate email of new contacts in Mautic",
      tags: ["HubSpot", "Slack", "Webhook", "+3"],
      author: "Harshil Agrawal",
    },
    {
      title: "Update HubSpot when a new invoice is registered in Stripe",
      tags: ["Stripe", "HubSpot", "Webhook", "+2"],
      author: "CustomJS",
    },
    {
      title: "Capture leads in HubSpot from Typeform",
      tags: ["Typeform", "HubSpot", "Webhook", "+3"],
      author: "Giulio",
    },
  ],
}: {
  title?: string;
  ctaLabel?: string;
  cards?: { title: string; tags: string[]; author: string }[];
}) {
  return (
    <div className="text-center">
      <h3 className="text-4xl font-semibold md:text-5xl">{title}</h3>

      <div className="mt-6">
        <Button className="rounded-xl bg-gradient-to-r from-[#267dff] to-[#7b35ff] hover:opacity-95">
          {ctaLabel}
        </Button>
      </div>

      <div className="mt-10 grid gap-6 md:grid-cols-3">
        {cards.map((c) => (
          <GlassCard key={c.title} className="p-5 text-left">
            <div className="flex flex-wrap gap-2">
              {c.tags.map((t) => (
                <span
                  key={t}
                  className="rounded-lg bg-white/5 px-2.5 py-1 text-xs text-white/70"
                >
                  {t}
                </span>
              ))}
            </div>

            <div className="mt-4 text-lg font-semibold leading-7">
              {c.title}
            </div>

            <div className="mt-6 flex items-center gap-3 text-sm text-white/65">
              <div className="h-7 w-7 rounded-full bg-white/10" />
              <span>{c.author}</span>
            </div>
          </GlassCard>
        ))}
      </div>
    </div>
  );
}

export function BigCtaBanner({
  title,
  primary = { label: "Get started" },
  secondary = { label: "Contact Sales" },
}: {
  title: string;
  primary?: { label: string; href?: string; onClick?: () => void };
  secondary?: { label: string; href?: string; onClick?: () => void };
}) {
  return (
    <GlassCard className="mx-auto max-w-5xl overflow-hidden p-0">
      <div className="relative p-10 text-center md:p-14">
        <div className="pointer-events-none absolute inset-0 opacity-70">
          <div className="absolute left-10 top-10 h-56 w-56 rounded-full bg-[radial-gradient(circle_at_center,rgba(255,90,0,0.20),transparent_60%)] blur-2xl" />
          <div className="absolute bottom-10 right-10 h-64 w-64 rounded-full bg-[radial-gradient(circle_at_center,rgba(102,78,255,0.25),transparent_60%)] blur-2xl" />
        </div>

        <div className="relative">
          <h3 className="text-3xl font-semibold leading-snug md:text-4xl">
            {title}
          </h3>

          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <Button
              className="rounded-xl bg-gradient-to-r from-[#267dff] to-[#7b35ff] hover:opacity-95"
              onClick={primary.onClick}
              asChild={!!primary.href}
            >
              {primary.href ? (
                <a href={primary.href}>{primary.label}</a>
              ) : (
                <span>{primary.label}</span>
              )}
            </Button>

            <Button
              variant="secondary"
              className="rounded-xl bg-white/10 text-white hover:bg-white/15"
              onClick={secondary.onClick}
              asChild={!!secondary.href}
            >
              {secondary.href ? (
                <a href={secondary.href}>{secondary.label}</a>
              ) : (
                <span>{secondary.label}</span>
              )}
            </Button>
          </div>
        </div>
      </div>
    </GlassCard>
  );
}

export function PunchlineCta({
  title = "There’s nothing you can’t automate with flowwhip",
  subtitle = "Our customer’s words, not ours.",
  linkText = "Try it out",
  buttonText = "Start building",
}: {
  title?: string;
  subtitle?: string;
  linkText?: string;
  buttonText?: string;
}) {
  return (
    <GlassCard className="mx-auto max-w-6xl p-0">
      <div className="p-12 text-center md:p-16">
        <h3 className="text-3xl font-semibold md:text-5xl">{title}</h3>
        <p className="mt-4 text-white/70">{subtitle}</p>

        <p className="mt-3 text-sm text-white/65">
          Skeptical?{" "}
          <span className="rounded-md bg-white/10 px-2 py-1 text-white">
            {linkText}
          </span>
          , and see for yourself.
        </p>

        <div className="mt-8">
          <Button className="rounded-xl bg-gradient-to-r from-orange-500 to-red-600 px-8 hover:opacity-95">
            {buttonText}
          </Button>
        </div>
      </div>
    </GlassCard>
  );
}

export function FaqAccordion({
  title = "FAQ about CRM automation",
  items = [
    {
      q: "What is CRM automation?",
      a: "CRM automation uses workflows to reduce manual work—capturing leads, updating contacts, syncing tools, routing deals, and triggering follow-ups automatically.",
    },
    {
      q: "What tasks can be automated in CRM?",
      a: "Lead capture, enrichment, scoring, routing, follow-ups, invoice + payment updates, notifications, deduplication, and reporting—plus any custom logic your team needs.",
    },
    {
      q: "Can I integrate my CRM with other tools?",
      a: "Yes. You can connect CRMs to email, Slack, forms, databases, warehouses, and custom APIs through HTTP/webhooks.",
    },
    {
      q: "How do I get started with CRM automation?",
      a: "Pick a template, connect your accounts, and turn it into your workflow. Start small (one trigger + one action), then expand.",
    },
  ],
}: {
  title?: string;
  items?: { q: string; a: string }[];
}) {
  return (
    <div className="grid gap-10 md:grid-cols-2 md:items-start">
      <div>
        <Badge className="border-white/10 bg-white/5 text-white/80">FAQs</Badge>
        <h3 className="mt-4 text-4xl font-semibold leading-tight md:text-5xl">
          {title}
        </h3>
      </div>

      <GlassCard className="p-2">
        <Accordion type="single" collapsible className="w-full">
          {items.map((it) => (
            <AccordionItem
              key={it.q}
              value={it.q}
              className="border-white/10 px-3"
            >
              <AccordionTrigger className="text-left text-white">
                {it.q}
              </AccordionTrigger>
              <AccordionContent className="text-white/70">
                {it.a}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </GlassCard>
    </div>
  );
}
