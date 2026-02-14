// app/(marketing)/features/_components/feature-shell.tsx
import Link from "next/link";

export default function FeatureShell({
  eyebrow,
  title,
  subtitle,
  bullets,
  ctaHref = "/signup",
  ctaLabel = "Start building",
  children,
}: {
  eyebrow: string;
  title: string;
  subtitle: string;
  bullets: string[];
  ctaHref?: string;
  ctaLabel?: string;
  children?: React.ReactNode;
}) {
  return (
    <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:py-20">
      <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-xs text-white/70">
            {eyebrow}
          </div>

          <h1 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">
            {title}
          </h1>

          <p className="mt-3 text-base text-white/65 sm:text-lg">{subtitle}</p>

          <ul className="mt-6 space-y-3 text-sm text-white/70">
            {bullets.map((b) => (
              <li key={b} className="flex gap-3">
                <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-white/70" />
                <span>{b}</span>
              </li>
            ))}
          </ul>

          <div className="mt-8 flex items-center gap-3">
            <Link
              href={ctaHref}
              className="inline-flex items-center justify-center rounded-2xl bg-gradient-to-r from-indigo-500 to-purple-600 px-5 py-3 text-sm font-semibold
              shadow-[0_14px_40px_rgba(99,102,241,0.28)] hover:opacity-95"
            >
              {ctaLabel}
            </Link>
            <Link
              href="/docs"
              className="rounded-2xl border border-white/10 bg-white/[0.04] px-5 py-3 text-sm text-white/75 hover:bg-white/[0.08]"
            >
              Read docs
            </Link>
          </div>
        </div>

        {/* Right side slot (preview card / image / UI mock) */}
        <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-4 shadow-[0_0_0_1px_rgba(255,255,255,0.04)_inset]">
          <div className="rounded-2xl border border-white/10 bg-black/30 p-4">
            {children ?? (
              <div className="h-[320px] rounded-2xl bg-white/[0.03]" />
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
