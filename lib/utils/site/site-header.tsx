// ---------------------------------------------
// Usage (example)
// components/site/site-header.tsx
//
// import { MobileMenu } from "@/components/site/mobile-menu";
//
// export function SiteHeader() {
//   return (
//     <header className="sticky top-0 z-50 border-b border-white/10 bg-black/30 backdrop-blur-xl">
//       <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3">
//         <Link href="/" className="text-white/90 font-semibold">Flowwhip</Link>
//         <div className="md:hidden"><MobileMenu /></div>
//       </div>
//     </header>
//   );
// }

// =============================================
// =====================================================
// Flowwhip AI Menu (n8n-style) — FINAL sections + motion
// app/(marketing)/features/ai/page.tsx
// =====================================================

import { motion } from "framer-motion";
import Image from "next/image";
import { GradientWord } from "@/app/page";

const imageMotion = {
  initial: { opacity: 0, y: 24, scale: 0.98 },
  whileInView: { opacity: 1, y: 0, scale: 1 },
  transition: { duration: 0.6, ease: "easeOut" },
  viewport: { once: true },
};

// ---------------- Debugging Section ----------------
<section className="mx-auto max-w-6xl px-6 py-24">
  <p className="mb-6 max-w-3xl text-lg text-white/70">
    Start building multi-agent systems with a declarative UI. Add complexity
    with Python or JavaScript only when it makes sense — no arbitrary
    abstractions.
  </p>

  <motion.div {...imageMotion} className="relative overflow-hidden rounded-3xl border border-white/10 bg-black/40 p-2">
    <Image
      src="/images/ai-debug-logs.png"
      alt="AI execution logs"
      width={1400}
      height={800}
      className="rounded-2xl"
    />
  </motion.div>
</section>

// ---------------- Debugging headline ----------------
<section className="mx-auto max-w-6xl px-6 pb-20">
  <h2 className="mb-4 text-4xl font-semibold text-white">
    Debugging you’ll actually enjoy? <span className="text-indigo-300">Deal.</span>
  </h2>
  <p className="max-w-3xl text-white/70">
    Test changes without resending API calls. Replay data, inspect logs inline,
    and visually understand how agents interact across your workflows.
  </p>
</section>

// ---------------- Integrations Section ----------------
<section className="mx-auto max-w-6xl px-6 py-24">
  <h2 className="mb-6 text-4xl font-semibold text-white">
    Integrate your go-to apps, build custom connections
  </h2>

  <p className="mb-12 max-w-3xl text-white/70">
    Connect to LLMs, vector stores, MCP servers, REST APIs, and other agents.
    Trigger workflows externally or embed Flowwhip into your AI stack.
  </p>

  <motion.div {...imageMotion} className="relative overflow-hidden rounded-3xl border border-white/10 bg-black/40 p-2">
    <Image
      src="/images/ai-code-node.png"
      alt="Custom code node"
      width={1400}
      height={800}
      className="rounded-2xl"
    />
  </motion.div>
</section>

// ---------------- Code vs No-code ----------------
<section className="mx-auto max-w-6xl px-6 py-24">
  <h2 className="mb-6 text-4xl font-semibold text-white">
    To code, or not to code: <span className="text-indigo-300">That is the answer</span>
  </h2>

  <motion.div
    initial={{ opacity: 0, scale: 0.96 }}
    whileInView={{ opacity: 1, scale: 1 }}
    transition={{ duration: 0.5, ease: "easeOut" }}
    viewport={{ once: true }}
    className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-[#120a1f]/90 to-black/90 p-2"
  >
    <Image
      src="/images/ai-code-editor.png"
      alt="Code editor"
      width={1400}
      height={800}
      className="rounded-2xl"
    />
  </motion.div>
</section>


