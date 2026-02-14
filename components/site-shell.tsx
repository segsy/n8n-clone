// components/site-shell.tsx
import * as React from "react";
import { cn } from "@/src/lib/utils"; // or "@/lib/utils" depending on your project

export function SiteBackground({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "min-h-screen bg-[radial-gradient(1100px_700px_at_50%_0%,rgba(255,138,38,0.18),transparent_55%),radial-gradient(900px_500px_at_10%_40%,rgba(106,69,255,0.14),transparent_55%),radial-gradient(900px_500px_at_90%_60%,rgba(31,122,224,0.14),transparent_55%)] bg-black text-white",
        className
      )}
    >
      {/* subtle dot grid */}
      <div className="pointer-events-none absolute inset-0 opacity-[0.08] [background-image:radial-gradient(#fff_1px,transparent_1px)] [background-size:28px_28px]" />
      <div className="relative">{children}</div>
    </div>
  );
}

export function Container({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("mx-auto w-full max-w-6xl px-4 sm:px-6", className)}>
      {children}
    </div>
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
    <div
      className={cn(
        "rounded-3xl border border-white/10 bg-white/[0.03] shadow-[0_0_0_1px_rgba(255,255,255,0.04)_inset]",
        className
      )}
    >
      {children}
    </div>
  );
}
