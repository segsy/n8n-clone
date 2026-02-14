// RAGCardsGrid.tsx
import { RAGCard } from "./RAGCard";

export default function RAGCardsGrid() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <RAGCard
          imageUrl="https://images.unsplash.com/photo-1526378722484-bd91ca387e72?q=80&w=1400&auto=format&fit=crop"
          tags={[{ label: "AI" }, { label: "Guide" }]}
          title="AI agentic workflows: a practical guide for n8n automation"
          description="Learn how to implement intelligent, adaptive AI agentic workflows in n8n—from single agents to multi-agent teams."
          authorName="Mihai Farcas"
          authorAvatarUrl="https://i.pravatar.cc/120?img=12"
          verified
          stats={[
            { label: "+9" },
            { label: "+21" },
            { label: "+15" },
          ]}
          href="#"
        />

        <RAGCard
          imageUrl="https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=1400&auto=format&fit=crop"
          tags={[{ label: "AI" }, { label: "Tutorial" }]}
          title="How To Build Your First AI Agent (+Free Workflow Template)"
          description="Step-by-step guide to building AI agents with three practical approaches—coding, frameworks, and no-code workflows."
          authorName="NovaNode"
          authorAvatarUrl="https://i.pravatar.cc/120?img=33"
          verified
          stats={[{ label: "+13" }]}
          href="#"
        />
      </div>
    </div>
  );
}
