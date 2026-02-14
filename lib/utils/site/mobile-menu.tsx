
// =============================================
// K: MOBILE MENU (n8n-style) + PRODUCT SUBMENU + INTEGRATIONS PANEL
// =============================================

// ---------------------------------------------
// components/site/mobile-menu.tsx
// - Dark gradient sheet
// - Accordion sections (Product / Use cases / Docs / Community)
// - Product submenu updated (Product overview, Integrations, Templates, AI)
// - Integrations item opens an in-menu panel with search + cards (like your screenshots)
// - URLs aligned to /features/* routing
// ---------------------------------------------
"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  X,
  Menu,
  ChevronDown,
  Search,
  SlidersHorizontal,
  ArrowLeft,
  Sparkles,
} from "lucide-react";

function cn(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(" ");
}

function GlowSurface({
  className,
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div
      onMouseMove={(e) => {
        const r = (e.currentTarget as HTMLDivElement).getBoundingClientRect();
        (e.currentTarget as HTMLDivElement).style.setProperty(
          "--x",
          `${e.clientX - r.left}px`
        );
        (e.currentTarget as HTMLDivElement).style.setProperty(
          "--y",
          `${e.clientY - r.top}px`
        );
      }}
      className={cn(
        "relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03]",
        "shadow-[0_0_0_1px_rgba(255,255,255,0.04)_inset]",
        "before:pointer-events-none before:absolute before:inset-0 before:opacity-0 before:transition-opacity before:duration-300",
        "before:bg-[radial-gradient(520px_circle_at_var(--x,50%)_var(--y,30%),rgba(99,102,241,0.22),transparent_55%)]",
        "hover:before:opacity-100",
        className
      )}
    >
      {children}
    </div>
  );
}

type Integration = {
  slug: string;
  title: string;
  description?: string;
  badge?: string;
};

const PRODUCT_ITEMS = [
  { label: "Product overview", href: "/features/product-overview" },
  { label: "Integrations", href: "/features/integrations" },
  { label: "Templates", href: "/features/templates" },
  { label: "AI", href: "/features/ai" },
] as const;

// Sample featured integrations for the menu panel.
// Replace/extend from your DB later.
const FEATURED_INTEGRATIONS: Integration[] = [
  {
    slug: "google-sheets",
    title: "Google Sheets",
    description:
      "Spreadsheet automation: write rows, read tables, build lightweight reporting.",
  },
  {
    slug: "http-request",
    title: "HTTP Request",
    description:
      "Connect anything with REST: headers, auth, pagination, retries, webhooks.",
    badge: "Core",
  },
  {
    slug: "gmail",
    title: "Gmail",
    description: "Send, read, and route emails — perfect for support triage + alerts.",
  },
  {
    slug: "openai",
    title: "OpenAI",
    description: "Generate text, classify, summarize, and build agent steps inside workflows.",
    badge: "AI",
  },
  {
    slug: "slack",
    title: "Slack",
    description: "Notify teams, post summaries, and automate handoffs.",
  },
  {
    slug: "telegram",
    title: "Telegram",
    description: "Chat-based triggers + notifications for quick ops and community automations.",
  },
  {
    slug: "supabase",
    title: "Supabase",
    description: "Postgres + Auth + Edge Functions — great for SaaS backends and workflows.",
  },
  {
    slug: "discord",
    title: "Discord",
    description: "Automate community moderation, alerts, and engagement workflows.",
  },
] as const;

function MenuLink({
  href,
  children,
  onClick,
}: {
  href: string;
  children: React.ReactNode;
  onClick?: () => void;
}) {
  return (
    <Link
      href={href}
      onClick={onClick}
      className={cn(
        "group flex items-center justify-between rounded-2xl px-4 py-3 text-[15px]",
        "text-white/80 hover:text-white",
        "hover:bg-white/[0.06] transition"
      )}
    >
      <span className="font-medium">{children}</span>
      <span className="h-8 w-8 rounded-2xl bg-white/[0.04] ring-1 ring-white/10" />
    </Link>
  );
}

function Accordion({
  title,
  open,
  onToggle,
  children,
}: {
  title: string;
  open: boolean;
  onToggle: () => void;
  children: React.ReactNode;
}) {
  return (
    <GlowSurface className="rounded-3xl">
      <button onClick={onToggle} className="flex w-full items-center justify-between px-4 py-4">
        <span className="text-base font-semibold text-white/90">{title}</span>
        <ChevronDown
          className={cn("h-5 w-5 text-white/60 transition-transform", open && "rotate-180")}
        />
      </button>

      <AnimatePresence initial={false}>
        {open ? (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.22, ease: "easeOut" }}
            className="overflow-hidden"
          >
            <div className="px-2 pb-3">{children}</div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </GlowSurface>
  );
}

function IntegrationCard({ it, onPick }: { it: Integration; onPick?: () => void }) {
  return (
    <Link
      href={`/features/integrations/${it.slug}`}
      onClick={onPick}
      className={cn(
        "block rounded-3xl border border-white/10 bg-white/[0.04]",
        "hover:bg-white/[0.06] transition",
        "shadow-[0_0_0_1px_rgba(255,255,255,0.03)_inset]"
      )}
    >
      <div className="p-5">
        <div className="flex items-center justify-between gap-3">
          <div className="text-lg font-semibold text-white/90">{it.title}</div>
          {it.badge ? (
            <span className="rounded-full bg-white/10 px-3 py-1 text-[11px] text-white/70 ring-1 ring-white/10">
              {it.badge}
            </span>
          ) : null}
        </div>
        {it.description ? (
          <p className="mt-2 text-sm leading-6 text-white/55 line-clamp-2">{it.description}</p>
        ) : null}
      </div>
    </Link>
  );
}

function IntegrationsPanel({ onBack, onClose }: { onBack: () => void; onClose: () => void }) {
  const [q, setQ] = useState("");
  const [type, setType] = useState("All Types");
  const [category, setCategory] = useState("All categories");
  const [partnerBuilt, setPartnerBuilt] = useState(false);
  const [sort, setSort] = useState("Popularity");

  const items = useMemo(() => {
    const query = q.trim().toLowerCase();
    if (!query) return FEATURED_INTEGRATIONS;
    return FEATURED_INTEGRATIONS.filter((x) =>
      `${x.title} ${x.description ?? ""}`.toLowerCase().includes(query)
    );
  }, [q]);

  return (
    <div className="h-full">
      <div className="flex items-center gap-3 px-4 pt-4">
        <button
          onClick={onBack}
          className="inline-flex h-10 w-10 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.04] hover:bg-white/[0.06]"
          aria-label="Back"
        >
          <ArrowLeft className="h-4 w-4 text-white/80" />
        </button>

        <div className="min-w-0">
          <div className="text-xs text-white/55">Features</div>
          <div className="truncate text-base font-semibold text-white/90">Integrations</div>
        </div>

        <button
          onClick={onClose}
          className="ml-auto inline-flex h-10 w-10 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.04] hover:bg-white/[0.06]"
          aria-label="Close"
        >
          <X className="h-4 w-4 text-white/80" />
        </button>
      </div>

      <div className="px-4 pb-24 pt-5">
        <div className="mb-5">
          <h2 className="text-4xl font-semibold tracking-tight text-white/90">
            Best app & software <span className="text-white/60">integrations</span>
          </h2>
          <p className="mt-3 text-sm leading-6 text-white/55">
            Optimize your workflows with top integrations. Seamlessly move and transform data
            between apps — all inside Flowwhip.
          </p>
        </div>

        <GlowSurface className="rounded-3xl">
          <div className="flex items-center gap-3 px-4 py-3">
            <Search className="h-5 w-5 text-white/45" />
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search for workflows, nodes, tasks…"
              className="w-full bg-transparent text-sm text-white/85 placeholder:text-white/35 outline-none"
            />
            <SlidersHorizontal className="h-5 w-5 text-white/45" />
          </div>
        </GlowSurface>

        <div className="mt-3 grid gap-3">
          <GlowSurface className="rounded-3xl">
            <button
              className="flex w-full items-center justify-between px-4 py-3"
              onClick={() => setType(type === "All Types" ? "Core" : "All Types")}
            >
              <div className="text-sm text-white/65">Type:</div>
              <div className="text-sm font-medium text-white/85">{type}</div>
            </button>
          </GlowSurface>

          <GlowSurface className="rounded-3xl">
            <button
              className="flex w-full items-center justify-between px-4 py-3"
              onClick={() => setCategory(category === "All categories" ? "AI" : "All categories")}
            >
              <div className="text-sm text-white/65">Categories:</div>
              <div className="text-sm font-medium text-white/85">{category}</div>
            </button>
          </GlowSurface>

          <GlowSurface className="rounded-3xl">
            <label className="flex cursor-pointer items-center justify-between px-4 py-3">
              <div className="text-sm font-medium text-white/85">Partner built</div>
              <input
                type="checkbox"
                checked={partnerBuilt}
                onChange={(e) => setPartnerBuilt(e.target.checked)}
                className="h-5 w-5 accent-indigo-500"
              />
            </label>
          </GlowSurface>

          <div className="grid grid-cols-2 gap-3">
            <div className="text-2xl font-semibold text-white/90">
              {String(items.length)}
              <div className="text-sm font-medium text-white/70">integrations</div>
            </div>

            <GlowSurface className="rounded-3xl">
              <button
                className="flex w-full items-center justify-between px-4 py-3"
                onClick={() => setSort(sort === "Popularity" ? "Recently added" : "Popularity")}
              >
                <div className="text-sm text-white/65">Sort:</div>
                <div className="text-sm font-medium text-white/85">{sort}</div>
              </button>
            </GlowSurface>
          </div>
        </div>

        <div className="mt-5 space-y-4">
          {items.map((it) => (
            <IntegrationCard key={it.slug} it={it} onPick={onClose} />
          ))}
        </div>

        <div className="mt-6">
          <Link
            href="/features/integrations"
            onClick={onClose}
            className={cn(
              "inline-flex w-full items-center justify-center gap-2 rounded-3xl",
              "bg-gradient-to-r from-indigo-500 to-purple-600 px-5 py-3",
              "text-sm font-semibold text-white",
              "shadow-[0_14px_40px_rgba(99,102,241,0.25)]"
            )}
          >
            <Sparkles className="h-4 w-4" /> Browse all integrations
          </Link>
        </div>
      </div>
    </div>
  );
}

export function MobileMenu() {
  const [open, setOpen] = useState(false);
  const [expanded, setExpanded] = useState<string | null>("Product");
  const [panel, setPanel] = useState<"root" | "integrations">("root");

  const close = () => {
    setOpen(false);
    setPanel("root");
  };

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.04] hover:bg-white/[0.06]"
        aria-label="Open menu"
      >
        <Menu className="h-5 w-5 text-white/85" />
      </button>

      <AnimatePresence>
        {open ? (
          <motion.div
            className="fixed inset-0 z-[100]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <div className="absolute inset-0 bg-black/55" onClick={close} aria-hidden />

            <motion.div
              initial={{ y: 18, opacity: 0, scale: 0.98 }}
              animate={{ y: 0, opacity: 1, scale: 1 }}
              exit={{ y: 18, opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.25, ease: "easeOut" }}
              className={cn(
                "absolute left-1/2 top-4 w-[min(92vw,420px)] -translate-x-1/2",
                "rounded-[28px] border border-white/10 bg-gradient-to-b from-[#0b0615] via-[#120a1f] to-black",
                "shadow-[0_30px_90px_rgba(0,0,0,0.6)] overflow-hidden"
              )}
            >
              <div className="flex items-center justify-between px-4 py-4">
                <div className="flex items-center gap-2">
                  <span className="h-9 w-9 rounded-2xl bg-white/5 ring-1 ring-white/10" />
                  <div className="text-sm font-semibold text-white/90">Flowwhip</div>
                </div>

                <button
                  onClick={close}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.04] hover:bg-white/[0.06]"
                  aria-label="Close menu"
                >
                  <X className="h-5 w-5 text-white/80" />
                </button>
              </div>

              <div className="max-h-[78vh] overflow-auto px-4 pb-5">
                {panel === "integrations" ? (
                  <IntegrationsPanel onBack={() => setPanel("root")} onClose={close} />
                ) : (
                  <div className="space-y-3 pb-2">
                    <Accordion
                      title="Product"
                      open={expanded === "Product"}
                      onToggle={() => setExpanded((v) => (v === "Product" ? null : "Product"))}
                    >
                      {PRODUCT_ITEMS.map((it) => {
                        const isIntegrations = it.href === "/features/integrations";
                        return (
                          <Link
                            key={it.href}
                            href={it.href}
                            onClick={(e) => {
                              if (isIntegrations) {
                                e.preventDefault();
                                setPanel("integrations");
                                return;
                              }
                              close();
                            }}
                            className={cn(
                              "flex items-center justify-between rounded-2xl px-4 py-3 text-sm",
                              "text-white/75 hover:text-white hover:bg-white/[0.06] transition"
                            )}
                          >
                            <span className="font-medium">{it.label}</span>
                            <span className="h-8 w-8 rounded-2xl bg-white/[0.04] ring-1 ring-white/10" />
                          </Link>
                        );
                      })}
                    </Accordion>

                    <Accordion
                      title="Use cases"
                      open={expanded === "Use cases"}
                      onToggle={() => setExpanded((v) => (v === "Use cases" ? null : "Use cases"))}
                    >
                      <MenuLink href="/features/ai-agents" onClick={close}>
                        Building AI Agent
                      </MenuLink>
                      <MenuLink href="/features/ai-agents/rag" onClick={close}>
                        RAG
                      </MenuLink>
                      <MenuLink href="/features/ai-agents/it-operations" onClick={close}>
                        IT Operations
                      </MenuLink>
                      <MenuLink href="/features/ai-agents/security-operations" onClick={close}>
                        Security Operations
                      </MenuLink>
                      <MenuLink href="/features/ai-agents/embedded-automation" onClick={close}>
                        Embedded Automation
                      </MenuLink>
                      <MenuLink href="/features/ai-agents/lead-automation" onClick={close}>
                        Lead Automation
                      </MenuLink>
                      <MenuLink href="/features/ai-agents/supercharge-crm" onClick={close}>
                        Supercharge Your CRM
                      </MenuLink>
                      <MenuLink href="/features/ai-agents/limitless-integrations" onClick={close}>
                        Limitless Integrations
                      </MenuLink>
                      <MenuLink href="/features/ai-agents/backend-prototyping" onClick={close}>
                        Backend Prototyping
                      </MenuLink>
                    </Accordion>

                    <Accordion
                      title="Docs"
                      open={expanded === "Docs"}
                      onToggle={() => setExpanded((v) => (v === "Docs" ? null : "Docs"))}
                    >
                      <MenuLink href="/features/docs" onClick={close}>
                        Documentation
                      </MenuLink>
                      <MenuLink href="/features/docs/getting-started" onClick={close}>
                        Getting started
                      </MenuLink>
                    </Accordion>

                    <Accordion
                      title="Community"
                      open={expanded === "Community"}
                      onToggle={() => setExpanded((v) => (v === "Community" ? null : "Community"))}
                    >
                      <MenuLink href="/features/community" onClick={close}>
                        Community hub
                      </MenuLink>
                      <MenuLink href="/features/community/templates" onClick={close}>
                        Templates
                      </MenuLink>
                    </Accordion>

                    <div className="pt-2">
                      <Link
                        href="/features/get-started"
                        onClick={close}
                        className={cn(
                          "inline-flex w-full items-center justify-center rounded-3xl",
                          "bg-gradient-to-r from-orange-500 to-amber-500 px-5 py-3",
                          "text-sm font-semibold text-white",
                          "shadow-[0_14px_40px_rgba(245,158,11,0.18)]"
                        )}
                      >
                        Get Started
                      </Link>
                    </div>
                  </div>
                )}
              </div>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}