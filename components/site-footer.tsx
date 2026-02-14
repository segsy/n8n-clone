// components/site-footer.tsx
import Link from "next/link";
import { Container } from "@/components/site-shell";
import { Github, Youtube, Linkedin, Twitter } from "lucide-react";

const cols = [
  {
    title: "Company",
    items: ["Careers", "Contact", "Press", "Legal"],
  },
  {
    title: "Compare",
    items: ["Make vs n8n", "Zapier vs n8n", "Case Studies"],
  },
  {
    title: "Community",
    items: ["Become an expert", "Hire an expert", "Affiliate program", "Events"],
  },
  {
    title: "Resources",
    items: ["Tools", "AI agent report", "Brand Guideline", "Join user tests"],
  },
];

export function SiteFooter() {
  return (
    <footer className="mt-16 border-t border-white/10 bg-black/20">
      <Container className="py-14">
        <div className="flex flex-col items-center gap-6">
          <div className="flex items-center gap-2 text-white/80">
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-xl bg-white/10">
              <span className="block h-2 w-2 rounded-full bg-white" />
            </span>
            <span className="text-lg font-semibold">n8n</span>
          </div>

          <p className="text-white/70">Automate without limits</p>

          <div className="flex items-center gap-4 text-white/65">
            <Link href="#" className="hover:text-white">
              <Twitter className="h-5 w-5" />
            </Link>
            <Link href="#" className="hover:text-white">
              <Github className="h-5 w-5" />
            </Link>
            <Link href="#" className="hover:text-white">
              <span className="inline-flex h-5 w-5 items-center justify-center rounded-md bg-white/10 text-[10px]">
                D
              </span>
            </Link>
            <Link href="#" className="hover:text-white">
              <Linkedin className="h-5 w-5" />
            </Link>
            <Link href="#" className="hover:text-white">
              <Youtube className="h-5 w-5" />
            </Link>
          </div>

          <div className="mt-10 grid w-full gap-10 sm:grid-cols-2 lg:grid-cols-4">
            {cols.map((c) => (
              <div key={c.title}>
                <h4 className="text-sm font-semibold text-white/85">
                  {c.title}
                </h4>
                <ul className="mt-4 space-y-3 text-sm text-white/60">
                  {c.items.map((x) => (
                    <li key={x}>
                      <Link href="#" className="hover:text-white/85">
                        {x}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="mt-12 w-full border-t border-white/10 pt-6 text-center text-sm text-white/55">
            <div className="flex flex-wrap items-center justify-center gap-3">
              <Link href="#" className="hover:text-white/80">
                Imprint
              </Link>
              <span className="text-white/25">|</span>
              <Link href="#" className="hover:text-white/80">
                Security
              </Link>
              <span className="text-white/25">|</span>
              <Link href="#" className="hover:text-white/80">
                Privacy
              </Link>
              <span className="text-white/25">|</span>
              <Link href="#" className="hover:text-white/80">
                Report a vulnerability
              </Link>
            </div>
            <p className="mt-3">© {new Date().getFullYear()} n8n</p>
          </div>
        </div>
      </Container>
    </footer>
  );
}
