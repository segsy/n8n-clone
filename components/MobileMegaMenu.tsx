// components/MobileAIMenu.tsx
"use client"

import { useState } from "react"
import Link from "next/link"
import { aiUseCases, ragMenu } from "@/lib/menu"

export function MobileAIMenu() {
  const [open, setOpen] = useState<string | null>(null)

  const Section = ({
    id,
    title,
    items,
  }: {
    id: string
    title: string
    items: { label: string; href: string }[]
  }) => (
    <div>
      <button
        onClick={() => setOpen(open === id ? null : id)}
        className="flex w-full items-center justify-between py-4 text-left text-lg text-white"
      >
        {title}
        <span className="text-purple-400">{open === id ? "–" : "+"}</span>
      </button>

      {open === id && (
        <div className="space-y-3 pb-4 pl-3">
          {items.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="block text-gray-300"
            >
              {item.label}
            </Link>
          ))}
        </div>
      )}
    </div>
  )

  return (
    <div className="px-6">
      <Section id="usecases" title="Use cases" items={aiUseCases} />
      <Section id="rag" title="RAG" items={ragMenu} />
    </div>
  )
}
