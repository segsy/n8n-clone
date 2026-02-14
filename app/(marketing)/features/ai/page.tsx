"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import AnimatedShowcase from "@/components/ai/animated-showcase";

const fadeUp = {
  hidden: { opacity: 0, y: 18 },
  show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: "easeOut" } },
};

const fade = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { duration: 0.55, ease: "easeOut" } },
};

export default function AIPage() {
  // Replace these with your real image paths (public/ai/...)
  const heroShots = [
    "/ai/ai-hero-1.png",
    "/ai/ai-hero-2.png",
    "/ai/ai-hero-3.png",
  ];

  const codeShots = ["/ai/ai-code-1.png", "/ai/ai-code-2.png"];

  const debugShots = ["/ai/ai-debug-1.png", "/ai/ai-debug-2.png"];

  return (
    <div className="min-h-screen bg-[#07070C] text-white">
      {/* Top glow */}
      <div className="pointer-events-none fixed inset-0 -z-10">
        <div className="absolute left-1/2 top-[-220px] h-[520px] w-[520px] -translate-x-1/2 rounded-full bg-[#ff4d00]/20 blur-[90px]" />
        <div className="absolute right-[-140px] top-[120px] h-[420px] w-[420px] rounded-full bg-[#7c3aed]/20 blur-[100px]" />
      </div>

      {/* Container */}
      <div className="mx-auto w-full max-w-[980px] px-5 pb-24 pt-10">
        {/* Hero */}
        <section className="pt-6">
          <motion.p
            variants={fade}
            initial="hidden"
            animate="show"
            className="text-center text-[13px] tracking-wide text-[#ff6a2a]"
          >
            The potential of AI with the power of automation
          </motion.p>

          <motion.h1
            variants={fadeUp}
            initial="hidden"
            animate="show"
            className="mx-auto mt-4 max-w-[18ch] text-center text-[44px] font-semibold leading-[1.06] text-[#c9bddc]"
          >
            The practical way to make a business impact with AI
          </motion.h1>

          <motion.p
            variants={fadeUp}
            initial="hidden"
            animate="show"
            className="mx-auto mt-6 max-w-[62ch] text-center text-[15px] leading-7 text-white/60"
          >
            n8n is about help, not hype. Combine AI with pre-defined logic to gain
            more control over outputs. Blend integrations, code, and AI agents
            into your business processes—faster than coding alone.
          </motion.p>

          <div className="mt-8 flex flex-col gap-3">
            <button className="h-12 w-full rounded-xl bg-gradient-to-r from-[#ff4d00] to-[#ff8a00] text-[15px] font-semibold text-white shadow-[0_0_0_1px_rgba(255,255,255,0.08)_inset]">
              Start building for free*
            </button>
            <button className="h-12 w-full rounded-xl border border-white/10 bg-white/5 text-[15px] font-semibold text-white/90">
              Talk to sales
            </button>
            <p className="text-center text-[12px] text-white/45">
              * 14 days free trial. No credit card required.
            </p>
          </div>

          {/* Animated hero image */}
          <div className="mt-10">
            <AnimatedShowcase
              images={heroShots}
              title="Agentic workflows in a visual editor"
              subtitle="Route, branch, and adapt to AI outputs."
            />
          </div>

          {/* Bullets */}
          <div className="mx-auto mt-10 grid max-w-[520px] grid-cols-1 gap-3">
            {[
              "Over 140k GitHub stars",
              "Self host-able",
              "SOC2 compliant",
            ].map((t) => (
              <div
                key={t}
                className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 px-4 py-3"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/5">
                  <span className="text-lg">⚡</span>
                </div>
                <div className="text-[14px] text-white/80">{t}</div>
              </div>
            ))}
          </div>
        </section>

        {/* Common use cases */}
        <section className="mt-20">
          <motion.p
            variants={fade}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-80px" }}
            className="text-center text-[13px] tracking-wide text-[#ff6a2a]"
          >
            Common use cases
          </motion.p>

          <motion.h2
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-80px" }}
            className="mx-auto mt-4 max-w-[22ch] text-center text-[40px] font-semibold leading-[1.08] text-[#c9bddc]"
          >
            Build agentic systems in minutes, not days
          </motion.h2>

          <motion.p
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-80px" }}
            className="mx-auto mt-6 max-w-[70ch] text-center text-[15px] leading-7 text-white/60"
          >
            Prototype chatbots and multi-agent systems with pre-built nodes and
            templates. Use the visual editor, or drop into code when needed.
          </motion.p>

          <div className="mt-10 space-y-6">
            <UseCaseCard
              title="ITOps can"
              bullet="Answer inquiries from employees with an AI assistant"
              images={["/ai/usecase-itops.png"]}
            />
            <UseCaseCard
              title="Support can"
              bullet="Manage questions via WhatsApp with RAG"
              images={["/ai/usecase-support.png"]}
            />
            <UseCaseCard
              title="SecOps can"
              bullet="Analyze emails for security insights"
              images={["/ai/usecase-secops.png"]}
            />
            <UseCaseCard
              title="Sales can"
              bullet="Extract and sync call data with a multi-agent system"
              images={["/ai/usecase-sales.png"]}
            />
            <UseCaseCard
              title="Marketing can"
              bullet="Analyze an industry with a deep research assistant"
              images={["/ai/usecase-marketing.png"]}
            />
          </div>
        </section>

        {/* Remaining AI menu sections (your screenshots) */}
        <section className="mt-20 space-y-14">
          <SplitSection
            kicker="Why n8n?"
            title="Debugging you’ll actually enjoy? Deal."
            desc="Test changes without resending API calls. Understand every step with inline logs and visual flows."
            images={debugShots}
          />

          <SplitSection
            kicker="To code, or not to code:"
            title="That is the answer"
            desc="Use the visual editor for speed, and add Python/JavaScript only when it makes sense—no forced abstractions."
            images={codeShots}
            reversed
          />
        </section>
      </div>

      {/* Small global keyframes for the image pan */}
      <style jsx global>{`
        @keyframes subtlePan {
          0% {
            transform: translate3d(0, 0, 0) scale(1.02);
          }
          50% {
            transform: translate3d(-2%, 1%, 0) scale(1.05);
          }
          100% {
            transform: translate3d(0, 0, 0) scale(1.02);
          }
        }
      `}</style>
    </div>
  );
}

function UseCaseCard({
  title,
  bullet,
  images,
}: {
  title: string;
  bullet: string;
  images: string[];
}) {
  return (
    <motion.div
      variants={fadeUp}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "-80px" }}
      className="overflow-hidden rounded-[28px] border border-white/10 bg-white/[0.04] p-6"
    >
      <div className="text-center text-[22px] font-semibold text-white/75">
        {title}
      </div>
      <div className="mt-3 text-center text-[15px] text-white/60">
        <span className="mr-2 text-[#ffcc66]">⚡</span>
        {bullet}
      </div>

      <div className="mt-6">
        <AnimatedShowcase images={images} compact />
      </div>
    </motion.div>
  );
}

function SplitSection({
  kicker,
  title,
  desc,
  images,
  reversed,
}: {
  kicker: string;
  title: string;
  desc: string;
  images: string[];
  reversed?: boolean;
}) {
  return (
    <div
      className={[
        "grid items-center gap-8 rounded-[28px] border border-white/10 bg-white/[0.04] p-6 md:grid-cols-2 md:p-8",
        reversed ? "md:[&>*:first-child]:order-2" : "",
      ].join(" ")}
    >
      <motion.div
        variants={fadeUp}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-80px" }}
      >
        <p className="text-[13px] tracking-wide text-[#ff6a2a]">{kicker}</p>
        <h3 className="mt-3 text-[34px] font-semibold leading-[1.08] text-[#c9bddc]">
          {title}
        </h3>
        <p className="mt-4 text-[15px] leading-7 text-white/60">{desc}</p>
      </motion.div>

      <motion.div
        variants={fadeUp}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-80px" }}
        className="md:justify-self-end"
      >
        <AnimatedShowcase images={images} />
      </motion.div>
    </div>
  );
}
