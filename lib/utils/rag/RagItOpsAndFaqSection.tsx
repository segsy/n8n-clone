// =====================
// RAG + IT OPS CARDS + FAQ SECTION (n8n-style)
// - Inner rounded frame + shadow + vignette
// - Subtle auto-scroll image (moving canvas)
// - Spacing/typography aligned across cards + FAQ
// =====================

import React from "react";

function UseCaseCard({
  label,
  title,
  description,
  imageSrc,
}: {
  label: string;
  title: string;
  description: string;
  imageSrc: string;
}) {
  return (
    <div className="group relative overflow-hidden rounded-[28px] border border-white/10 bg-[#0b0713] shadow-[0_40px_140px_rgba(0,0,0,0.65)]">
      {/* background glow */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(900px_420px_at_30%_-20%,rgba(123,97,255,0.22),transparent_60%),radial-gradient(700px_380px_at_75%_0%,rgba(255,120,55,0.12),transparent_55%)]" />

      <div className="relative p-6">
        {/* inner rounded frame */}
        <div className="relative overflow-hidden rounded-[22px]">
          <div className="pointer-events-none absolute inset-0 rounded-[22px] border border-white/10 shadow-[inset_0_0_0_1px_rgba(255,255,255,0.04),inset_0_-120px_220px_rgba(0,0,0,0.72)]" />
          {/* vignette */}
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(120%_120%_at_50%_35%,rgba(0,0,0,0)_36%,rgba(0,0,0,0.55)_82%,rgba(0,0,0,0.92)_100%)]" />

          <div className="relative h-[260px] bg-black/40">
            <img
              src={imageSrc}
              alt=""
              className="usecase-scroll absolute left-0 top-0 h-[120%] w-full object-cover"
            />
          </div>
        </div>

        <div className="pt-7">
          <span className="inline-flex items-center rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 text-[12px] font-medium text-white/70">
            {label}
          </span>
          <h3 className="mt-4 text-[28px] font-semibold tracking-[-0.02em] text-white">
            {title}
          </h3>
          <p className="mt-4 text-[15.5px] leading-[1.75] text-white/60">
            {description}
          </p>
        </div>
      </div>
    </div>
  );
}

export function RagItOpsAndFaqSection() {
  const faq = [
    {
      q: "Why use RAG applications?",
      a: "Retrieval‑Augmented Generation (RAG) combines language models with external data sources instead of relying solely on internal training data — improving accuracy, trust, and relevance.",
    },
    {
      q: "What is agentic RAG?",
      a: "Agentic RAG adds smart agents that can choose tools (like databases or web search) and verify answers in dynamic workflows.",
    },
    {
      q: "Can I build a RAG workflow without coding?",
      a: "Yes. You can build an end‑to‑end RAG agent in the drag‑and‑drop builder — from uploading documents to retrieving data — without writing a single script.",
    },
    {
      q: "Which vector databases are supported?",
      a: "Pinecone, Qdrant, Supabase, Weaviate, Milvus, Zep, MongoDB Atlas, and Postgres PGVector — plus more via API/custom setups.",
    },
    {
      q: "How do I evaluate RAG applications?",
      a: "Use evaluations like similarity/exact match and LLM‑as‑a‑Judge. You can also track relevance and factual correctness to improve retrieval quality over time.",
    },
    {
      q: "How do you optimize a knowledge base?",
      a: "Keep documents fresh, re‑index new data, update stale embeddings, and maintain clean metadata so retrieval stays accurate.",
    },
  ];

  return (
    <section className="relative mx-auto max-w-7xl px-6 py-24 lg:px-8">
      <div className="grid grid-cols-1 gap-20 lg:grid-cols-2 lg:items-start">
        {/* LEFT: CARDS (match spacing/typography) */}
        <div className="space-y-6">
          <UseCaseCard
            label="RAG"
            title="Retrieval‑Augmented Generation"
            description="Build grounded AI systems that retrieve real data from vector databases, APIs, and internal knowledge bases before generating responses."
            imageSrc="/ragfaq.PNG"
          />

          <UseCaseCard
            label="IT Operations"
            title="IT Ops automation that actually scales"
            description="Reduce repetitive work, triage incidents faster, and keep teams aligned with automated runbooks, alerts, and self‑service workflows."
            imageSrc="/itops.PNG"
          />
        </div>

        {/* RIGHT: FAQ BLOCK (same rhythm as cards) */}
        <div className="relative">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 text-sm text-white/70">
            FAQs
          </span>

          <h2 className="mt-6 text-[48px] font-semibold leading-[1.05] tracking-[-0.03em] text-white">
            Yes, we’re SOC2 certified.
            <span className="block text-white/50">And other answers</span>
          </h2>

          <div className="mt-12 divide-y divide-white/10">
            {faq.map((item) => (
              <details key={item.q} className="group py-6">
                <summary className="flex cursor-pointer items-center justify-between text-[18px] font-medium text-white">
                  <span>{item.q}</span>
                  <span className="ml-6 text-white/50 transition-transform group-open:rotate-45">
                    +
                  </span>
                </summary>
                <p className="mt-4 max-w-2xl text-[15.5px] leading-[1.75] text-white/60">
                  {item.a}
                </p>
              </details>
            ))}
          </div>
        </div>
      </div>

      {/* local styles for subtle auto-scroll */}
      <style jsx>{`
        .usecase-scroll {
          animation: usecaseScroll 10s ease-in-out infinite;
          transform: translateY(0%);
          will-change: transform;
        }
        @keyframes usecaseScroll {
          0% {
            transform: translateY(0%);
          }
          50% {
            transform: translateY(-10%);
          }
          100% {
            transform: translateY(0%);
          }
        }
      `}</style>
    </section>
  );
}
