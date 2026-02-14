import Image from "next/image"
import Link from "next/link"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"

type Card = {
  eyebrow: string
  title: string
  description: string
  href?: string
  media?: { src: string; alt: string }
}

type Faq = { q: string; a: string }

function SectionShell({
  eyebrow,
  heading,
  subheading,
  children,
}: {
  eyebrow?: string
  heading: string
  subheading?: string
  children: React.ReactNode
}) {
  return (
    <section className="relative">
      <div className="mx-auto w-full max-w-6xl px-6 py-16 md:py-20">
        <div className="mx-auto max-w-3xl text-center">
          {eyebrow ? (
            <p className="text-sm font-semibold tracking-wide text-orange-400">{eyebrow}</p>
          ) : null}
          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-white md:text-5xl">
            {heading}
          </h2>
          {subheading ? (
            <p className="mt-4 text-sm leading-6 text-white/70 md:text-base">{subheading}</p>
          ) : null}
        </div>

        <div className="mt-10 md:mt-12">{children}</div>
      </div>
    </section>
  )
}

function UseCaseCard({ card }: { card: Card }) {
  const Wrapper = card.href ? Link : ("div" as any)
  const wrapperProps = card.href ? { href: card.href } : {}

  return (
    <Wrapper
      {...wrapperProps}
      className="group relative overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03] p-7 shadow-[0_0_0_1px_rgba(255,255,255,0.02)] backdrop-blur transition hover:border-white/15"
    >
      {/* subtle glow */}
      <div className="pointer-events-none absolute inset-0 opacity-0 transition group-hover:opacity-100">
        <div className="absolute -top-24 left-1/2 h-56 w-56 -translate-x-1/2 rounded-full bg-orange-500/10 blur-3xl" />
        <div className="absolute -bottom-24 left-1/2 h-56 w-56 -translate-x-1/2 rounded-full bg-purple-500/10 blur-3xl" />
      </div>

      <div className="relative z-10">
        <p className="text-sm font-semibold text-orange-400">{card.eyebrow}</p>
        <h3 className="mt-3 text-xl font-semibold text-white md:text-2xl">{card.title}</h3>
        <p className="mt-3 text-sm leading-6 text-white/70">{card.description}</p>

        {card.media ? (
          <div className="mt-6 overflow-hidden rounded-2xl border border-white/10 bg-black/30">
            <Image
              src={card.media.src}
              alt={card.media.alt}
              width={1200}
              height={700}
              className="h-auto w-full object-cover"
              priority={false}
            />
          </div>
        ) : null}
      </div>
    </Wrapper>
  )
}

function UseCaseCards({ cards }: { cards: Card[] }) {
  return (
    <div className="grid gap-6 md:grid-cols-2">
      {cards.map((c) => (
        <UseCaseCard key={c.title} card={c} />
      ))}
    </div>
  )
}

function FAQBlock({ faqs, defaultOpen }: { faqs: Faq[]; defaultOpen?: string }) {
  return (
    <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-6 md:p-8">
      <Accordion type="single" collapsible defaultValue={defaultOpen}>
        {faqs.map((f, idx) => (
          <AccordionItem key={f.q} value={`item-${idx}`} className="border-white/10">
            <AccordionTrigger className="text-left text-white hover:no-underline">
              {f.q}
            </AccordionTrigger>
            <AccordionContent className="text-white/70">{f.a}</AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </div>
  )
}

/**
 * Drop this whole component into your "Use cases" pages:
 * - IT Ops
 * - SecOps
 * - Embedded automation
 */
export function UseCaseSection({
  eyebrow,
  heading,
  subheading,
  cards,
  faqs,
  faqTitle = "FAQs",
}: {
  eyebrow?: string
  heading: string
  subheading?: string
  cards: Card[]
  faqs: Faq[]
  faqTitle?: string
}) {
  return (
    <SectionShell eyebrow={eyebrow} heading={heading} subheading={subheading}>
      {/* Cards */}
      <UseCaseCards cards={cards} />

      {/* Keep spacing consistent across cards + FAQ */}
      <div className="mt-10 md:mt-12">
        <div className="mb-4 flex items-center gap-2">
          <span className="inline-flex rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-xs font-semibold text-white/80">
            {faqTitle}
          </span>
        </div>
        <FAQBlock faqs={faqs} defaultOpen="item-0" />
      </div>
    </SectionShell>
  )
}
