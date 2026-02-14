// lib/utils/marketing/integrationsGrid.tsx
"use client";

import * as React from "react";
import Image from "next/image";

type IntegrationLogo = { name: string; src: string };

const LOGOS: IntegrationLogo[] = [
  { name: "OpenAI", src: "/integrations/openai.svg" },
  { name: "Claude", src: "/integrations/claude.svg" },
  { name: "Slack", src: "/integrations/slack.svg" },
  { name: "GitHub", src: "/integrations/github.svg" },
  { name: "Notion", src: "/integrations/notion.svg" },
  { name: "Google", src: "/integrations/google.svg" },
  { name: "Google", src: "public/integrations/google.svg" },
];

function cn(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(" ");
}

function LogoCard({ logo }: { logo: IntegrationLogo }) {
  return (
    <div
      className={cn(
        "rounded-2xl bg-white/[0.06] border border-white/10",
        "shadow-[0_18px_60px_rgba(0,0,0,0.35)]",
        "flex items-center justify-center",
        "transition-transform duration-200 hover:scale-[1.03]"
      )}
      style={{ width: 76, height: 75 }} // ✅ exact
      title={logo.name}
      aria-label={logo.name}
    >
      {/* ✅ Use img for SVG reliability */}
      <img
        src={logo.src}
        alt={logo.name}
        width={34}
        height={34}
        style={{ width: 34, height: 34 }}
        className="opacity-95"
        loading="lazy"
        onError={() => {
          // helps you debug missing files immediately
          console.warn("Missing logo asset:", logo.src);
        }}
      />
    </div>
  );
}

function MarqueeRow({
  reverse = false,
  duration = 22,
}: {
  reverse?: boolean;
  duration?: number;
}) {
  // Duplicate ONCE -> 2x sequence -> animate -50% for seamless loop
  const items = [...LOGOS, ...LOGOS];

  return (
    <div className="relative overflow-hidden">
      {/* Fade edges like your screenshot */}
      <div className="pointer-events-none absolute inset-0 z-10 [mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent)]" />

      <div
        className={cn(
          "marquee-track flex w-max gap-5 py-2 will-change-transform",
          reverse && "marquee-reverse"
        )}
        style={
          {
            ["--marquee-duration" as any]: `${duration}s`,
          } as React.CSSProperties
        }
      >
        {items.map((logo, idx) => (
          <LogoCard key={`${logo.name}-${idx}`} logo={logo} />
        ))}
      </div>
    </div>
  );
}

export function IntegrationsGrid() {
  return (
    <section className="mx-auto max-w-6xl px-6 pb-32">
      <h3 className="text-center text-3xl font-semibold">
        Plug AI into your own data &{" "}
        <span className="text-orange-400">over 500 integrations</span>
      </h3>

      <div
        className={cn(
          "mt-10 rounded-3xl border border-white/10 bg-white/[0.03]",
          "shadow-[0_0_0_1px_rgba(255,255,255,0.04)_inset]",
          "px-6 py-7"
        )}
      >
        <div className="space-y-3">
          <MarqueeRow duration={22} />
          <MarqueeRow reverse duration={26} />
        </div>
      </div>

      <div className="mt-10 text-center">
        <button className="rounded-full bg-gradient-to-r from-blue-500 to-purple-600 px-8 py-3 text-sm text-white hover:opacity-95">
          Browse all integrations
        </button>
      </div>

      {/* ✅ Global styles so nothing “scopes away” */}
      <style jsx global>{`
        .marquee-track {
          animation: marquee var(--marquee-duration, 22s) linear infinite;
          transform: translate3d(0, 0, 0);
        }
        .marquee-reverse {
          animation-direction: reverse;
        }
        section:hover .marquee-track {
          animation-play-state: paused;
        }
        @keyframes marquee {
          from {
            transform: translateX(0);
          }
          to {
            transform: translateX(-50%);
          }
        }
      `}</style>
    </section>
  );
}


const useCaseCards = [
  { title: "IT Ops", text: "On-board new employees", icon: "⚡", active: true },
  { title: "Sec Ops", text: "Enrich security incident tickets", icon: "⚡" },
  { title: "Dev Ops", text: "Convert natural language into API calls", icon: "⚡" },
  { title: "Sales", text: "Generate customer insights from reviews", icon: "⚡" },
  { title: "You", text: "Watch this video to hear our pitch", icon: "▶" },
];

function UseCaseCardsOverlay() {
  return (
    <div className="absolute left-0 right-0 top-0 z-10 px-3 sm:px-4">
      <div
        className="
          mx-auto max-w-6xl
          rounded-[26px]
          border border-white/10
          bg-white/[0.03]
          p-3
          shadow-[0_0_0_1px_rgba(255,255,255,0.04)_inset]
          backdrop-blur
        "
      >
        <div className="grid gap-3 md:grid-cols-5">
          {useCaseCards.map((c) => (
            <div
              key={c.title}
              className={[
                "rounded-2xl border px-5 py-4",
                "shadow-[0_0_0_1px_rgba(255,255,255,0.03)_inset]",
                c.active
                  ? "border-white/10 bg-[radial-gradient(120%_120%_at_0%_0%,rgba(168,85,247,0.35),rgba(99,102,241,0.14),rgba(0,0,0,0.12))]"
                  : "border-white/10 bg-white/[0.02]",
              ].join(" ")}
            >
              <div className="text-sm font-semibold text-white/90">
                {c.title} <span className="font-normal text-white/60">can</span>
              </div>

              <div className="mt-2 flex items-start gap-2 text-sm text-white/70">
                <span className="mt-[2px] inline-flex h-5 w-5 items-center justify-center rounded-md bg-white/[0.06] ring-1 ring-white/10">
                  <span className="text-xs">{c.icon}</span>
                </span>
                <span className="leading-relaxed">{c.text}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ✅ Use this block where you want the image + overlay cards
export function WorkflowImageWithCards() {
  return (
    <div className="mt-12">
      <div
        className="
          relative
          mx-auto max-w-6xl
          overflow-hidden
          rounded-[28px]
          border border-white/10
          bg-white/[0.03]
          shadow-[0_0_0_1px_rgba(255,255,255,0.04)_inset]
        "
      >
        {/* 5-card overlay */}
        <UseCaseCardsOverlay />

        {/* Image area (add top padding so the overlay doesn't cover the image) */}
        <div className="pt-[120px] sm:pt-[110px]">
          {/* <div className="relative aspect-[16/9] w-full"> */}
            {/* <Image
              src="/images/ai-hero-workflow.png" // <-- make sure this exists in /public/images/
              alt="Workflow preview"
              fill
              className="object-cover"
              priority
            /> */}
          {/* </div> */}
        </div>
      </div>
    </div>
  );
}
