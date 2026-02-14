// ---------------------------------------------
// components/templates/templates-menu.tsx
// ---------------------------------------------
"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { BadgeCheck } from "lucide-react";

export type TemplateCard = {
  id: string;
  title: string;
  icons: string[]; // icon image URLs or inline SVG refs
  extraCount?: number;
  author: string;
  verified?: boolean;
};

const templates: TemplateCard[] = [
  {
    id: "ai-agent",
    title: "Build your first AI agent",
    icons: ["/icons/doc.svg", "/icons/bot.svg", "/icons/db.svg"],
    extraCount: 2,
    author: "Lucas Peyrin",
    verified: true,
  },
  {
    id: "telegram-life-manager",
    title:
      "Personal life manager with Telegram, Google services & voice-enabled AI",
    icons: ["/icons/flow.svg", "/icons/edit.svg", "/icons/telegram.svg"],
    extraCount: 6,
    author: "Derek Cheung",
    verified: true,
  },
  {
    id: "sheets-chatgpt",
    title: "Talk to your Google Sheets using ChatGPT‑5",
    icons: ["/icons/doc.svg", "/icons/bot.svg", "/icons/openai.svg"],
    extraCount: 2,
    author: "Robert Breen",
    verified: true,
  },
];

export function TemplatesMenu() {
  return (
    <section className="mx-auto max-w-6xl px-4 pb-24 pt-10">
      <motion.h1
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8 text-4xl font-semibold text-white/90"
      >
        Workflow Automation Templates
      </motion.h1>

      {/* Search */}
      <div className="mb-6 rounded-2xl border border-white/10 bg-white/[0.04] p-4">
        <input
          placeholder="Search apps, roles, usecases…"
          className="w-full bg-transparent text-sm text-white placeholder:text-white/40 focus:outline-none"
        />
      </div>

      {/* Category pills */}
      <div className="mb-10 flex flex-wrap gap-2">
        {["AI", "Sales", "IT Ops", "Marketing", "Document Ops", "Support", "Other"].map(
          (cat) => (
            <button
              key={cat}
              className="rounded-xl border border-white/10 bg-white/[0.03] px-4 py-2 text-xs text-white/70 hover:bg-white/[0.08]"
            >
              {cat}
            </button>
          )
        )}
      </div>

      {/* Templates list */}
      <div className="grid gap-6">
        {templates.map((t) => (
          <Link
            key={t.id}
            href={`/templates/${t.id}`}
            className="group relative rounded-3xl border border-white/10 bg-gradient-to-b from-white/[0.05] to-white/[0.02] p-6 transition hover:border-white/20"
          >
            {/* Glow */}
            <div className="pointer-events-none absolute inset-0 rounded-3xl opacity-0 transition group-hover:opacity-100 bg-[radial-gradient(500px_circle_at_30%_20%,rgba(168,85,247,0.15),transparent_60%)]" />

            <div className="relative">
              {/* Icons */}
              <div className="mb-4 flex items-center gap-2">
                {t.icons.map((icon, i) => (
                  <div
                    key={i}
                    className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/[0.06]"
                  >
                    <img src={icon} alt="" className="h-5 w-5" />
                  </div>
                ))}
                {t.extraCount && (
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/[0.06] text-sm text-white/70">
                    +{t.extraCount}
                  </div>
                )}
              </div>

              {/* Title */}
              <h3 className="mb-4 text-lg font-medium leading-snug text-white">
                {t.title}
              </h3>

              {/* Author */}
              <div className="flex items-center gap-3 text-sm text-white/70">
                <div className="h-8 w-8 rounded-full bg-white/20" />
                <span>{t.author}</span>
                {t.verified && (
                  <BadgeCheck className="h-4 w-4 text-orange-500" />
                )}
              </div>
            </div>
          </Link>
        ))}
      </div>

      {/* Become a creator */}
      <div className="mt-16 rounded-3xl border border-white/10 bg-white/[0.04] p-8">
        <h3 className="text-xl font-semibold text-white">Become a creator</h3>
        <p className="mt-2 max-w-xl text-sm text-white/60">
          Submit your template to Flowwhip, get featured, and earn via our
          affiliates program.
        </p>
        <Link
          href="/templates/submit"
          className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-indigo-400 hover:underline"
        >
          Submit a template →
        </Link>
      </div>
    </section>
  );
}