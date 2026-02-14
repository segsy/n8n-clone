import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ChevronDown } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuTrigger, 
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu";

export function Navbar() {
    return (
        <header className="sticky top-0 z-50 border-b border-white/10 bg-black/40 backdrop-blur">
<nav className="hidden md:flex items-center gap-6 text-sm text-white/80">
  <DropdownMenu>
    <DropdownMenuTrigger asChild>
      <button className="group inline-flex items-center gap-1 rounded-full px-3 py-1.5 text-white/80 hover:text-white transition">
        Product
        <ChevronDown className="h-4 w-4 opacity-70 group-hover:opacity-100 transition" />
      </button>
    </DropdownMenuTrigger>

    <DropdownMenuContent
      align="start"
      className="w-64 rounded-2xl border-white/10 bg-[#0b0615]/80 backdrop-blur-xl text-white shadow-2xl"
    >
      <DropdownMenuItem asChild>
        <Link href="#product-overview" className="cursor-pointer">
          Product overview
        </Link>
      </DropdownMenuItem>

      <DropdownMenuItem asChild>
        <Link href="#integrations" className="cursor-pointer">
          Integrations
        </Link>
      </DropdownMenuItem>

      <DropdownMenuItem asChild>
        <Link href="#templates" className="cursor-pointer">
          Templates
        </Link>
      </DropdownMenuItem>

      <DropdownMenuItem asChild>
        <Link href="#ai" className="cursor-pointer">
          AI
        </Link>
      </DropdownMenuItem>

      <DropdownMenuSeparator className="bg-white/10" />

      <DropdownMenuItem asChild>
        <Link href="#pricing" className="cursor-pointer">
          Pricing
        </Link>
      </DropdownMenuItem>

      <DropdownMenuItem asChild>
        <Link href="#enterprise" className="cursor-pointer">
          Enterprise
        </Link>
      </DropdownMenuItem>
    </DropdownMenuContent>
  </DropdownMenu>

  <Link href="#use-cases" className="hover:text-white transition">
    Use Cases
  </Link>
  <Link href="#docs" className="hover:text-white transition">
    Docs
  </Link>
  <Link href="#community" className="hover:text-white transition">
    Community
  </Link>
  <Link href="#pricing" className="hover:text-white transition">
    Pricing
  </Link>
</nav>

<Button className="rounded-full">Start building</Button>
</div>
</header>

    );
}