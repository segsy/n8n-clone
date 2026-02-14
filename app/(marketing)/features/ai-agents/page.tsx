// app/(marketing)/features/ai-agents/page.tsx
import FeatureShell from "../_components/feature-shell";
export default function Page() {
  return (
    <FeatureShell
      eyebrow="Features / AI & Agents"
      title="Agents that can call tools, reason, and act."
      subtitle="OpenAI, Claude, Gemini — with guardrails, retries, and observability."
      bullets={["Tool calling", "RAG-ready pipelines", "Token usage tracking", "Safe retries"]}
    />
  );
}
