import { FaqSplitSection } from "@/components/FaqSplitSection";

export default function Page() {
  return (
    <main>
      {/* IT OPS: card + FAQ in same section */}
      <FaqSplitSection
        pill="FAQs"
        leftTitle={`FAQs about IT\nOps automation`}
        mediaSrc="/itops/itops-faq-card.png"   // ✅ replace with your uploaded file path
        mediaAlt="IT Ops card"
        faqs={[
          {
            q: "Where can I watch?",
            a: (
              <p>
                IT ops automation uses software to automate routine tasks (helpdesk,
                ticketing, lifecycle alerts) so teams reduce manual work and improve reliability.
              </p>
            ),
          },
          {
            q: "What is an example of automation in IT Ops?",
            a: (
              <p>
                Examples include auto-routing tickets, handling common questions with chatbots,
                automating onboarding/offboarding, and detecting/responding to incidents faster.
              </p>
            ),
          },
          {
            q: "How do I get started with IT Ops automation in n8n?",
            a: (
              <p>
                Start with n8n Cloud or self-host. Connect your tools, then build workflows
                using ready nodes for ticketing/monitoring systems.
              </p>
            ),
          },
          {
            q: "What are the performance limits of n8n?",
            a: (
              <ul className="ml-5 list-disc space-y-2">
                <li>Depends on plan + workflow complexity.</li>
                <li>Self-hosted setups can scale horizontally.</li>
                <li>Benchmark using representative workloads.</li>
              </ul>
            ),
          },
        ]}
      />

      {/* RAG: card + FAQ in same section */}
      <FaqSplitSection
        pill="FAQs"
        leftTitle={`Yes, we’re SOC2\ncertified. And\nother answers`}
        mediaSrc="/rag/rag-faq-card.png"       // ✅ replace with your uploaded file path
        mediaAlt="RAG card"
        faqs={[
          {
            q: "Why use RAG applications?",
            a: (
              <ul className="ml-5 list-disc space-y-2">
                <li>Access to fresh, domain-specific data.</li>
                <li>Improved trust and relevance via grounding.</li>
                <li>Cost-effective vs retraining for updates.</li>
              </ul>
            ),
          },
          {
            q: "What is agentic RAG?",
            a: (
              <p>
                Agentic RAG adds tool-using agents that decide which sources/tools to call and
                verify outputs during the workflow.
              </p>
            ),
          },
          {
            q: "What is a vector store?",
            a: (
              <p>
                A database optimized for similarity search over embeddings, used to retrieve
                relevant chunks for generation.
              </p>
            ),
          },
        ]}
      />

      {/* SECOPS: if you want a “cards row” + same FAQ layout, reuse the same section */}
      <FaqSplitSection
        pill="FAQs"
        leftTitle={`Security Ops\nquestions, answered`}
        mediaSrc="/secops/secops-card.png"     // ✅ replace with your uploaded file path
        mediaAlt="SecOps card"
        faqs={[
          { q: "How do I connect tools in my SecOps stack?", a: <p>Use native integrations and webhooks to unify alerts, enrichment, and response steps.</p> },
          { q: "Can I test workflows safely?", a: <p>Run executions on sample data first, then promote to prod with approvals and logging.</p> },
        ]}
      />
    </main>
  );
}
