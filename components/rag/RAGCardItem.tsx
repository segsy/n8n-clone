"use client";

import * as React from "react";
import Image from "next/image";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { Plus, X } from "lucide-react";

type RagCardItem = {
  title: string;
  author: string;
  imageSrc: string;
  tags: string[];
};

const RAG_CARDS: RagCardItem[] = [
  {
    title: "AI powered RAG chatbot for your docs + Google Drive + Gemini + Qdrant",
    author: "Joseph LePage",
    imageSrc: "/rag/ragfaq4.png",
    tags: ["Drive", "RAG", "+21"],
  },
  {
    title: "AI-powered WhatsApp chatbot for text, voice, images, and PDF with RAG",
    author: "NovaNode",
    imageSrc: "/rag/ragfaq5.png",
    tags: ["WhatsApp", "RAG", "+15"],
  },
  {
    title: "Complete business WhatsApp AI-powered RAG chatbot using OpenAI",
    author: "Davide",
    imageSrc: "/rag/ragfaq6.png",
    tags: ["OpenAI", "RAG", "+13"],
  },
];

const FAQS = [
  {
    q: "Why use RAG applications?",
    a: (
      <div className="space-y-3">
        <p>
          Retrieval-Augmented Generation (RAG) combines language models with external data sources instead of relying solely
          on the model&apos;s internal training data. This gives you:
        </p>
        <ul className="list-disc space-y-2 pl-5">
          <li>
            <span className="font-medium">Access to fresh and domain-specific data:</span> RAG augments LLMs with up-to-date
            and proprietary information beyond pre-training limitations.
          </li>
          <li>
            <span className="font-medium">Improved trust and relevance:</span> By grounding responses in real sources, RAG
            mitigates hallucination and enhances factual accuracy and user confidence.
          </li>
          <li>
            <span className="font-medium">Cost-effectiveness:</span> RAG is more efficient than retraining LLMs for new
            content; just inject retrieval logic.
          </li>
        </ul>
      </div>
    ),
  },
  {
    q: "What is agentic RAG?",
    a: (
      <p>
        Standard RAG is accurate but inflexible. Agentic RAG is the upgrade, using smart AI agents in dynamic workflows.
        These agents choose the right tool for any query, like a database or web search, and verify their own answers.
      </p>
    ),
  },
  {
    q: "What is a vector store?",
    a: (
      <p>
        A vector store is a special database designed to store and search high-dimensional vectors: numerical
        representations of text, images, or other data. When you upload a document, the vector store splits it into chunks
        and converts each chunk into a vector using an embedding model.
      </p>
    ),
  },
  {
    q: "Can I build a RAG workflow without coding?",
    a: (
      <p>
        Yes! n8n&apos;s native integrations include popular LLMs, vector stores, and databases. You can build an entire RAG
        agent in the drag-and-drop visual builder — from uploading to retrieving your data — without writing a script.
        Extending with code is available too.
      </p>
    ),
  },
  {
    q: "How does RAG improve the accuracy of generative AI models?",
    a: (
      <p>
        RAG sharpens model outputs and prevents reliance on vague or outdated training data by retrieving contextually
        relevant information from reliable sources.
      </p>
    ),
  },
  {
    q: "How does RAG reduce AI hallucinations in n8n?",
    a: (
      <p>
        RAG anchors responses in fact-based documents rather than the model&apos;s internal memory. This reduces
        hallucinations by improving data quality. Using n8n&apos;s Evaluations feature, you can analyze and optimize outputs
        to reduce hallucinations even further.
      </p>
    ),
  },
  {
    q: "Which vector databases does n8n support?",
    a: (
      <p>
        n8n has native integrations with Pinecone, Qdrant, Supabase, Weaviate, Milvus, Zep, MongoDB Atlas, and Postgres
        PGVector. You can access additional vector stores via API or custom setups.
      </p>
    ),
  },
  {
    q: "How do I evaluate RAG applications in n8n?",
    a: (
      <p>
        n8n allows you to evaluate RAG workflows using techniques like string similarity, exact match, and LLM-as-a-Judge.
        You can also define custom metrics (like factual correctness and document relevance). For Agentic RAG systems, n8n
        can measure how well your system calls tools.
      </p>
    ),
  },
  {
    q: "How do you optimize a knowledge base in n8n?",
    a: (
      <p>
        Maintain fresh, well-organized documents by regularly indexing new data, updating stale embeddings, and
        dynamically maintaining metadata.
      </p>
    ),
  },
];

function Frame({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative rounded-[28px] bg-white/[0.02] p-2 ring-1 ring-white/[0.06] shadow-[0_40px_120px_-60px_rgba(0,0,0,0.9)]">
      {/* Inner rounded frame */}
      <div className="relative overflow-hidden rounded-[22px] bg-[#0B0713] ring-1 ring-white/[0.07]">
        {/* Soft vignette */}
        <div className="pointer-events-none absolute inset-0 [background:radial-gradient(120%_120%_at_50%_35%,rgba(168,85,247,0.18)_0%,rgba(0,0,0,0)_55%),radial-gradient(120%_120%_at_50%_90%,rgba(59,130,246,0.14)_0%,rgba(0,0,0,0)_55%),radial-gradient(120%_120%_at_50%_50%,rgba(0,0,0,0)_40%,rgba(0,0,0,0.9)_100%)]" />
        {children}
      </div>
    </div>
  );
}

function AutoPanImage({ src, alt }: { src: string; alt: string }) {
  return (
    <div className="relative h-[240px] w-full overflow-hidden">
      {/* subtle moving canvas */}
      <div className="absolute inset-0 animate-[ragpan_14s_ease-in-out_infinite] will-change-transform">
        <Image
          src={src}
          alt={alt}
          fill
          className="object-cover"
          priority={false}
          sizes="(max-width: 768px) 100vw, 520px"
        />
      </div>

      {/* top vignette + bottom fade like screenshot */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/15 via-transparent to-[#0B0713]" />
    </div>
  );
}

function RagCard({ item }: { item: RagCardItem }) {
  return (
    <Frame>
      <AutoPanImage src={item.imageSrc} alt={item.title} />
      <div className="p-6 md:p-7">
        <div className="mb-5 flex gap-3">
          {item.tags.map((t) => (
            <span
              key={t}
              className="inline-flex items-center rounded-xl border border-white/10 bg-white/[0.03] px-4 py-2 text-sm text-white/70"
            >
              {t}
            </span>
          ))}
        </div>

        <h3 className="text-[26px] leading-tight tracking-[-0.02em] text-white md:text-[28px]">
          {item.title}
        </h3>

        <p className="mt-5 text-base text-white/55">{item.author}</p>
      </div>
    </Frame>
  );
}

function FaqIconTrigger(props: React.ComponentProps<typeof AccordionTrigger>) {
  const { children, ...rest } = props;
  return (
    <AccordionTrigger
      {...rest}
      className="group flex w-full items-center justify-between py-6 text-left text-[18px] font-medium text-white/90 hover:no-underline md:text-[20px]"
    >
      <span className="pr-6">{children}</span>
      <span className="relative inline-flex h-9 w-9 items-center justify-center">
        <Plus className="absolute h-5 w-5 text-white/80 transition-all group-data-[state=open]:rotate-90 group-data-[state=open]:opacity-0" />
        <X className="absolute h-5 w-5 text-white/80 opacity-0 transition-all group-data-[state=open]:opacity-100" />
      </span>
    </AccordionTrigger>
  );
}

export default function RagTemplatesWithFaqSection() {
  return (
    <section className="relative overflow-hidden bg-[#05020A]">
      {/* page gradient backdrop */}
      <div className="pointer-events-none absolute inset-0 [background:radial-gradient(900px_500px_at_20%_25%,rgba(168,85,247,0.16)_0%,rgba(0,0,0,0)_55%),radial-gradient(900px_500px_at_70%_45%,rgba(59,130,246,0.12)_0%,rgba(0,0,0,0)_55%)]" />

      <div className="relative mx-auto max-w-6xl px-6 py-16 md:px-10 md:py-24">
        {/* Header + CTA (match the “RAG workflow template library” vibe) */}
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-sm font-semibold tracking-wide text-orange-400 md:text-base">RAG workflow template library</p>

          <h2 className="mt-5 text-[44px] leading-[0.98] tracking-[-0.03em] text-white/70 md:text-[64px]">
            Where there&apos;s a will,
            <br />
            there&apos;s already a workflow
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-[18px] leading-relaxed text-white/60 md:text-[20px]">
            Begin with a proven foundation. Fashion it to fit your use case. Fast. Build agentic workflows simply — even if
            you&apos;re new to AI.
          </p>

          <div className="mt-10">
            <Button className="h-12 rounded-2xl px-7 text-base font-semibold bg-gradient-to-r from-blue-600 to-violet-600 hover:opacity-95">
              Browse all AI RAG templates
            </Button>
          </div>
        </div>

        {/* Cards */}
        <div className="mt-14 grid gap-7 md:mt-16 md:grid-cols-2 lg:grid-cols-3">
          {RAG_CARDS.map((item) => (
            <RagCard key={item.title} item={item} />
          ))}
        </div>

        {/* FAQ block (same section, matched spacing) */}
        <div className="mt-18 md:mt-24">
          <div className="grid gap-10 md:grid-cols-[420px_1fr] md:gap-16">
            {/* Left title */}
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 text-sm text-white/70">
                FAQs
              </span>

              <h3 className="mt-6 text-[44px] leading-[0.98] tracking-[-0.03em] text-white/65 md:text-[56px]">
                Yes, we&apos;re SOC2
                <br />
                certified. And
                <br />
                other answers
              </h3>
            </div>

            {/* Right accordion */}
            <Frame>
              <div className="px-6 py-5 md:px-8 md:py-7">
                <Accordion type="single" collapsible className="divide-y divide-white/10">
                  {FAQS.map((f) => (
                    <AccordionItem key={f.q} value={f.q} className="border-none">
                      <FaqIconTrigger>{f.q}</FaqIconTrigger>
                      <AccordionContent className="pb-6 text-[15px] leading-relaxed text-white/60 md:text-[16px]">
                        {f.a}
                      </AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
              </div>
            </Frame>
          </div>
        </div>
      </div>

      {/* keyframes */}
      <style jsx global>{`
        @keyframes ragpan {
          0% {
            transform: translate3d(0, 0, 0) scale(1.06);
          }
          50% {
            transform: translate3d(0, -18px, 0) scale(1.06);
          }
          100% {
            transform: translate3d(0, 0, 0) scale(1.06);
          }
        }
      `}</style>
    </section>
  );
}
