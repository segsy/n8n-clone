// app/page.tsx
import Link from "next/link";
import { SiteBackground, Container, GlassCard } from "@/components/site-shell";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ArrowRight, Check } from "lucide-react";
import { WorkflowImageWithCards } from "@/lib/utils/marketing/IntegrationsGrid";

import Image from "next/image";
import { ChevronDown } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
function GradientWord({ children }: { children: string }) {
  return (
    <span className="bg-[linear-gradient(90deg,#B9B5FF,#FF8A26)] bg-clip-text text-transparent">
      {children}
    </span>
  );
}

export default function HomePage() {
  return (
    <SiteBackground>
      <SiteHeader />

      <main>
        <Container className="py-10 sm:py-14">
          {/* HERO */}
          <section className="relative">
            <div className="mx-auto max-w-3xl text-center">
              <Badge className="rounded-full border-white/10 bg-white/[0.05] px-4 py-1 text-white/80">
                Flexible AI workflow automation
              </Badge>

              <h1 className="mt-6 text-balance text-4xl font-semibold tracking-tight sm:text-5xl">
                Flexible AI workflow automation{" "}
                <span className="block">
                  <GradientWord>for technical teams</GradientWord>
                </span>
              </h1>
              

              <p className="mt-5 text-pretty text-base leading-relaxed text-white/65 sm:text-lg">
                Build with the precision of code or the speed of drag-n-drop.
                Host with on-prem control or in-the-cloud convenience. Run
                multi-step AI agents and integrate apps with confidence.
              </p>

              <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
                <Button className="h-12 w-full rounded-2xl bg-[linear-gradient(90deg,#FF8A26,#FF3D2E)] px-6 text-white shadow-[0_14px_60px_rgba(255,110,30,0.25)] hover:opacity-95 sm:w-auto">
                  Get started for free
                </Button>
                <Button
                  variant="outline"
                  className="h-12 w-full rounded-2xl border-white/15 bg-white/[0.03] px-6 text-white hover:bg-white/[0.06] sm:w-auto"
                >
                  Talk to sales
                </Button>
              </div>

              {/* HERO workflow image placeholder */}
<div className="mt-10">
  
  <div
    className="
      relative overflow-hidden rounded-[28px]
      border border-white/10 bg-white/[0.03]
      shadow-[0_0_0_1px_rgba(255,255,255,0.04)_inset]
    "
  >
    
    {/* image frame */}
    <WorkflowImageWithCards />
      
    <div className="relative aspect-[16/9] w-full">
    
      <div
        className="
          absolute inset-0
          bg-[radial-gradient(60%_60%_at_50%_0%,rgba(255,138,38,0.18),transparent_60%)]
        "
      />
      <img
        src="/images/ai-hero-workflow.webp"
    
        className="absolute block align-middle inset-0 h-full w-full object-cover"
        loading="lazy"
        draggable={false}
      />
    </div>

    {/* optional caption bar (can remove) */}
    <div className="flex items-center justify-between gap-3 border-t border-white/10 px-5 py-4">
      <div className="text-sm text-white/70">
        form submission → AI agent → conditional routing → Slack actions
      </div>
      <div className="rounded-full bg-white/[0.06] px-3 py-1 text-xs text-white/60 ring-1 ring-white/10">
        Workflow preview
      </div>
    </div>
  </div>
</div>
<h2 className="mt-10 text-2xl font-semibold tracking-tight sm:text-3xl">The world's most popular workflow automation platform for technical teams including<span className="text-[#FF8A26]"> AI workflows</span></h2>




              {/* mini stats cards like screenshot blocks */}
              <div className="mt-10 grid gap-4 sm:grid-cols-3">
                {[
                  { title: "Top 50 Github.", desc: "Our 171k stars place us among the most popular projects." },
                  { title: "4.9/5 stars on G2.", desc: 'To quote “A solid automation tool that just works.”' },
                  { title: "200k+ community members.", desc: "This wouldn’t be possible without you." },
                ].map((x) => (
                  <GlassCard key={x.title} className="p-5 text-left">
                    <p className="text-sm font-semibold text-white/90">{x.title}</p>
                    <p className="mt-2 text-sm leading-relaxed text-white/60">
                      {x.desc}
                    </p>
                  </GlassCard>
                ))}
              </div>
            </div>
          </section>

          {/* INTEGRATIONS */}
          <section id="product" className="mt-16">
            <div className="text-center">
              <h2 className="text-balance text-3xl font-semibold tracking-tight sm:text-4xl">
                Plug AI into your own data{" "}
                <span className="block text-[#FF8A26]">+ over 500 integrations</span>
              </h2>
            </div>

            <GlassCard className="mt-8 p-6 sm:p-8">
              <div className="grid grid-cols-4 gap-3 sm:grid-cols-6">
                {Array.from({ length: 12 }).map((_, i) => (
                  <div
                    key={i}
                    className="aspect-square rounded-2xl bg-white/[0.05] ring-1 ring-white/10"
                  />
                ))}
              </div>

              <div className="mt-8 flex justify-center">
                <Button
                  variant="secondary"
                  className="h-11 rounded-2xl bg-[linear-gradient(90deg,#1F7AE0,#6A45FF)] text-white hover:opacity-95"
                >
                  Browse all integrations
                </Button>
              </div>
            </GlassCard>
          </section>

          {/* FEATURE CARDS like the big rounded cards */}
          <section className="mt-16 grid gap-6 lg:grid-cols-2">
            <GlassCard className="p-7 sm:p-9">
              <Badge className="rounded-full border-white/10 bg-white/[0.05] px-3 py-1 text-white/70">
                flowwhip embed
              </Badge>
              <h3 className="mt-4 text-2xl font-semibold">
                Automation <span className="text-white/70">for your</span> customers
              </h3>
              <p className="mt-3 text-white/60">
                Wow your customers with access to 500+ app integrations to automate
                their own workflows — your branding, our white-labelled tech.
              </p>
              <div className="mt-8">
                <Button className="h-11 rounded-2xl bg-[linear-gradient(90deg,#1F7AE0,#6A45FF)] text-white hover:opacity-95">
                  Explore flowwhip embed
                </Button>
              </div>
            </GlassCard>

            <GlassCard className="p-7 sm:p-9">
              <Badge className="rounded-full border-white/10 bg-white/[0.05] px-3 py-1 text-white/70">
                Enterprise-ready
              </Badge>
              <h3 className="mt-4 text-2xl font-semibold">
                Secure. Reliable. <span className="text-white/70">Collaborative.</span>
              </h3>
              <p className="mt-3 text-white/60">
                Remove inefficiencies across your org by rolling out automation as reliably
                as you deploy code. Run air-gapped on your servers or on a secure cloud.
              </p>
              <div className="mt-8 flex gap-3">
                <Button className="h-11 rounded-2xl bg-[linear-gradient(90deg,#1F7AE0,#6A45FF)] text-white hover:opacity-95">
                  Explore flowwhip for enterprise
                </Button>
                <Button
                  variant="outline"
                  className="h-11 rounded-2xl border-white/15 bg-white/[0.03] text-white hover:bg-white/[0.06]"
                >
                  Talk to sales
                </Button>
              </div>
            </GlassCard>
          </section>

          {/* SELF HOST SECTION */}
          <section id="enterprise" className="mt-16">
            <GlassCard className="p-8 sm:p-10">
              <h3 className="text-2xl font-semibold sm:text-3xl">
                Self-host everything — including AI models
              </h3>
              <p className="mt-3 text-white/60">
                Protect your data by deploying on-prem.
              </p>

              <ul className="mt-6 space-y-3 text-white/70">
                {[
                  "Deploy with Docker",
                  "Access the entire source code on GitHub",
                  "Hosted version also available",
                ].map((x) => (
                  <li key={x} className="flex items-start gap-3">
                    <span className="mt-0.5 inline-flex h-6 w-6 items-center justify-center rounded-full bg-white/[0.06] ring-1 ring-white/10">
                      <Check className="h-4 w-4 text-white/90" />
                    </span>
                    <span>{x}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Button className="h-11 rounded-2xl bg-[linear-gradient(90deg,#1F7AE0,#6A45FF)] text-white hover:opacity-95">
                  Explore AI <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
                <Button
                  variant="outline"
                  className="h-11 rounded-2xl border-white/15 bg-white/[0.03] text-white hover:bg-white/[0.06]"
                >
                  See full product overview
                </Button>
              </div>
            </GlassCard>
          </section>

          {/* CTA */}
          <section id="community" className="mt-16">
            <GlassCard className="p-8 sm:p-10">
              <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
                <div>
                  <h3 className="text-2xl font-semibold sm:text-3xl">
                    Run. Tweak. Repeat
                  </h3>
                  <p className="mt-2 text-white/60">
                    Re-run steps, mock data, debug fast — and ship workflows confidently.
                  </p>
                </div>
                <div className="flex w-full gap-3 sm:w-auto">
                  <Button className="h-11 w-full rounded-2xl bg-[linear-gradient(90deg,#FF8A26,#FF3D2E)] text-white hover:opacity-95 sm:w-auto">
                    Get started
                  </Button>
                  <Link
                    href="/pricing"
                    className="inline-flex h-11 w-full items-center justify-center rounded-2xl border border-white/15 bg-white/[0.03] px-4 text-white hover:bg-white/[0.06] sm:w-auto"
                  >
                    View pricing
                  </Link>
                </div>
              </div>
            </GlassCard>
          </section>
        </Container>

        <SiteFooter />
      </main>
    </SiteBackground>
  );
}
