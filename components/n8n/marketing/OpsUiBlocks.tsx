// components/n8n/marketing/OpsUiBlocks.tsx
// Drop-in UI blocks (IT Ops FAQ + RAG FAQ + Security Ops cards) with:
// ✅ inner rounded “frame” shadow + vignette
// ✅ subtle auto “scrolling canvas” inside image frames
// ✅ spacing/typography aligned to the screenshots (big left title, right accordion list)

import * as React from "react"
import Image from "next/image"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"


import { cn } from "@/lib/utils"

// 1) Put your uploaded screenshots into /public and use these paths:
const ASSETS = {
  // IT Ops (example)
  itopsFlow: "/refs/itops/itops.png",
  // RAG (example)
  ragFlow: "/refs/rag/ragfaq.png",
  // SecOps (example)
  secopsCard1: "/refs/secops/secops3.png",
  secopsCard2: "/refs/secops/secops6.png",
  secopsCard3: "/refs/secops/secops11.png",
}

type FaqItem = { q: string; a: React.ReactNode }

const itOpsFaq: FaqItem[] = [
  {
    q: "Where can I watch?",
    a: (
      <p className="text-white/75 leading-relaxed">
        IT ops automation involves using software and technology to automate routine IT operations tasks, such as helpdesk,
        ticketing, employee lifecycle, alerts and incidents. This reduces the need for manual intervention, increases
        efficiency, and minimizes human error.
      </p>
    ),
  },
  {
    q: "What is an example of automation in IT Ops?",
    a: (
      <p className="text-white/75 leading-relaxed">
        Automation can create and route tickets, power chatbots for common requests, automate onboarding/offboarding access,
        and detect/respond to incidents to reduce downtime.
      </p>
    ),
  },
  {
    q: "How do I get started with IT Ops automation in n8n?",
    a: (
      <p className="text-white/75 leading-relaxed">
        Start with n8n Cloud (no install) or self-host via Docker/Node for more control. Then connect your ticketing,
        monitoring, and chat tools and build workflows with triggers + actions.
      </p>
    ),
  },
  {
    q: "What are the performance limits of n8n?",
    a: (
      <ul className="text-white/75 leading-relaxed list-disc pl-5 space-y-2">
        <li>
          <span className="text-white">Standard plan:</span> depends on resources and workflow complexity.
        </li>
        <li>
          <span className="text-white">Self-hosted:</span> scale horizontally with multiple instances.
        </li>
        <li>
          <span className="text-white">Benchmarking:</span> measure throughput for your specific use case.
        </li>
      </ul>
    ),
  },
  {
    q: "Is n8n secure for IT automation cases? Where is my data stored?",
    a: (
      <p className="text-white/75 leading-relaxed">
        Hosted plans store data in-region; self-hosted gives you full control. Follow your org’s policies for encryption,
        access control, and network isolation.
      </p>
    ),
  },
  {
    q: "What are executions (and why are they more powerful than on other products)?",
    a: (
      <p className="text-white/75 leading-relaxed">
        An execution is one full run of a workflow. Whether it has 3 steps or 300, it’s still a single execution—so pricing
        is more predictable than per-step billing.
      </p>
    ),
  },
]

const ragFaq: FaqItem[] = [
  {
    q: "Why use RAG applications?",
    a: (
      <ul className="text-white/75 leading-relaxed list-disc pl-5 space-y-2">
        <li>
          <span className="text-white">Fresh, domain data:</span> ground answers in your sources.
        </li>
        <li>
          <span className="text-white">Better trust:</span> reduces hallucinations with citations/grounding.
        </li>
        <li>
          <span className="text-white">Cost-effective:</span> inject retrieval logic instead of retraining.
        </li>
      </ul>
    ),
  },
  {
    q: "What is agentic RAG?",
    a: (
      <p className="text-white/75 leading-relaxed">
        Agentic RAG adds tool-using agents that pick the right tool (DB/search/APIs) and validate outputs, rather than only
        retrieving chunks.
      </p>
    ),
  },
  {
    q: "What is a vector store?",
    a: (
      <p className="text-white/75 leading-relaxed">
        A vector store indexes embeddings so you can retrieve semantically similar documents quickly for grounded answers.
      </p>
    ),
  },
  {
    q: "Can I build a RAG workflow without coding?",
    a: (
      <p className="text-white/75 leading-relaxed">
        Yes—compose ingestion, chunking, embeddings, retrieval, and chat steps visually. Add code only when you need custom
        logic.
      </p>
    ),
  },
  {
    q: "How does RAG improve accuracy?",
    a: (
      <p className="text-white/75 leading-relaxed">
        By retrieving relevant context at request-time, the model relies less on vague or outdated training data.
      </p>
    ),
  },
]

/** ---------- Shared visuals ---------- **/

function SectionShell({
  children,
  className,
}: {
  children: React.ReactNode
  className?: string
}) {
  return (
    <section
      className={cn(
        "relative overflow-hidden bg-[#07060b] py-20 sm:py-24",
        className
      )}
    >
      {/* backdrop haze */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(60%_60%_at_50%_40%,rgba(124,58,237,0.22),transparent_60%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(55%_55%_at_20%_30%,rgba(244,63,94,0.14),transparent_60%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(55%_55%_at_80%_70%,rgba(249,115,22,0.12),transparent_60%)]" />
      </div>

      <div className="relative mx-auto w-full max-w-[1240px] px-6">
        {children}
      </div>
    </section>
  )
}

function EyebrowPill({ label }: { label: string }) {
  return (
    <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-white/70">
      <span className="inline-flex h-5 w-5 items-center justify-center rounded-full border border-white/10 bg-white/5">
        ?
      </span>
      {label}
    </div>
  )
}

function BigLeftTitle({
  eyebrow,
  title,
}: {
  eyebrow: string
  title: React.ReactNode
}) {
  return (
    <div className="space-y-5">
      <EyebrowPill label={eyebrow} />
      <h2 className="text-[48px] leading-[1.05] tracking-[-0.02em] text-white/85 sm:text-[56px]">
        {title}
      </h2>
    </div>
  )
}

/**
 * “Inner rounded frame shadow + vignette” + subtle moving canvas
 * - The pan effect is intentionally tiny (like the n8n site)
 */
function FramedMovingImage({
  src,
  alt,
  className,
}: {
  src: string
  alt: string
  className?: string
}) {
  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-[26px] border border-white/10 bg-white/[0.03] p-2",
        // outer glow
        "shadow-[0_0_0_1px_rgba(255,255,255,0.06),0_30px_90px_rgba(0,0,0,0.65)]",
        className
      )}
    >
      {/* inner frame */}
      <div className="relative overflow-hidden rounded-[20px] bg-black">
        {/* moving canvas */}
        <div className="absolute inset-0 animate-[n8n_pan_12s_ease-in-out_infinite] will-change-transform">
          <Image
            src={src}
            alt={alt}
            fill
            className="object-cover opacity-[0.95]"
            priority={false}
          />
        </div>

        {/* vignette + inner shadow */}
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute inset-0 shadow-[inset_0_0_0_1px_rgba(255,255,255,0.10)] rounded-[20px]" />
          <div className="absolute inset-0 bg-[radial-gradient(120%_90%_at_50%_50%,transparent_40%,rgba(0,0,0,0.55)_85%)]" />
          <div className="absolute inset-0 bg-[linear-gradient(to_bottom,rgba(0,0,0,0.35),transparent_35%,transparent_65%,rgba(0,0,0,0.45))]" />
        </div>

        <div className="relative aspect-[16/9] sm:aspect-[16/8]" />
      </div>

      <style jsx global>{`
        @keyframes n8n_pan {
          0% { transform: translate3d(0px, 0px, 0); }
          50% { transform: translate3d(-10px, -8px, 0); }
          100% { transform: translate3d(0px, 0px, 0); }
        }
      `}</style>
    </div>
  )
}

/** Accordion that matches the screenshot spacing */
function N8nAccordion({ items }: { items: FaqItem[] }) {
  return (
    <Accordion type="single" collapsible className="w-full">
      {items.map((it, idx) => (
        <AccordionItem
          key={it.q}
          value={`item-${idx}`}
          className="border-b border-white/10"
        >
          <AccordionTrigger
            className={cn(
              "py-7 text-left text-[22px] font-medium leading-tight text-white/90 hover:no-underline",
              // keep right icon aligned + spacing like screenshot
              "[&>svg]:h-5 [&>svg]:w-5 [&>svg]:text-white/80"
            )}
          >
            {it.q}
          </AccordionTrigger>
          <AccordionContent className="pb-7 pt-0">
            <div className="max-w-[56ch]">{it.a}</div>
          </AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  )
}

/** ---------- 1) IT Ops FAQ section (left title + right accordion) ---------- **/

export function ItOpsFaqSection() {
  return (
    <SectionShell>
      <div className="grid grid-cols-1 gap-14 lg:grid-cols-[420px_1fr] lg:gap-20">
        <BigLeftTitle
          eyebrow="FAQs"
          title={
            <>
              FAQs about IT
              <br />
              Ops automation
            </>
          }
        />

        <div className="pt-2">
          <N8nAccordion items={itOpsFaq} />
        </div>
      </div>

      {/* Optional: drop the card in the same section (same spacing language) */}
      <div className="mt-16">
        <FramedMovingImage
          src={ASSETS.itopsFlow}
          alt="IT Ops workflow preview"
          className="mx-auto max-w-[980px]"
        />
      </div>
    </SectionShell>
  )
}

/** ---------- 2) RAG FAQ section (same layout + drop card in section) ---------- **/

export function RagFaqSection() {
  return (
    <SectionShell>
      <div className="grid grid-cols-1 gap-14 lg:grid-cols-[420px_1fr] lg:gap-20">
        <BigLeftTitle
          eyebrow="FAQs"
          title={
            <>
              Yes, we’re SOC2
              <br />
              certified. And
              <br />
              other answers
            </>
          }
        />

        <div className="pt-2">
          <N8nAccordion items={ragFaq} />
        </div>
      </div>

      <div className="mt-16">
        <FramedMovingImage
          src={ASSETS.ragFlow}
          alt="RAG workflow preview"
          className="mx-auto max-w-[980px]"
        />
      </div>
    </SectionShell>
  )
}

/** ---------- 3) Security Ops cards (match the “As serious about security…” area) ---------- **/

type Card = { title: string; body: string; img?: string }

const secOpsCards: Card[] = [
  {
    title: "Encrypted credentials store",
    body: "Keep secrets locked down with encryption and least-privilege access patterns across workflows.",
    img: ASSETS.secopsCard1,
  },
  {
    title: "Self-hostable",
    body: "Run on your own infra for maximum control, data residency, and network isolation.",
    img: ASSETS.secopsCard2,
  },
  {
    title: "Auditable source code",
    body: "Source-available code means you can validate how things work and meet compliance requirements.",
    img: ASSETS.secopsCard3,
  },
  {
    title: "German security standards",
    body: "Privacy-first mindset with rigorous security practices and a culture built around trust.",
  },
]

function GlassCard({ c }: { c: Card }) {
  return (
    <div
      className={cn(
        "group relative overflow-hidden rounded-[26px] border border-white/10 bg-white/[0.03] p-7",
        "shadow-[0_0_0_1px_rgba(255,255,255,0.06),0_30px_80px_rgba(0,0,0,0.55)]"
      )}
    >
      {/* subtle vignette / haze */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(120%_120%_at_50%_10%,rgba(255,255,255,0.08),transparent_55%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(80%_80%_at_80%_30%,rgba(124,58,237,0.10),transparent_60%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(90%_90%_at_20%_70%,rgba(244,63,94,0.08),transparent_60%)]" />
      </div>

      {c.img ? (
        <div className="mb-8">
          <FramedMovingImage src={c.img} alt={c.title} className="p-2" />
        </div>
      ) : (
        <div className="mb-10 h-16" />
      )}

      <div className="relative space-y-3">
        <h3 className="text-[22px] font-medium leading-tight text-white/90">
          {c.title}
        </h3>
        <p className="text-[15px] leading-relaxed text-white/70 max-w-[52ch]">
          {c.body}
        </p>
      </div>
    </div>
  )
}

export function SecurityOpsCardsSection() {
  return (
    <SectionShell>
      <div className="mx-auto max-w-[980px] text-center">
        <h2 className="text-[44px] leading-[1.05] tracking-[-0.02em] text-white/80 sm:text-[56px]">
          As serious about security as you are
        </h2>
      </div>

      <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-2">
        {secOpsCards.map((c) => (
          <GlassCard key={c.title} c={c} />
        ))}
      </div>
    </SectionShell>
  )
}
