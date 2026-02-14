// app/(marketing)/layout.tsx
import type { ReactNode } from "react";
import Link from "next/link";

function cn(...c: Array<string | false | null | undefined>) {
  return c.filter(Boolean).join(" ");
}

const navLinks = [
  { href: "/features/visual-builder", label: "Product" },
  { href: "/use-cases", label: "Use cases" },
  { href: "/docs", label: "Docs" },
  { href: "/community", label: "Community" },
  { href: "/enterprise", label: "Enterprise" },
  { href: "/pricing", label: "Pricing" },
];

export default function MarketingLayout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-gradient-to-b from-[#0b0615] via-[#120a1f] to-black text-white">
      {/* top ambient glow */}
      <div
        aria-hidden
        className="pointer-events-none absolute -top-48 left-1/2 h-[520px] w-[980px] -translate-x-1/2 rounded-full
        bg-[radial-gradient(circle_at_center,rgba(99,102,241,0.22),transparent_60%)] blur-3xl"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute top-32 left-[-260px] h-[520px] w-[520px] rounded-full
        bg-[radial-gradient(circle_at_center,rgba(255,138,38,0.18),transparent_65%)] blur-3xl"
      />

      {/* Header */}
      <header className="sticky top-0 z-50 border-b border-white/10 bg-black/20 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6">
          <Link href="/" className="flex items-center gap-3">
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-2xl bg-white/5 ring-1 ring-white/10">
              <span className="h-2.5 w-2.5 rounded-full bg-white" />
            </span>
            <span className="text-sm font-semibold tracking-tight">Flowwhip</span>
          </Link>

          <nav className="hidden items-center gap-6 md:flex">
            {navLinks.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className="text-sm text-white/70 hover:text-white transition"
              >
                {l.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <Link
              href="/login"
              className="hidden rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-2 text-sm text-white/75 hover:bg-white/[0.08] md:inline-flex"
            >
              Sign in
            </Link>
            <Link
              href="/signup"
              className={cn(
                "inline-flex items-center justify-center rounded-2xl px-4 py-2 text-sm font-semibold",
                "bg-gradient-to-r from-indigo-500 to-purple-600",
                "shadow-[0_14px_40px_rgba(99,102,241,0.28)] hover:opacity-95"
              )}
            >
              Get started
            </Link>
          </div>
        </div>
      </header>

      {/* Content */}
      <main className="relative">{children}</main>

      {/* Footer */}
      <footer className="border-t border-white/10 bg-black/20">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 py-12 sm:px-6 md:grid-cols-4">
          <div className="space-y-3">
            <div className="text-sm font-semibold">Flowwhip</div>
            <p className="text-sm text-white/55">
              Enterprise-grade automation for AI workflows.
            </p>
          </div>

          <FooterCol
            title="Product"
            links={[
              { href: "/features/visual-builder", label: "Visual Builder" },
              { href: "/features/ai-agents", label: "AI & Agents" },
              { href: "/features/integrations", label: "Integrations" },
              { href: "/features/executions", label: "Executions" },
            ]}
          />
          <FooterCol
            title="Resources"
            links={[
              { href: "/pricing", label: "Pricing" },
              { href: "/templates", label: "Templates" },
              { href: "/docs", label: "Docs" },
              { href: "/community", label: "Community" },
            ]}
          />
          <FooterCol
            title="Company"
            links={[
              { href: "/enterprise", label: "Enterprise" },
              { href: "/security", label: "Security" },
              { href: "/privacy", label: "Privacy" },
              { href: "/terms", label: "Terms" },
            ]}
          />
        </div>

        <div className="border-t border-white/10">
          <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-6 text-xs text-white/45 sm:px-6">
            <span>© {new Date().getFullYear()} Flowwhip. All rights reserved.</span>
            <span className="text-white/35">Built with Next.js • Neon • Inngest</span>
          </div>
        </div>
      </footer>
    </div>
  );
}

function FooterCol({
  title,
  links,
}: {
  title: string;
  links: Array<{ href: string; label: string }>;
}) {
  return (
    <div className="space-y-3">
      <div className="text-sm font-semibold text-white/85">{title}</div>
      <div className="flex flex-col gap-2">
        {links.map((l) => (
          <Link key={l.href} href={l.href} className="text-sm text-white/55 hover:text-white">
            {l.label}
          </Link>
        ))}
      </div>
    </div>
  );
}
