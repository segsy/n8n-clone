"use client";

import * as React from "react";
import Image from "next/image";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

type FaqItem = { q: string; a: React.ReactNode };

function SectionWithCardAndFaq(props: {
  id?: string;
  pill: string;
  title: React.ReactNode;
  cardTitle?: string;
  cardSubtitle?: string;
  // Put your uploaded image into /public and pass: "/images/ragfaq.png"
  imageSrc: string;
  imageAlt: string;
  faqs: FaqItem[];
}) {
  const { id, pill, title, cardTitle, cardSubtitle, imageSrc, imageAlt, faqs } = props;

  return (
    <section
      id={id}
      className="relative w-full overflow-hidden py-20 sm:py-28"
    >
      {/* background glow */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -top-24 left-1/2 h-[520px] w-[820px] -translate-x-1/2 rounded-full bg-[radial-gradient(circle_at_center,rgba(168,85,247,0.18),transparent_60%)] blur-2xl" />
        <div className="absolute bottom-0 left-0 h-[420px] w-[520px] bg-[radial-gradient(circle_at_center,rgba(249,115,22,0.12),transparent_60%)] blur-2xl" />
      </div>

      <div className="relative mx-auto max-w-6xl px-6">
        <div className="grid items-start gap-12 lg:grid-cols-12">
          {/* Left: heading */}
          <div className="lg:col-span-5">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-medium text-white/80">
              <span className="inline-block h-2 w-2 rounded-full bg-white/30" />
              {pill}
            </div>

            <h2 className="mt-6 text-5xl font-semibold leading-[1.04] tracking-[-0.02em] text-white sm:text-6xl">
              <span className="text-white/90">{title}</span>
            </h2>
          </div>

          {/* Right: card + FAQ */}
          <div className="lg:col-span-7">
            <div className="space-y-10">
              <ScrollingFrameCard
                title={cardTitle}
                subtitle={cardSubtitle}
                imageSrc={imageSrc}
                imageAlt={imageAlt}
              />

              <FaqBlock faqs={faqs} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function ScrollingFrameCard(props: {
  title?: string;
  subtitle?: string;
  imageSrc: string;
  imageAlt: string;
}) {
  const { title, subtitle, imageSrc, imageAlt } = props;

  return (
    <div className="relative">
      {/* Outer rounded “frame” + subtle gradient edge */}
      <div className="rounded-[28px] border border-white/10 bg-[linear-gradient(180deg,rgba(255,255,255,0.08),rgba(255,255,255,0.02))] p-3 shadow-[0_30px_80px_-40px_rgba(0,0,0,0.9)]">
        {/* Inner frame */}
        <div className="relative overflow-hidden rounded-[22px] bg-black/40 shadow-[inset_0_1px_0_rgba(255,255,255,0.08),inset_0_-1px_0_rgba(255,255,255,0.06)]">
          {/* Optional text area (kept minimal like n8n) */}
          {(title || subtitle) && (
            <div className="pointer-events-none absolute left-5 top-5 z-10">
              {title && <div className="text-sm font-semibold text-white/95">{title}</div>}
              {subtitle && <div className="mt-1 text-xs text-white/65">{subtitle}</div>}
            </div>
          )}

          {/* moving canvas */}
          <div className="relative h-[320px] w-full sm:h-[360px]">
            <div className="absolute inset-0 will-change-transform animate-[canvasScroll_12s_ease-in-out_infinite]">
              <Image
                src={imageSrc}
                alt={imageAlt}
                fill
                className="object-cover object-top"
                priority={false}
              />
            </div>

            {/* vignette */}
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(0,0,0,0)_30%,rgba(0,0,0,0.35)_70%,rgba(0,0,0,0.55)_100%)]" />
            {/* faint grid noise */}
            <div className="pointer-events-none absolute inset-0 opacity-[0.10] mix-blend-overlay [background-image:radial-gradient(rgba(255,255,255,0.20)_1px,transparent_1px)] [background-size:18px_18px]" />
          </div>
        </div>
      </div>

      <style jsx global>{`
        @keyframes canvasScroll {
          0% { transform: translateY(0px) scale(1.02); }
          50% { transform: translateY(-18px) scale(1.02); }
          100% { transform: translateY(0px) scale(1.02); }
        }
      `}</style>
    </div>
  );
}

function FaqBlock({ faqs }: { faqs: FaqItem[] }) {
  return (
    <div className="rounded-2xl">
      {/* The “lines + spacing” like the screenshot */}
      <Accordion type="single" collapsible className="w-full">
        {faqs.map((item, idx) => (
          <AccordionItem
            key={idx}
            value={`item-${idx}`}
            className="border-b border-white/10 py-1"
          >
            {/* Match n8n typography: medium, roomy row height */}
            <AccordionTrigger className="py-6 text-left text-[17px] font-medium leading-snug text-white/90 hover:no-underline">
              <span className="pr-6">{item.q}</span>
            </AccordionTrigger>

            <AccordionContent className="pb-7 pt-0 text-[14px] leading-relaxed text-white/70">
              {item.a}
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </div>
  );
}

