"use client";

import * as React from "react";
import Image from "next/image";
import { motion } from "framer-motion";

type RagCard = {
  eyebrow?: string;
  title: string;
  description: string;
  media?: {
    src: string;
    alt: string;
  };
  badges?: { label: string; tone?: "purple" | "orange" | "blue" }[];
  cta?: { label: string; href: string };
};

const cards: RagCard[] = [
  {
    eyebrow: "RAG performance",
    title: "Easily evaluate RAG document relevance",
    description:
      "Run a test dataset through your workflow and score outputs to validate that your agent retrieves reliable information.",
    media: { src: "/rag/rag-evals.png", alt: "RAG evaluations dashboard" },
    badges: [
      { label: "Evaluations", tone: "purple" },
      { label: "Dataset runs", tone: "blue" },
    ],
    cta: { label: "Explore evaluations", href: "#evaluations" },
  },
  {
    eyebrow: "Security",
    title: "Level up data security with local deployment",
    description:
      "Deploy RAG apps with local AI services (e.g., Ollama) for maximum privacy and offline functionality.",
    media: { src: "/rag/local-deploy.png", alt: "Local deployment workflow" },
    badges: [{ label: "Local LLM", tone: "orange" }],
    cta: { label: "Learn local setup", href: "#local" },
  },
  {
    eyebrow: "Template library",
    title: "RAG workflow template library",
    description:
      "Start from proven building blocks and tailor them to your use case. Ship faster with community templates.",
    media: { src: "/rag/templates.png", alt: "RAG template cards" },
    badges: [
      { label: "Templates", tone: "purple" },
      { label: "6000+ flows", tone: "blue" },
    ],
    cta: { label: "Browse RAG templates", href: "#templates" },
  },
  {
    eyebrow: "Video tutorials",
    title: "RAG agent video tutorials",
    description:
      "Watch popular walkthroughs on building production-ready RAG workflows, from beginner to pro.",
    media: { src: "/rag/tutorials.png", alt: "RAG tutorial video cards" },
    badges: [{ label: "Video", tone: "orange" }],
    cta: { label: "Watch tutorials", href: "#tutorials" },
  },
];

function cn(...classes: Array<string | false | undefined | null>) {
  return classes.filter(Boolean).join(" ");
}

function Badge({ label, tone = "purple" }: { label: string; tone?: "purple" | "orange" | "blue" }) {
  const toneMap = {
    purple:
      "border-white/10 bg-white/5 text-white/80 shadow-[0_0_0_1px_rgba(255,255,255,0.06)]",
    orange:
      "border-orange-500/20 bg-orange-500/10 text-orange-100/90 shadow-[0_0_0_1px_rgba(255,140,0,0.18)]",
    blue: "border-blue-500/20 bg-blue-500/10 text-blue-100/90 shadow-[0_0_0_1px_rgba(80,120,255,0.18)]",
  } as const;

  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-3 py-1 text-xs font-medium border",
        toneMap[tone]
      )}
    >
      {label}
    </span>
  );
}

function MediaCard({ src, alt }: { src: string; alt: string }) {
  // Subtle “n8n-like” animated screenshot: float + tilt on hover
  return (
    <motion.div
      whileHover={{ rotate: -1.25, y: -6 }}
      transition={{ type: "spring", stiffness: 200, damping: 18 }}
      className="relative overflow-hidden rounded-3xl border border-white/10 bg-black/20 shadow-[0_20px_80px_-30px_rgba(0,0,0,0.65)]"
    >
      {/* Gradient glow */}
      <div className="pointer-events-none absolute inset-0 opacity-80">
        <div className="absolute -inset-24 bg-gradient-to-tr from-purple-500/10 via-transparent to-orange-500/10 blur-2xl" />
      </div>

      {/* Animated “floating” layer */}
      <motion.div
        animate={{ y: [0, -6, 0] }}
        transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
        className="relative"
      >
        <Image
          src={src}
          alt={alt}
          width={1400}
          height={900}
          className="h-auto w-full object-cover"
          priority={false}
        />
      </motion.div>

      {/* Soft inner border */}
      <div className="pointer-events-none absolute inset-0 rounded-3xl shadow-[inset_0_0_0_1px_rgba(255,255,255,0.08)]" />
    </motion.div>
  );
}

function RagFeatureCard({ card, index }: { card: RagCard; index: number }) {
  return (
    <motion.section
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.55, delay: index * 0.04 }}
      className="relative"
    >
      <div className="rounded-[28px] border border-white/10 bg-white/[0.03] p-6 shadow-[0_30px_120px_-70px_rgba(0,0,0,0.9)] backdrop-blur">
        {card.media ? (
          <div className="mb-6">
            <MediaCard src={card.media.src} alt={card.media.alt} />
          </div>
        ) : null}

        {card.eyebrow ? (
          <p className="mb-3 text-sm font-semibold tracking-wide text-orange-300/90">
            {card.eyebrow}
          </p>
        ) : null}

        <h3 className="text-3xl font-semibold leading-tight text-white/95 md:text-4xl">
          {card.title}
        </h3>

        <p className="mt-4 text-base leading-relaxed text-white/70 md:text-lg">
          {card.description}
        </p>

        {(card.badges?.length || card.cta) && (
          <div className="mt-6 flex flex-wrap items-center gap-3">
            {card.badges?.map((b) => (
              <Badge key={b.label} label={b.label} tone={b.tone} />
            ))}

            {card.cta ? (
              <a
                href={card.cta.href}
                className="ml-auto inline-flex items-center justify-center rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm font-semibold text-white/85 transition hover:bg-white/10"
              >
                {card.cta.label}
                <span className="ml-2 opacity-70">→</span>
              </a>
            ) : null}
          </div>
        )}
      </div>
    </motion.section>
  );
}

export default function RagSections() {
  return (
    <div className="mx-auto w-full max-w-[780px] px-5 pb-24 pt-10 md:max-w-[980px] md:px-8">
      <div className="mb-10 text-center">
        <p className="text-sm font-semibold tracking-wide text-orange-300/90">
          Common RAG use cases
        </p>
        <h2 className="mt-3 text-4xl font-semibold leading-tight text-white/95 md:text-6xl">
          Up-to-date, domain-specific data for every department
        </h2>
        <p className="mx-auto mt-5 max-w-[62ch] text-base leading-relaxed text-white/70 md:text-lg">
          Minimize irrelevant or inaccurate answers by grounding responses in your internal or
          external knowledge sources—inside one workflow.
        </p>
      </div>

      <div className="space-y-8">
        {cards.map((card, i) => (
          <RagFeatureCard key={card.title} card={card} index={i} />
        ))}
      </div>
    </div>
  );
}
