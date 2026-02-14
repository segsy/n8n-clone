// components/nav/TemplatesMegaMenu.tsx
"use client";

import * as React from "react";
import Link from "next/link";
import * as Popover from "@radix-ui/react-popover";
import {
  ChevronDown,
  Search,
  Sparkles,
  GraduationCap,
  Flame,
  Grid3X3,
  BadgeCheck,
  ArrowRight,
} from "lucide-react";

type Chip = { label: string; href: string; icon?: React.ReactNode };
type TemplateCard = {
  title: string;
  href: string;
  icons?: React.ReactNode[];
  plusCount?: number;
  author: { name: string; href: string; verified?: boolean; avatarLetter?: string };
};

const cn = (...classes: Array<string | false | null | undefined>) =>
  classes.filter(Boolean).join(" ");

// ✅ Align URLs to /features/*
const routes = {
  templatesHome: "/features/templates",
  templatesTrending: "/features/templates/trending",
  templatesNewcomer: "/features/templates/newcomer",
  templatesFeatured: "/features/templates/featured",
  templatesRecent: "/features/templates/recent",
  templatesCreators: "/features/templates/creators",
  templatesBecomeCreator: "/features/templates/become-a-creator",
  category: (slug: string) => `/features/templates/categories/${slug}`,
  stack: (slug: string) => `/features/templates/stack/${slug}`,
};

const categoryChips: Chip[] = [
  { label: "AI", href: routes.category("ai") },
  { label: "Sales", href: routes.category("sales") },
  { label: "IT Ops", href: routes.category("it-ops") },
  { label: "Marketing", href: routes.category("marketing") },
  { label: "Document Ops", href: routes.category("document-ops") },
  { label: "Other", href: routes.category("other") },
  { label: "Support", href: routes.category("support") },
];

const stackChips: Chip[] = [
  { label: "Google Sheets", href: routes.stack("google-sheets") },
  { label: "OpenAI", href: routes.stack("openai") },
  { label: "Telegram", href: routes.stack("telegram") },
  { label: "Gmail", href: routes.stack("gmail") },
  { label: "MySQL", href: routes.stack("mysql") },
  { label: "Postgres", href: routes.stack("postgres") },
  { label: "Discord", href: routes.stack("discord") },
  { label: "Google Drive", href: routes.stack("google-drive") },
  { label: "Slack", href: routes.stack("slack") },
  { label: "Notion", href: routes.stack("notion") },
  { label: "Microsoft Outlook", href: routes.stack("outlook") },
];

const newcomerEssentials: TemplateCard[] = [
  {
    title: "Build your first AI agent",
    href: `${routes.templatesNewcomer}?t=first-ai-agent`,
    icons: [<span key="i1" className="h-9 w-9 rounded-xl bg-white/5" />],
    plusCount: 2,
    author: { name: "Lucas Peyrin", href: `${routes.templatesCreators}?q=lucas-peyrin`, verified: true, avatarLetter: "L" },
  },
  {
    title: "Personal life manager with Telegram, Google services & voice-enabled AI",
    href: `${routes.templatesNewcomer}?t=personal-life-manager`,
    icons: [<span key="i1" className="h-9 w-9 rounded-xl bg-white/5" />],
    plusCount: 6,
    author: { name: "Derek Cheung", href: `${routes.templatesCreators}?q=derek-cheung`, verified: true, avatarLetter: "D" },
  },
];

const trendingTemplates: TemplateCard[] = [
  {
    title: "Learn Code Node (JavaScript) with an Interactive Hands-On Tutorial",
    href: `${routes.templatesTrending}?t=learn-code-node`,
    plusCount: 2,
    author: { name: "Lucas Peyrin", href: `${routes.templatesCreators}?q=lucas-peyrin`, verified: true, avatarLetter: "L" },
  },
  {
    title: "Chat with a database using AI",
    href: `${routes.templatesTrending}?t=chat-with-db`,
    plusCount: 1,
    author: { name: "David Roberts", href: `${routes.templatesCreators}?q=david-roberts`, verified: true, avatarLetter: "D" },
  },
];

const featuredTemplates: TemplateCard[] = [
  {
    title: "Generate short-form clips from YouTube videos with GPT-4o, Grok & Airtable",
    href: `${routes.templatesFeatured}?t=short-form-clips`,
    plusCount: 12,
    author: { name: "Jordan", href: `${routes.templatesCreators}?q=jordan`, verified: true, avatarLetter: "J" },
  },
  {
    title: "Analyze Facebook Ads & send insights to Google Sheets with Gemini AI",
    href: `${routes.templatesFeatured}?t=fb-ads-insights`,
    plusCount: 13,
    author: { name: "JJ Tham", href: `${routes.templatesCreators}?q=jj-tham`, verified: true, avatarLetter: "J" },
  },
];

const recentlyAdded: TemplateCard[] = [
  {
    title: "Capture and schedule HVAC leads with OpenAI, Google Sheets, Slack and SMS",
    href: `${routes.templatesRecent}?t=hvac-leads`,
    plusCount: 10,
    author: { name: "Hyrum Hurst", href: `${routes.templatesCreators}?q=hyrum-hurst`, verified: true, avatarLetter: "H" },
  },
  {
    title: "Analyze legal contracts with GPT-4.1 and manage cases in Google Sheets and Slack",
    href: `${routes.templatesRecent}?t=legal-contracts`,
    plusCount: 11,
    author: { name: "Hyrum Hurst", href: `${routes.templatesCreators}?q=hyrum-hurst`, verified: true, avatarLetter: "H" },
  },
];

const verifiedCreators = [
  { name: "Luis Hernandez", href: `${routes.templatesCreators}?q=luis-hernandez`, count: "4 workflow templates", initial: "L" },
  { name: "Malik Hashir", href: `${routes.templatesCreators}?q=malik-hashir`, count: "30 workflow templates", initial: "M" },
];

function ChipLink({ label, href, icon }: Chip) {
  return (
    <Link
      href={href}
      className={cn(
        "inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1.5 text-sm text-white/80",
        "hover:bg-white/[0.06] hover:text-white transition"
      )}
    >
      {icon}
      <span>{label}</span>
    </Link>
  );
}

function TemplateCardUI({ t }: { t: TemplateCard }) {
  return (
    <Link
      href={t.href}
      className={cn(
        "group block rounded-3xl border border-white/10 bg-white/[0.03] p-5",
        "hover:bg-white/[0.05] transition"
      )}
    >
      <div className="flex items-center gap-2">
        <div className="flex items-center gap-2">
          {(t.icons ?? []).map((node, idx) => (
            <span
              key={idx}
              className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-white/5 ring-1 ring-white/10"
            >
              {node}
            </span>
          ))}
          {t.plusCount ? (
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-white/5 ring-1 ring-white/10 text-white/70">
              +{t.plusCount}
            </span>
          ) : null}
        </div>
      </div>

      <h4 className="mt-4 text-lg leading-snug text-white/90 group-hover:text-white">
        {t.title}
      </h4>

      <div className="mt-4 flex items-center gap-3">
        <div className="h-9 w-9 rounded-full bg-white/10 ring-1 ring-white/10 grid place-items-center text-white/80 text-sm">
          {t.author.avatarLetter ?? t.author.name.slice(0, 1)}
        </div>

        <div className="flex items-center gap-2 text-sm text-white/70">
          <span>{t.author.name}</span>
          {t.author.verified ? (
            <span className="inline-flex items-center gap-1 rounded-full bg-orange-500/20 px-2 py-0.5 text-orange-200 ring-1 ring-orange-500/30">
              <BadgeCheck className="h-3.5 w-3.5" />
              Verified
            </span>
          ) : null}
        </div>
      </div>
    </Link>
  );
}

export function TemplatesMegaMenu() {
  const [open, setOpen] = React.useState(false);

  return (
    <Popover.Root open={open} onOpenChange={setOpen}>
      <Popover.Trigger asChild>
        <button
          type="button"
          className={cn(
            "inline-flex items-center gap-2 rounded-full px-3 py-2 text-sm font-medium text-white/80",
            "hover:text-white hover:bg-white/5 transition",
            "focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-400/60"
          )}
          aria-label="Open Templates menu"
        >
          Templates
          <ChevronDown className={cn("h-4 w-4 transition", open && "rotate-180")} />
        </button>
      </Popover.Trigger>

      <Popover.Portal>
        <Popover.Content
          align="start"
          sideOffset={12}
          className={cn(
            "z-50 w-[min(1100px,calc(100vw-24px))] rounded-[28px] border border-white/10",
            "bg-gradient-to-b from-[#0B0711] via-[#140A24] to-[#07050C]",
            "shadow-[0_20px_80px_-25px_rgba(0,0,0,0.8)]",
            "p-5 md:p-6"
          )}
        >
          {/* Top: headline + search + category chips */}
          <div className="grid gap-5 md:grid-cols-[1.3fr_1fr]">
            <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-5 md:p-6">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-3xl md:text-4xl font-semibold tracking-tight text-white/90">
                    Workflow <span className="text-white/50">Templates</span>
                  </p>
                  <p className="mt-2 text-white/60">
                    Search apps, roles, use-cases and discover ready-to-run flows.
                  </p>
                </div>

                <Link
                  href={routes.templatesHome}
                  className="hidden md:inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3 py-2 text-sm text-white/80 hover:bg-white/[0.06] hover:text-white transition"
                >
                  Browse all <ArrowRight className="h-4 w-4" />
                </Link>
              </div>

              <div className="mt-5">
                <div className="relative">
                  <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-white/40" />
                  <input
                    placeholder="Search apps, roles, usecases..."
                    className={cn(
                      "w-full rounded-2xl border border-white/10 bg-white/[0.03] pl-10 pr-3 py-3",
                      "text-white/80 placeholder:text-white/35 outline-none",
                      "focus:border-white/20 focus:bg-white/[0.05]"
                    )}
                  />
                </div>

                <div className="mt-4 flex flex-wrap gap-2">
                  {categoryChips.map((c) => (
                    <ChipLink key={c.href} {...c} />
                  ))}
                </div>
              </div>
            </div>

            {/* Right: quick links cards */}
            <div className="grid gap-3">
              <QuickLinkCard
                title="Newcomer essentials"
                subtitle="Learn by doing"
                href={routes.templatesNewcomer}
                icon={<GraduationCap className="h-4 w-4" />}
              />
              <QuickLinkCard
                title="Trending templates"
                subtitle="What people use now"
                href={routes.templatesTrending}
                icon={<Flame className="h-4 w-4" />}
              />
              <QuickLinkCard
                title="Browse by category"
                subtitle="Find by team or role"
                href={routes.templatesHome}
                icon={<Grid3X3 className="h-4 w-4" />}
              />
              <QuickLinkCard
                title="Featured templates"
                subtitle="Curated picks"
                href={routes.templatesFeatured}
                icon={<Sparkles className="h-4 w-4" />}
              />
            </div>
          </div>

          {/* Sections: templates */}
          <div className="mt-6 grid gap-6 lg:grid-cols-3">
            <Section title="Newcomer essentials" href={routes.templatesNewcomer}>
              <div className="grid gap-3">
                {newcomerEssentials.map((t) => (
                  <TemplateCardUI key={t.href} t={t} />
                ))}
              </div>
            </Section>

            <Section title="Trending" href={routes.templatesTrending}>
              <div className="grid gap-3">
                {trendingTemplates.map((t) => (
                  <TemplateCardUI key={t.href} t={t} />
                ))}
              </div>
            </Section>

            <Section title="Recently added" href={routes.templatesRecent}>
              <div className="grid gap-3">
                {recentlyAdded.map((t) => (
                  <TemplateCardUI key={t.href} t={t} />
                ))}
              </div>
            </Section>
          </div>

          {/* Need inspiration stack */}
          <div className="mt-6 rounded-3xl border border-white/10 bg-white/[0.03] p-5 md:p-6">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-2xl font-semibold text-white/90">
                  Need inspiration? <span className="text-white/50">What’s in your stack?</span>
                </p>
                <p className="mt-1 text-white/60">
                  Jump straight into templates that use the tools you already love.
                </p>
              </div>

              <Link
                href={routes.templatesHome}
                className="hidden md:inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3 py-2 text-sm text-white/80 hover:bg-white/[0.06] hover:text-white transition"
              >
                Show more apps <ChevronDown className="h-4 w-4" />
              </Link>
            </div>

            <div className="mt-4 flex flex-wrap gap-2">
              {stackChips.map((c) => (
                <ChipLink key={c.href} {...c} />
              ))}
            </div>

            <Link
              href={routes.templatesHome}
              className="mt-4 inline-flex items-center gap-2 text-sm text-white/70 hover:text-white transition"
            >
              Show more apps <ChevronDown className="h-4 w-4" />
            </Link>
          </div>

          {/* Verified creators + Become a creator */}
          <div className="mt-6 grid gap-4 lg:grid-cols-3">
            <div className="lg:col-span-2 rounded-3xl border border-white/10 bg-white/[0.03] p-5 md:p-6">
              <p className="text-2xl font-semibold text-white/90">
                Verified <span className="text-white/50">Creators</span>
              </p>

              <div className="mt-4 grid gap-3 md:grid-cols-2">
                {verifiedCreators.map((c) => (
                  <Link
                    key={c.href}
                    href={c.href}
                    className={cn(
                      "flex items-center justify-between gap-4 rounded-3xl border border-white/10 bg-white/[0.03] p-4",
                      "hover:bg-white/[0.05] transition"
                    )}
                  >
                    <div>
                      <div className="flex items-center gap-2">
                        <p className="text-lg font-semibold text-white/90">{c.name}</p>
                        <span className="inline-flex h-6 items-center justify-center rounded-full bg-orange-500/20 px-2 text-orange-200 ring-1 ring-orange-500/30">
                          <BadgeCheck className="mr-1 h-3.5 w-3.5" />
                          Verified
                        </span>
                      </div>
                      <p className="mt-1 text-white/60">{c.count}</p>
                    </div>

                    <div className="h-16 w-16 rounded-3xl bg-white/10 ring-1 ring-white/10 grid place-items-center text-white/80 text-xl">
                      {c.initial}
                    </div>
                  </Link>
                ))}
              </div>
            </div>

            <Link
              href={routes.templatesBecomeCreator}
              className={cn(
                "rounded-3xl border border-white/10 bg-white/[0.03] p-5 md:p-6",
                "hover:bg-white/[0.05] transition"
              )}
            >
              <p className="text-2xl font-semibold text-white/90">Become a creator</p>
              <p className="mt-2 text-white/60">
                Submit your template, get featured, and earn via our affiliates program.
              </p>

              <div className="mt-6 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 text-white/80 hover:bg-white/[0.06] hover:text-white transition">
                Submit a template <ArrowRight className="h-4 w-4" />
              </div>
            </Link>
          </div>

          <Popover.Arrow className="fill-white/10" />
        </Popover.Content>
      </Popover.Portal>
    </Popover.Root>
  );
}

function Section({
  title,
  href,
  children,
}: {
  title: string;
  href: string;
  children: React.ReactNode;
}) {
  return (
    <div className="rounded-3xl border border-white/10 bg-white/[0.02] p-4 md:p-5">
      <div className="flex items-center justify-between">
        <p className="text-white/80 font-semibold">{title}</p>
        <Link href={href} className="text-sm text-white/60 hover:text-white transition">
          View all
        </Link>
      </div>
      <div className="mt-3">{children}</div>
    </div>
  );
}

function QuickLinkCard({
  title,
  subtitle,
  href,
  icon,
}: {
  title: string;
  subtitle: string;
  href: string;
  icon: React.ReactNode;
}) {
  return (
    <Link
      href={href}
      className={cn(
        "rounded-3xl border border-white/10 bg-white/[0.03] p-4",
        "hover:bg-white/[0.05] transition"
      )}
    >
      <div className="flex items-center gap-2 text-white/70">
        <span className="inline-flex h-8 w-8 items-center justify-center rounded-2xl bg-white/5 ring-1 ring-white/10">
          {icon}
        </span>
        <div className="min-w-0">
          <p className="text-white/90 font-semibold leading-tight">{title}</p>
          <p className="text-white/55 text-sm">{subtitle}</p>
        </div>
      </div>
    </Link>
  );
}
