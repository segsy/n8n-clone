/* components/site-nav.tsx
   Requires shadcn NavigationMenu:
   npx shadcn@latest add navigation-menu
*/
"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu";
import { cn } from "@/lib/utils";
import {
  Bot,
  Calendar,
  Database,
  FileSpreadsheet,
  GitBranch,
  Globe,
  Mail,
  MessageCircle,
  Webhook,
  LayoutTemplate,
  Sparkles,
  Folder,
  Megaphone,
  Headphones,
  Monitor,
  Ellipsis,
  Search,
} from "lucide-react";

type Integration = {
  slug: string;
  name: string;
  description?: string;
  Icon: React.ComponentType<{ className?: string }>;
  isTrigger?: boolean;
};

type Template = {
  slug: string;
  title: string;
  author: string;
  icons: React.ReactNode[];
  extraCount?: string; // "+12"
};

const INTEGRATIONS: Integration[] = [
  { slug: "google-sheets", name: "Google Sheets", description: "Spreadsheet workflows and automation.", Icon: FileSpreadsheet },
  { slug: "ai-agent", name: "AI Agent", description: "Build agentic automations across tools.", Icon: Bot },
  { slug: "http-request", name: "HTTP Request", description: "Call any REST endpoint.", Icon: Globe },
  { slug: "gmail", name: "Gmail", description: "Send and sync email workflows.", Icon: Mail },
  { slug: "openai", name: "OpenAI", description: "Use models for text, tools, and reasoning.", Icon: Sparkles },
  { slug: "slack", name: "Slack", description: "Notify teams and automate conversations.", Icon: MessageCircle },
  { slug: "telegram", name: "Telegram", description: "Bots, triggers, and chat actions.", Icon: MessageCircle },
  { slug: "google-gemini", name: "Google Gemini", description: "Generate text and automate tasks.", Icon: Sparkles },
  { slug: "anthropic", name: "Anthropic", description: "LLM-powered workflows.", Icon: Sparkles },
  { slug: "airtable", name: "Airtable", description: "Sync bases and records.", Icon: Database },
  { slug: "google-drive", name: "Google Drive", description: "Files, folders, and document workflows.", Icon: Folder },
  { slug: "webhook", name: "Webhook", description: "Receive events and trigger flows.", Icon: Webhook },
  { slug: "microsoft-excel-365", name: "Microsoft Excel 365", description: "Spreadsheet automation.", Icon: FileSpreadsheet },
  { slug: "notion", name: "Notion", description: "Pages, databases, and knowledge flows.", Icon: Folder },
  { slug: "supabase", name: "Supabase", description: "DB, auth, storage workflows.", Icon: Database },
  { slug: "discord", name: "Discord", description: "Community automations and bots.", Icon: MessageCircle },
  { slug: "postgres", name: "Postgres", description: "SQL workflows and data pipelines.", Icon: Database },
  { slug: "send-email", name: "Send Email", description: "Send transactional emails.", Icon: Mail },
  { slug: "mysql", name: "MySQL", description: "Relational data workflows.", Icon: Database },
  { slug: "github", name: "GitHub", description: "PRs, issues, and repo automations.", Icon: GitBranch },
  { slug: "google-calendar", name: "Google Calendar", description: "Events and scheduling workflows.", Icon: Calendar },
  { slug: "mongodb", name: "MongoDB", description: "Document DB automations.", Icon: Database },
  { slug: "microsoft-sql", name: "Microsoft SQL", description: "SQL Server data workflows.", Icon: Database },
  // “Triggers” versions (to match the screenshot labels)
  { slug: "telegram-trigger", name: "Telegram Trigger", description: "Start workflows from Telegram.", Icon: MessageCircle, isTrigger: true },
  { slug: "notion-trigger", name: "Notion Trigger", description: "Start from Notion events.", Icon: Folder, isTrigger: true },
  { slug: "airtable-trigger", name: "Airtable Trigger", description: "Start from Airtable events.", Icon: Database, isTrigger: true },
  { slug: "google-drive-trigger", name: "Google Drive Trigger", description: "Start from Drive changes.", Icon: Folder, isTrigger: true },
  { slug: "google-calendar-trigger", name: "Google Calendar Trigger", description: "Start from Calendar changes.", Icon: Calendar, isTrigger: true },
  { slug: "gmail-trigger", name: "Gmail Trigger", description: "Start when new email arrives.", Icon: Mail, isTrigger: true },
];

const TEMPLATE_TABS = [
  { key: "ai", label: "AI" },
  { key: "sales", label: "Sales" },
  { key: "it-ops", label: "IT Ops" },
  { key: "marketing", label: "Marketing" },
  { key: "document-ops", label: "Document Ops" },
  { key: "other", label: "Other" },
  { key: "support", label: "Support" },
] as const;

const TEMPLATE_SECTIONS: {
  newcomer: Template[];
  trending: Template[];
  featured: Template[];
} = {
  newcomer: [
    {
      slug: "build-your-first-ai-agent",
      title: "Build your first AI agent",
      author: "Lucas Peyrin",
      icons: [<Bot key="b" className="h-4 w-4" />, <FileSpreadsheet key="s" className="h-4 w-4" />, <Database key="d" className="h-4 w-4" />],
      extraCount: "+2",
    },
    {
      slug: "personal-life-manager-telegram-google-voice-ai",
      title: "Personal life manager with Telegram, Google services & voice-enabled AI",
      author: "Derek Cheung",
      icons: [<MessageCircle key="t" className="h-4 w-4" />, <Calendar key="c" className="h-4 w-4" />, <Sparkles key="a" className="h-4 w-4" />],
      extraCount: "+6",
    },
    {
      slug: "talk-to-google-sheets-with-chatgpt",
      title: "Talk to your Google Sheets using ChatGPT",
      author: "Robert Breen",
      icons: [<FileSpreadsheet key="s" className="h-4 w-4" />, <Bot key="b" className="h-4 w-4" />, <Sparkles key="o" className="h-4 w-4" />],
      extraCount: "+2",
    },
  ],
  trending: [
    {
      slug: "angie-telegram-ai-assistant",
      title: "Angie, personal AI assistant with Telegram voice and text",
      author: "Derek Cheung",
      icons: [<MessageCircle key="t" className="h-4 w-4" />, <Sparkles key="a" className="h-4 w-4" />, <Ellipsis key="e" className="h-4 w-4" />],
      extraCount: "+6",
    },
    {
      slug: "chat-with-database-using-ai",
      title: "Chat with a database using AI",
      author: "David Roberts",
      icons: [<Database key="d" className="h-4 w-4" />, <Bot key="b" className="h-4 w-4" />, <Sparkles key="s" className="h-4 w-4" />],
      extraCount: "+1",
    },
    {
      slug: "rag-chatbot-google-drive-gemini",
      title: "RAG chatbot for company documents using Google Drive and Gemini",
      author: "Mihai Farcas",
      icons: [<Folder key="f" className="h-4 w-4" />, <Folder key="f2" className="h-4 w-4" />, <MessageCircle key="m" className="h-4 w-4" />],
      extraCount: "+9",
    },
  ],
  featured: [
    {
      slug: "short-form-clips-youtube-gpt-airtable",
      title: "Generate short-form clips from YouTube videos with GPT & Airtable",
      author: "Jordan",
      icons: [<LayoutTemplate key="l" className="h-4 w-4" />, <Globe key="g" className="h-4 w-4" />, <Sparkles key="s" className="h-4 w-4" />],
      extraCount: "+12",
    },
    {
      slug: "ai-music-elevenlabs-sheets-drive",
      title: "Automated AI music generation with ElevenLabs, Google Sheets & Drive",
      author: "Davide",
      icons: [<Sparkles key="s" className="h-4 w-4" />, <FileSpreadsheet key="f" className="h-4 w-4" />, <Folder key="d" className="h-4 w-4" />],
      extraCount: "+4",
    },
    {
      slug: "analyze-facebook-ads-sheets-gemini",
      title: "Analyze Facebook Ads & send insights to Google Sheets with Gemini AI",
      author: "JJ Tham",
      icons: [<Megaphone key="m" className="h-4 w-4" />, <FileSpreadsheet key="s" className="h-4 w-4" />, <Sparkles key="a" className="h-4 w-4" />],
      extraCount: "+13",
    },
    {
      slug: "receipt-scanning-analysis",
      title: "Receipt scanning & analysis workflow",
      author: "Aemal Sayer",
      icons: [<FileSpreadsheet key="s" className="h-4 w-4" />, <Globe key="g" className="h-4 w-4" />, <Folder key="f" className="h-4 w-4" />],
      extraCount: "+5",
    },
    {
      slug: "aggregate-news-into-db",
      title: "Aggregate news articles from APIs into database",
      author: "Team",
      icons: [<Globe key="g" className="h-4 w-4" />, <Database key="d" className="h-4 w-4" />, <GitBranch key="b" className="h-4 w-4" />],
      extraCount: "+6",
    },
  ],
};

const INTEGRATION_CATEGORIES = [
  { key: "all", label: "All categories", icon: <Ellipsis className="h-5 w-5" /> },
  { key: "marketing", label: "Marketing", icon: <Megaphone className="h-5 w-5" /> },
  { key: "sales", label: "Sales", icon: <LayoutTemplate className="h-5 w-5" /> },
  { key: "support", label: "Support", icon: <Headphones className="h-5 w-5" /> },
  { key: "it-ops", label: "IT Ops", icon: <Monitor className="h-5 w-5" /> },
  { key: "document-ops", label: "Document Ops", icon: <Folder className="h-5 w-5" /> },
  { key: "other", label: "Other", icon: <Ellipsis className="h-5 w-5" /> },
] as const;

export function SiteNav() {
  const pathname = usePathname();

  return (
    <NavigationMenu>
      <NavigationMenuList className="gap-2">
        {/* INTEGRATIONS */}
        <NavigationMenuItem>
          <NavigationMenuTrigger
            className={cn(
              "h-9 rounded-full bg-transparent px-4 text-sm text-white/80 hover:text-white",
              "data-[state=open]:text-white"
            )}
          >
            Integrations
          </NavigationMenuTrigger>

          <NavigationMenuContent>
            <div className={panelWrap()}>
              {/* header */}
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-xl font-semibold text-white">Best app & software integrations</p>
                  <p className="mt-1 text-sm text-white/60">
                    Optimize your workflows with integrations. Connect anything to everything.
                  </p>
                </div>

                <Link
                  href="/features/integrations"
                  className={cn(
                    "rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-white/80",
                    "hover:bg-white/10 hover:text-white transition"
                  )}
                >
                  View all
                </Link>
              </div>

              {/* search + filters */}
              <div className="mt-5 grid gap-3">
                <SearchBar placeholder="Search for workflows, nodes, tasks..." href="/features/integrations" />
                <div className="grid grid-cols-2 gap-3">
                  <SelectPill label="Type" value="All Types" href="/features/integrations?type=all" />
                  <SelectPill label="Categories" value="All categories" href="/features/integrations?category=all" />
                </div>
                <label className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white/70">
                  <input type="checkbox" className="h-4 w-4 accent-white/80" />
                  Partner built
                </label>
              </div>

              {/* count + sort */}
              <div className="mt-6 flex items-center justify-between gap-4">
                <div className="text-white">
                  <p className="text-3xl font-semibold leading-none">1340</p>
                  <p className="mt-1 text-sm text-white/60">integrations</p>
                </div>
                <SelectPill label="Sort" value="Popularity" href="/features/integrations?sort=popularity" />
              </div>

              {/* grid cards */}
              <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {INTEGRATIONS.slice(0, 9).map((it) => (
                  <IntegrationCard key={it.slug} item={it} />
                ))}
              </div>

              {/* load more */}
              <div className="mt-6 flex justify-center">
                <Link
                  href="/features/integrations"
                  className={cn(
                    "rounded-2xl border border-white/10 bg-white/5 px-6 py-3 text-sm text-white/75",
                    "hover:bg-white/10 hover:text-white transition"
                  )}
                >
                  Load more
                </Link>
              </div>
            </div>
          </NavigationMenuContent>
        </NavigationMenuItem>

        {/* TEMPLATES */}
        <NavigationMenuItem>
          <NavigationMenuTrigger
            className={cn(
              "h-9 rounded-full bg-transparent px-4 text-sm text-white/80 hover:text-white",
              "data-[state=open]:text-white"
            )}
          >
            Templates
          </NavigationMenuTrigger>

          <NavigationMenuContent>
            <div className={panelWrap()}>
              {/* hero */}
              <div className="space-y-4">
                <p className="text-3xl font-semibold text-white">
                  <span className="text-white/80">7888</span> Workflow <span className="text-white/60">Automation Templates</span>
                </p>

                <SearchBar placeholder="Search apps, roles, usecases..." href="/features/templates" />

                <div className="flex flex-wrap gap-2">
                  {TEMPLATE_TABS.map((t) => (
                    <Link
                      key={t.key}
                      href={`/features/templates?tag=${t.key}`}
                      className={cn(
                        "rounded-2xl border border-white/10 bg-white/5 px-4 py-2 text-sm text-white/70",
                        "hover:bg-white/10 hover:text-white transition"
                      )}
                    >
                      {t.label}
                    </Link>
                  ))}
                </div>
              </div>

              {/* Newcomer essentials */}
              <SectionTitle title="Newcomer essentials:" subtitle="learn by doing" />
              <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {TEMPLATE_SECTIONS.newcomer.map((t) => (
                  <TemplateCard key={t.slug} t={t} />
                ))}
              </div>

              {/* Trending */}
              <div className="mt-8 flex items-end justify-between gap-4">
                <SectionTitle title="Trending" subtitle="templates" rightPill="AI" />
                <Link
                  href="/features/templates?sort=trending"
                  className="text-sm text-white/60 hover:text-white transition"
                >
                  Explore more
                </Link>
              </div>
              <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {TEMPLATE_SECTIONS.trending.map((t) => (
                  <TemplateCard key={t.slug} t={t} />
                ))}
              </div>

              {/* Browse by category */}
              <SectionTitle title="Browse by category" />
              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                {INTEGRATION_CATEGORIES.slice(1).map((c) => (
                  <CategoryCard
                    key={c.key}
                    title={c.label}
                    icon={c.icon}
                    href={`/features/templates?category=${c.key}`}
                    active={pathname?.includes("/features/templates") && false}
                  />
                ))}
              </div>

              {/* Featured */}
              <SectionTitle title="Featured templates" />
              <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {TEMPLATE_SECTIONS.featured.map((t) => (
                  <TemplateCard key={t.slug} t={t} />
                ))}
              </div>
            </div>
          </NavigationMenuContent>
        </NavigationMenuItem>

        {/* Example: normal link (kept aligned with /features/*) */}
        <NavigationMenuItem>
          <NavigationMenuLink asChild>
            <Link
              href="/features"
              className={cn(
                "h-9 inline-flex items-center rounded-full px-4 text-sm text-white/80 hover:text-white",
                pathname === "/features" && "text-white"
              )}
            >
              Features
            </Link>
          </NavigationMenuLink>
        </NavigationMenuItem>
      </NavigationMenuList>
    </NavigationMenu>
  );
}

/* -------------------- UI bits -------------------- */

function panelWrap() {
  // Flowwhip-like dark gradient panel (submenu)
  return cn(
    "w-[min(1100px,92vw)] p-5 md:p-6",
    "rounded-[28px] border border-white/10",
    "bg-gradient-to-b from-[#0b0814]/95 via-[#090614]/95 to-[#05030c]/95",
    "shadow-[0_30px_120px_rgba(0,0,0,0.7)] backdrop-blur-xl",
    "text-white"
  );
}

function SearchBar({ placeholder, href }: { placeholder: string; href: string }) {
  return (
    <div className="relative">
      <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-white/35" />
      <input
        className={cn(
          "h-12 w-full rounded-2xl pl-11 pr-4",
          "border border-white/10 bg-white/5 text-white/80 placeholder:text-white/35",
          "outline-none focus:border-white/20 focus:bg-white/7 transition"
        )}
        placeholder={placeholder}
      />
      {/* Optional: link overlay for “Enter to search” routes */}
      <Link href={href} className="absolute inset-0 rounded-2xl" aria-label="Go to search page" />
    </div>
  );
}

function SelectPill({ label, value, href }: { label: string; value: string; href: string }) {
  return (
    <Link
      href={href}
      className={cn(
        "flex items-center justify-between gap-3 rounded-2xl border border-white/10 bg-white/5 px-4 py-3",
        "hover:bg-white/10 transition"
      )}
    >
      <div className="min-w-0">
        <p className="text-xs text-white/40">{label}:</p>
        <p className="truncate text-sm text-white/75">{value}</p>
      </div>
      <div className="text-white/40">▾</div>
    </Link>
  );
}

function IntegrationCard({ item }: { item: Integration }) {
  const href = `/features/integrations/${item.slug}`; // ✅ aligns with /features/*
  return (
    <Link
      href={href}
      className={cn(
        "group rounded-[26px] border border-white/10 bg-white/5 p-5",
        "hover:bg-white/8 hover:border-white/15 transition",
        "relative overflow-hidden"
      )}
    >
      <div className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition">
        <div className="absolute -left-24 -top-24 h-64 w-64 rounded-full bg-purple-500/10 blur-3xl" />
        <div className="absolute -right-24 -bottom-24 h-64 w-64 rounded-full bg-indigo-500/10 blur-3xl" />
      </div>

      <div className="relative flex items-center gap-4">
        <div className="grid h-14 w-14 place-items-center rounded-2xl bg-white/5 ring-1 ring-white/10">
          <item.Icon className="h-6 w-6 text-white/80" />
        </div>
        <div className="min-w-0">
          <p className="truncate text-base font-semibold text-white">{item.name}{item.isTrigger ? " Trigger" : ""}</p>
          {item.description ? (
            <p className="mt-1 line-clamp-2 text-sm text-white/55">{item.description}</p>
          ) : null}
        </div>
      </div>
    </Link>
  );
}

function TemplateCard({ t }: { t: Template }) {
  const href = `/features/templates/${t.slug}`; // ✅ aligns with /features/*
  return (
    <Link
      href={href}
      className={cn(
        "group rounded-[28px] border border-white/10 bg-white/5 p-6",
        "hover:bg-white/8 hover:border-white/15 transition"
      )}
    >
      <div className="flex items-center gap-2 text-white/60">
        <div className="flex items-center gap-2 rounded-2xl bg-white/5 px-3 py-2 ring-1 ring-white/10">
          {t.icons.slice(0, 3).map((node, i) => (
            <span key={i} className="text-white/70">
              {node}
            </span>
          ))}
        </div>
        {t.extraCount ? (
          <span className="rounded-2xl bg-white/5 px-3 py-2 text-xs ring-1 ring-white/10">{t.extraCount}</span>
        ) : null}
      </div>

      <p className="mt-4 text-lg font-semibold leading-snug text-white">{t.title}</p>

      <div className="mt-4 flex items-center gap-3">
        <div className="h-8 w-8 rounded-full bg-white/10 ring-1 ring-white/10" />
        <p className="text-sm text-white/70">{t.author}</p>
        <span className="ml-auto grid h-6 w-6 place-items-center rounded-full bg-orange-500/90 text-[10px] font-bold text-black">
          ✓
        </span>
      </div>
    </Link>
  );
}

function CategoryCard({
  title,
  icon,
  href,
  active,
}: {
  title: string;
  icon: React.ReactNode;
  href: string;
  active?: boolean;
}) {
  return (
    <Link
      href={href}
      className={cn(
        "flex items-center gap-5 rounded-[28px] border border-white/10 bg-white/5 p-6",
        "hover:bg-white/8 hover:border-white/15 transition",
        active && "border-white/20 bg-white/8"
      )}
    >
      <div className="grid h-20 w-20 place-items-center rounded-[26px] bg-white/5 ring-1 ring-white/10 text-white/55">
        {icon}
      </div>
      <p className="text-xl font-semibold text-white">{title}</p>
    </Link>
  );
}

function SectionTitle({
  title,
  subtitle,
  rightPill,
}: {
  title: string;
  subtitle?: string;
  rightPill?: string;
}) {
  return (
    <div className="mt-10 flex items-end gap-3">
      <p className="text-3xl font-semibold text-white/85">
        {title} {subtitle ? <span className="text-white/45">{subtitle}</span> : null}
      </p>
      {rightPill ? (
        <span className="mb-1 rounded-xl border border-white/10 bg-white/5 px-3 py-1 text-sm text-white/60">
          {rightPill}
        </span>
      ) : null}
    </div>
  );
}
