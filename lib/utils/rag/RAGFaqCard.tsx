"use client";

import * as React from "react";

// RAG FAQ Accordion Card (matches the n8n-style UI in your screenshots)
// - Dark background
// - Single-column list
// - Hairline dividers
// - Big question text
// - Plus/X toggle on the right
// - Smooth expand/collapse
export function RagFaqCard() {
  const faqs = [
    {
      q: "Can I build a RAG workflow without coding?",
      a: `Yes! With hundreds of native integrations, you can build an entire RAG agent in a drag-and-drop visual builder—from uploading to retrieving your data. Without writing a single script. For more complex agentic RAG systems, extending with code is available too.`,
    },
    {
      q: "How does RAG improve the accuracy of generative AI models?",
      a: `RAG sharpens model outputs and prevents reliance on vague or outdated training data by retrieving contextually relevant information from reliable sources.`,
    },
    {
      q: "How does RAG reduce AI hallucinations in n8n?",
      a: `RAG anchors responses in fact-based documents rather than the model’s internal memories. This reduces hallucinations by improving your data quality. It may not eliminate all errors, so you can analyze and optimize outputs using evaluation features to reduce hallucinations even further.`,
    },
    {
      q: "Which vector databases does n8n support?",
      a: `Native integrations include Pinecone, Qdrant, Supabase, Weaviate, Milvus, Zep, MongoDB Atlas, and Postgres PGVector. You can access additional vector stores via API or custom setups.`,
    },
    {
      q: "How do I evaluate RAG applications in n8n?",
      a: `You can evaluate RAG workflows using techniques like string similarity, exact match, and LLM-as-a-Judge. You can also define custom metrics (like factual correctness and document relevance) to measure the relevance of retrieved documents. For agentic RAG, you can evaluate how well the system calls its tools.`,
    },
    {
      q: "How do you optimize a knowledge base in n8n?",
      a: `Maintain fresh, well-organized documents by regularly indexing new data, updating stale embeddings, and dynamically maintaining metadata.`,
    },
  ];

  return (
    <section className="w-full max-w-2xl mx-auto">
      <div className="rounded-3xl border border-white/10 bg-gradient-to-b from-white/[0.05] to-black/20 backdrop-blur-xl shadow-[0_0_0_1px_rgba(255,255,255,0.03),0_40px_120px_rgba(0,0,0,0.6)] overflow-hidden">
        {/* Header */}
        <div className="px-6 pt-7 pb-5">
          <p className="text-sm font-medium tracking-wide text-white/60">
            Yes, we’re SOC2 certified. And other answers
          </p>
        </div>

        {/* FAQ List */}
        <div className="border-t border-white/10">
          {faqs.map((item, idx) => (
            <FaqRow key={item.q} item={item} isLast={idx === faqs.length - 1} />
          ))}
        </div>
      </div>
    </section>
  );
}

function FaqRow({
  item,
  isLast,
}: {
  item: { q: string; a: string };
  isLast: boolean;
}) {
  const [open, setOpen] = React.useState(false);
  const panelId = React.useId();

  return (
    <div className={!isLast ? "border-b border-white/10" : ""}>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-controls={panelId}
        className="w-full px-6 py-6 flex items-start gap-4 text-left"
      >
        <span className="flex-1 text-[22px] leading-snug font-semibold text-white/90">
          {item.q}
        </span>

        {/* Plus / X */}
        <span
          className={[
            "mt-1 grid place-items-center",
            "h-9 w-9 rounded-full",
            "border border-white/10",
            "bg-white/[0.04] text-white/80",
            "transition-all duration-200",
          ].join(" ")}
        >
          {/* Using CSS lines so you don't need an icon lib */}
          <span className="relative block h-4 w-4">
            <span
              className={[
                "absolute left-0 top-1/2 h-[2px] w-4 -translate-y-1/2 rounded-full bg-white/70 transition-transform duration-200",
                open ? "rotate-45" : "rotate-0",
              ].join(" ")}
            />
            <span
              className={[
                "absolute left-1/2 top-0 h-4 w-[2px] -translate-x-1/2 rounded-full bg-white/70 transition-transform duration-200",
                open ? "-rotate-45" : "rotate-0",
              ].join(" ")}
            />
          </span>
        </span>
      </button>

      {/* Answer */}
      <div
        id={panelId}
        className={[
          "grid transition-[grid-template-rows] duration-300 ease-out",
          open ? "grid-rows-[1fr]" : "grid-rows-[0fr]",
        ].join(" ")}
      >
        <div className="overflow-hidden">
          <div className="px-6 pb-7 -mt-2 text-[16px] leading-relaxed text-white/60">
            {item.a}
          </div>
        </div>
      </div>
    </div>
  );
}
