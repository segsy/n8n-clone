// components/dashboard/dashboard-shell.tsx
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import {
  ChevronDown,
  Command,
  LayoutGrid,
  PlayCircle,
  Shapes,
  Settings,
  Plus,
  Sparkles,
  PanelLeft,
} from "lucide-react";

type Ctx = {
  user: { id: string; email: string; name: string | null; avatarUrl: string | null };
  workspace: { id: string; name: string; plan: string | null; role: "owner" | "admin" | "member" };
  workspaces: Array<{ id: string; name: string; plan: string | null; role: "owner" | "admin" | "member" }>;
};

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
        (e.currentTarget as HTMLDivElement).style.setProperty("--x", `${e.clientX - r.left}px`);
        (e.currentTarget as HTMLDivElement).style.setProperty("--y", `${e.clientY - r.top}px`);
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

const nav = [
  { href: "/dashboard", label: "Workflows", icon: LayoutGrid },
  { href: "/dashboard/executions", label: "Executions", icon: PlayCircle },
  { href: "/dashboard/templates", label: "Templates", icon: Shapes },
  { href: "/dashboard/settings", label: "Settings", icon: Settings },
];

function planLabel(plan?: string | null) {
  const p = (plan ?? "free").toLowerCase();
  if (p === "business") return "Business plan";
  if (p === "enterprise") return "Enterprise plan";
  if (p === "pro") return "Pro plan";
  return "Free plan";
}

export default function DashboardShell({
  children,
  ctx,
}: {
  children: React.ReactNode;
  ctx: Ctx;
}) {
  const pathname = usePathname();
  const [collapsed, setCollapsed] = useState(false);

  const active = useMemo(() => {
    const found = nav.find((n) => pathname === n.href);
    return found?.label ?? "Dashboard";
  }, [pathname]);

  const displayName = ctx.user.name || ctx.user.email.split("@")[0];
  const plan = ctx.workspace.plan ?? "free";

  return (
    <div className="relative min-h-screen overflow-hidden bg-gradient-to-b from-[#0b0615] via-[#120a1f] to-black text-white">
      {/* Ambient blobs */}
      <motion.div
        aria-hidden
        className="pointer-events-none absolute -top-44 left-1/2 h-[520px] w-[920px] -translate-x-1/2 rounded-full bg-[radial-gradient(circle_at_center,rgba(255,138,38,0.16),rgba(255,138,38,0)_60%)] blur-2xl"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.0, ease: "easeOut" }}
      />
      <motion.div
        aria-hidden
        className="pointer-events-none absolute top-24 left-[-240px] h-[520px] w-[520px] rounded-full bg-[radial-gradient(circle_at_center,rgba(92,72,255,0.24),rgba(92,72,255,0)_65%)] blur-2xl"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.0, ease: "easeOut", delay: 0.15 }}
      />

      <div className="relative flex min-h-screen">
        {/* Sidebar */}
        <aside
          className={cn(
            "border-r border-white/10 bg-black/40 backdrop-blur-xl",
            collapsed ? "w-[76px]" : "w-64",
            "transition-[width] duration-300"
          )}
        >
          <div className={cn("flex items-center gap-3 px-4 py-4", collapsed && "justify-center")}>
            <div className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-white/5 ring-1 ring-white/10">
              <span className="h-2.5 w-2.5 rounded-full bg-white" />
            </div>
            {!collapsed && <div className="text-lg font-semibold tracking-tight">Flowwhip</div>}
          </div>

          <div className={cn("px-4", collapsed && "px-3")}>
            <button
              onClick={() => setCollapsed((v) => !v)}
              className={cn(
                "mb-3 inline-flex w-full items-center gap-2 rounded-2xl border border-white/10 bg-white/[0.04] px-3 py-2 text-sm text-white/80",
                "hover:bg-white/[0.07] transition"
              )}
            >
              <PanelLeft className="h-4 w-4" />
              {!collapsed && <span>Collapse</span>}
            </button>

            <nav className="flex flex-col gap-1">
              {nav.map((item) => {
                const Icon = item.icon;
                const isActive = pathname === item.href;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={cn(
                      "group relative flex items-center gap-3 rounded-2xl px-3 py-2 text-sm",
                      "text-white/70 hover:text-white transition",
                      "hover:bg-white/[0.05]",
                      isActive && "bg-white/[0.07] text-white ring-1 ring-white/10"
                    )}
                    title={collapsed ? item.label : undefined}
                  >
                    <span
                      aria-hidden
                      className={cn(
                        "pointer-events-none absolute inset-0 rounded-2xl opacity-0 transition-opacity duration-300",
                        "bg-[radial-gradient(360px_circle_at_30%_30%,rgba(99,102,241,0.18),transparent_60%)]",
                        "group-hover:opacity-100",
                        isActive && "opacity-100"
                      )}
                    />
                    <span className="relative inline-flex h-9 w-9 items-center justify-center rounded-2xl bg-white/[0.04] ring-1 ring-white/10">
                      <Icon className="h-4 w-4" />
                    </span>
                    {!collapsed && <span className="relative">{item.label}</span>}
                  </Link>
                );
              })}
            </nav>
          </div>

          {/* Bottom user */}
          <div className={cn("mt-auto p-4", collapsed && "px-3")}>
            <GlowSurface className={cn("p-3", collapsed && "p-2")}>
              <div className={cn("flex items-center gap-3", collapsed && "justify-center")}>
                {ctx.user.avatarUrl ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={ctx.user.avatarUrl}
                    alt={displayName}
                    className="h-9 w-9 rounded-2xl object-cover ring-1 ring-white/10"
                  />
                ) : (
                  <div className="flex h-9 w-9 items-center justify-center rounded-2xl bg-white/10 ring-1 ring-white/10 text-xs font-semibold">
                    {displayName.slice(0, 1).toUpperCase()}
                  </div>
                )}

                {!collapsed && (
                  <div className="min-w-0">
                    <div className="truncate text-sm font-medium text-white/85">{displayName}</div>
                    <div className="truncate text-xs text-white/55">
                      {planLabel(plan)} • {ctx.workspace.role}
                    </div>
                  </div>
                )}

                {!collapsed && <ChevronDown className="ml-auto h-4 w-4 text-white/55" />}
              </div>
            </GlowSurface>
          </div>
        </aside>

        {/* Main */}
        <div className="flex-1">
          {/* Topbar */}
          <header className="sticky top-0 z-40 border-b border-white/10 bg-black/30 backdrop-blur-xl">
            <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
              <div className="min-w-0">
                <div className="text-xs text-white/55">Workspace</div>
                <div className="truncate text-sm font-medium text-white/85">
                  {ctx.workspace.name} • <span className="text-white/55">{active}</span>
                </div>
              </div>

              <div className="hidden items-center gap-2 md:flex">
                <GlowSurface className="rounded-2xl">
                  <div className="flex items-center gap-2 px-3 py-2">
                    <Command className="h-4 w-4 text-white/60" />
                    <input
                      placeholder="Search workflows, runs…"
                      className="w-64 bg-transparent text-sm text-white/80 placeholder:text-white/35 outline-none"
                    />
                    <span className="rounded-lg bg-white/5 px-2 py-1 text-[10px] text-white/55 ring-1 ring-white/10">
                      ⌘K
                    </span>
                  </div>
                </GlowSurface>

                <div className="rounded-2xl border border-white/10 bg-white/[0.04] px-3 py-2 text-xs text-white/70">
                  <span className="inline-flex items-center gap-2">
                    <Sparkles className="h-4 w-4 text-purple-300" />
                    {(plan ?? "free").toUpperCase()}
                  </span>
                </div>
              </div>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className={cn(
                  "inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-indigo-500 to-purple-600 px-4 py-2 text-sm font-semibold",
                  "shadow-[0_14px_40px_rgba(99,102,241,0.25)] hover:opacity-95"
                )}
              >
                <Plus className="h-4 w-4" />
                New workflow
              </motion.button>
            </div>
          </header>

          <motion.main
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: "easeOut" }}
            className="mx-auto max-w-7xl p-4 sm:p-6"
          >
            {children}
          </motion.main>
        </div>
      </div>
    </div>
  );
}
