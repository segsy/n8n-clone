/**
 * PAGE SECTION USAGE
 * Put your uploaded images into:
 *  - /public/images/ragfaq.png
 *  - /public/images/itops.png
 * Then reference them below.
 */

"use client";
import * as React from "react";
import Image from "next/image";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import SectionWithCardAndFaq from "@/components/rag/SectionWithCardAndFaq";
export default function RAGAndITOpsFaqSections() {
  const ragFaqs: FaqItem[] = [
    {
      q: "Why use RAG applications?",
      a: (
        <div className="space-y-3">
          <p>
            Retrieval-Augmented Generation (RAG) combines language models with external data sources instead
            of relying solely on the model’s internal training data. This gives you:
          </p>
          <ul className="list-disc space-y-2 pl-5">
            <li><span className="text-white/85">Access to fresh and domain-specific data:</span> RAG augments LLMs with up-to-date and proprietary information beyond pre-training limitations.</li>
            <li><span className="text-white/85">Improved trust and relevance:</span> By grounding responses in real sources, RAG mitigates hallucination and enhances factual accuracy and user confidence.</li>
            <li><span className="text-white/85">Cost-effectiveness:</span> More efficient than retraining LLMs for new content—just inject retrieval logic.</li>
          </ul>
        </div>
      ),
    },
    {
      q: "What is agentic RAG?",
      a: (
        <p>
          Standard RAG is accurate but inflexible. Agentic RAG is the upgrade, using smart AI agents in dynamic
          workflows. These agents choose the right tool for any query (like a database or web search) and verify
          their own answers.
        </p>
      ),
    },
    { q: "What is a vector store?", a: <p>A vector store is a database optimized to store embeddings (vector representations) and retrieve the most similar items for a query.</p> },
    { q: "Can I build a RAG workflow without coding?", a: <p>Yes—use drag-and-drop nodes to ingest, chunk, embed, store, and retrieve. For more complex agentic setups, you can extend with code.</p> },
  ];

  const itOpsFaqs: FaqItem[] = [
    {
      q: "Where can I watch?",
      a: (
        <p>
          IT ops automation involves using software and technology to automate routine IT operations tasks,
          such as helpdesk, ticketing, employee lifecycle, alerts and incidents. This reduces manual intervention,
          increases efficiency, and minimizes human error.
        </p>
      ),
    },
    {
      q: "What is an example of automation in IT Ops?",
      a: (
        <p>
          Automation can create and route tickets for helpdesk and ticketing while chatbots handle common user questions.
          In employee lifecycle management, onboarding/offboarding tasks can be automated, as well as alerts and incident
          management to detect and respond quickly—reducing downtime.
        </p>
      ),
    },
    {
      q: "How do I get started with IT Ops automation in n8n?",
      a: (
        <p>
          Start with n8n Cloud (no install) or self-host for more control. Once you’re set up, create workflows by adding
          nodes for your ticketing/monitoring tools and automate repeatable IT processes.
        </p>
      ),
    },
    {
      q: "What are the performance limits of n8n?",
      a: (
        <div className="space-y-3">
          <p>Limits depend on your plan and workflow complexity. Typical guidance includes:</p>
          <ul className="list-disc space-y-2 pl-5">
            <li><span className="text-white/85">Standard:</span> A single instance can process many executions per second depending on resources.</li>
            <li><span className="text-white/85">Self-hosted:</span> Multi-instance setups can handle higher loads.</li>
            <li><span className="text-white/85">Benchmarking:</span> Measure performance for your specific use case.</li>
          </ul>
        </div>
      ),
    },
    {
      q: "Is n8n secure for IT automation cases? Where is my data stored?",
      a: (
        <p>
          Hosted plans store data in the vendor’s chosen region; self-hosted gives you full control over data location.
          Review your deployment and security requirements (encryption, access control, audit logs) based on your org needs.
        </p>
      ),
    },
  ];

  return (
    <div className="min-h-screen bg-[#07060a] text-white">
      {/* RAG section */}
      <SectionWithCardAndFaq
        id="rag"
        pill="FAQs"
        title={
          <>
            Yes, we’re <span className="text-white/55">SOC2</span>
            <br />
            certified. <span className="text-white/55">And</span>
            <br />
            other answers
          </>
        }
        cardTitle="RAG"
        cardSubtitle="Knowledge base + retrieval"
        imageSrc="/images/ragfaq.png" // ⬅️ put your uploaded rag image here
        imageAlt="RAG UI reference"
        faqs={ragFaqs}
      />

      {/* IT Ops section */}
      <SectionWithCardAndFaq
        id="itops"
        pill="FAQs"
        title={
          <>
            FAQs about <span className="text-white/55">IT</span>
            <br />
            Ops automation
          </>
        }
        cardTitle="IT Ops"
        cardSubtitle="Automate tickets, incidents, access"
        imageSrc="/images/itops.png" // ⬅️ put your uploaded IT Ops image here
        imageAlt="IT Ops UI reference"
        faqs={itOpsFaqs}
      />
    </div>
  );
}
