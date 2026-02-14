// components/SubMenu.tsx
"use client"

import Link from "next/link"
import { motion } from "framer-motion"

type Item = { label: string; href: string }

export function SubMenu({
  title,
  items,
}: {
  title: string
  items: Item[]
}) {
  return (
    <div className="rounded-2xl bg-gradient-to-br from-[#1a1429] to-[#0e0b17] p-6 shadow-[0_0_40px_rgba(128,90,255,0.15)]">
      <p className="mb-4 text-sm font-semibold text-purple-400">
        {title}
      </p>

      <ul className="space-y-2">
        {items.map((item) => (
          <motion.li
            key={item.href}
            whileHover={{ x: 6 }}
            transition={{ type: "spring", stiffness: 300 }}
          >
            <Link
              href={item.href}
              className="block rounded-lg px-3 py-2 text-sm text-gray-200 hover:bg-purple-500/10 hover:text-white"
            >
              {item.label}
            </Link>
          </motion.li>
        ))}
      </ul>
    </div>
  )
}
