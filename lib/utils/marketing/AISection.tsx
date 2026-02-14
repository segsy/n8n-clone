/* =====================
   ADDITIONAL n8n-STYLE SECTIONS
   ===================== */

// Below sections mirror the attached n8n UI: AI section, integrations grid, use-case flows, video, trust, roles

export function AISection() {
  return (
    <section className="relative mx-auto max-w-6xl px-6 py-28 text-center">
      <h2 className="text-4xl md:text-5xl font-semibold text-white/90">
        The fast way to actually <span className="text-orange-400">get AI working</span> in your business
      </h2>
      <p className="mt-6 text-white/65 max-w-3xl mx-auto">
        Build multi-step AI agents, connect any LLM, and orchestrate real workflows — not demos.
      </p>
      <div className="mt-10">
        <button className="rounded-full bg-gradient-to-r from-blue-500 to-purple-600 px-8 py-4 text-sm font-semibold">
          Browse all integrations
        </button>
      </div>
    </section>
  );
}