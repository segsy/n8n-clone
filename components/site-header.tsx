// components/site-header.tsx
"use client";

import Link from "next/link";
import { Menu, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { cn } from "@/lib/utils";
const nav = [
  { label: "Product", href: "#product" },
  { label: "Use cases", href: "#use-cases" },
  { label: "Docs", href: "#docs" },
  { label: "Community", href: "#community" },
  { label: "Enterprise", href: "#enterprise" },
  { label: "Pricing", href: "/pricing" },
];

export function SiteHeader({ className }: { className?: string }) {
  return (
    <header className={cn("sticky top-0 z-50", className)}>
      {/* Top announcement bar like the screenshot */}
      <div className="border-b border-white/10 bg-[linear-gradient(90deg,rgba(255,77,77,0.28),rgba(255,138,38,0.12),rgba(92,72,255,0.18))]">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-2 text-xs sm:px-6">
          <p className="text-white/85">
            Go from prompt to possibility with AI Workflow Builder{" "}
            <span className="text-white/60">[Beta]</span>
          </p>
          <Link
            href="#"
            className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-white/90 hover:bg-white/15"
          >
            Learn how <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>

      {/* Main nav */}
      <div className="border-b border-white/10 bg-black/30 backdrop-blur-xl">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
          <Link href="/" className="flex items-center gap-2">
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-white/10">
              {/* simple “nodes” mark */}
              <span className="block h-2 w-2 rounded-full bg-white" />
            </span>
            <span className="text-lg font-semibold tracking-tight">flowwhip</span>
          </Link>

          <nav className="hidden items-center gap-6 text-sm text-white/75 md:flex">
            {nav.map((i) => (
              <Link
                key={i.label}
                href={i.href}
                className="hover:text-white transition"
              >
                {i.label}
              </Link>
            ))}
          </nav>

          <div className="hidden items-center gap-2 md:flex">
            <Button
              className="rounded-2xl bg-[linear-gradient(90deg,#FF8A26,#FF3D2E)] text-white shadow-[0_10px_40px_rgba(255,110,30,0.25)] hover:opacity-95"
            >
              Get Started
            </Button>
          </div>

          {/* Mobile */}
          <div className="md:hidden">
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className="rounded-2xl">
                  <Menu className="h-5 w-5" />
                </Button>
              </SheetTrigger>
              <SheetContent className="border-white/10 bg-[#070510] text-white">
                <SheetHeader>
                  <SheetTitle className="text-white">Menu</SheetTitle>
                </SheetHeader>

                <div className="mt-6 flex flex-col gap-3">
                  {nav.map((i) => (
                    <Link
                      key={i.label}
                      href={i.href}
                      className="rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-3 text-white/85"
                    >
                      {i.label}
                    </Link>
                  ))}
                  <Button className="mt-2 rounded-2xl bg-[linear-gradient(90deg,#FF8A26,#FF3D2E)] text-white">
                    Get Started
                  </Button>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </header>
  );
}
