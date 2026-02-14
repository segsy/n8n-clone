// components/nav/Navbar.tsx (usage example)
import Link from "next/link";
import { TemplatesMegaMenu } from "./TemplatesMegaMenu";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-black/40 backdrop-blur">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-4">
        <Link href="/" className="text-white/90 font-semibold">
          Flowwhip
        </Link>

        <nav className="flex items-center gap-2">
          <Link
            href="/features/integrations"
            className="rounded-full px-3 py-2 text-sm font-medium text-white/80 hover:text-white hover:bg-white/5 transition"
          >
            Integrations
          </Link>

          {/* ✅ Updated Templates menu to match the screenshots */}
          <TemplatesMegaMenu />

          <Link
            href="/features/pricing"
            className="rounded-full px-3 py-2 text-sm font-medium text-white/80 hover:text-white hover:bg-white/5 transition"
          >
            Pricing
          </Link>
        </nav>
      </div>
    </header>
  );
}
