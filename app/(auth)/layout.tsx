// app/(auth)/layout.tsx
import type { ReactNode } from "react";
import Link from "next/link";

function cn(...c: Array<string | false | null | undefined>) {
  return c.filter(Boolean).join(" ");
}

export default function AuthLayout({ children }: { children: ReactNode }) {
  return (
    <div className="relative min-h-screen overflow-hidden bg-gradient-to-b from-[#0b0615] via-[#120a1f] to-black text-white">
      {/* Ambient glows */}
      <div
        aria-hidden
        className="pointer-events-none absolute -top-44 left-1/2 h-[520px] w-[920px] -translate-x-1/2 rounded-full
        bg-[radial-gradient(circle_at_center,rgba(99,102,241,0.20),transparent_60%)] blur-3xl"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute top-28 left-[-240px] h-[520px] w-[520px] rounded-full
        bg-[radial-gradient(circle_at_center,rgba(255,138,38,0.16),transparent_65%)] blur-3xl"
      />

      {/* Minimal top bar (logo only) */}
      <header className="relative z-10 border-b border-white/10 bg-black/20 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6">
          <Link href="/" className="flex items-center gap-3">
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-2xl bg-white/5 ring-1 ring-white/10">
              <span className="h-2.5 w-2.5 rounded-full bg-white" />
            </span>
            <span className="text-sm font-semibold tracking-tight">Flowwhip</span>
          </Link>

          <Link
            href="/pricing"
            className="text-sm text-white/65 hover:text-white transition"
          >
            Pricing
          </Link>
        </div>
      </header>

      {/* Page */}
      <main className="relative z-10 mx-auto flex max-w-7xl px-4 py-10 sm:px-6">
        <div className="w-full">{children}</div>
      </main>

      {/* Bottom micro footer */}
      <footer className="relative z-10 border-t border-white/10 bg-black/10">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-5 text-xs text-white/45 sm:px-6">
          <span>© {new Date().getFullYear()} Flowwhip</span>
          <div className="flex items-center gap-4">
            <Link href="/privacy" className="hover:text-white">Privacy</Link>
            <Link href="/terms" className="hover:text-white">Terms</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
