import { Button } from "@/components/ui/button";
import Image from "next/image";

export default function ProductOverview() {
  return (

<section id="product-overview" className="mx-auto max-w-6xl px-6 pb-24">
  <div className="flex items-end justify-between gap-6">
    <div>
      <h2 className="text-3xl md:text-5xl font-semibold text-white/90">
        Product overview
      </h2>
      <p className="mt-3 max-w-2xl text-white/65">
        Secure execution, team-based access, and deploy-anywhere infrastructure — with n8n-style clarity.
      </p>
    </div>

    <div className="hidden md:block">
      <Button
        variant="outline"
        className="rounded-full border-white/15 bg-white/[0.03] hover:bg-white/[0.06]"
      >
        View docs
      </Button>
    </div>
  </div>

  <div className="mt-10 grid gap-6 md:grid-cols-2">
    {[
      {
        title: "Fetch secrets",
        text:
          "Fetch secrets from AWS Secrets Manager, Azure Key Vault, GCP, HashiCorp Vault, and Infisical — without saving them in Flowwhip.",
        img: "/product/68958.png",
      },
      {
        title: "Limit access",
        text:
          "Use projects and roles to control access to workflows and credentials — without sharing every workflow individually.",
        img: "/product/68957.png",
      },
      {
        title: "Host on premise",
        text:
          "Run on Docker or Kubernetes in minutes. Go fully on-premise, air-gapped, or use our secure cloud.",
        img: "/product/68956.png",
      },
      {
        title: "Trust SOC 2",
        text:
          "SOC 2 audited with regular external penetration tests — security you can show your compliance team.",
        img: "/product/68955.png",
      },
    ].map((c) => (
      <div
        key={c.title}
        className="group relative overflow-hidden rounded-3xl border border-white/10 bg-white/[0.04]"
      >
        <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
          <div className="absolute -top-24 -right-24 h-72 w-72 rounded-full bg-purple-500/15 blur-3xl" />
          <div className="absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-orange-500/10 blur-3xl" />
        </div>

        <div className="p-8">
          <div className="relative mb-6 aspect-[16/9] w-full overflow-hidden rounded-2xl border border-white/10 bg-black/40">
            <Image
              src={c.img}
              alt={c.title}
              fill
              className="object-cover opacity-95 group-hover:opacity-100 transition"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
          </div>

          <h3 className="text-2xl font-semibold">{c.title}</h3>
          <p className="mt-3 text-sm leading-relaxed text-white/65">{c.text}</p>

          <div className="mt-6 inline-flex items-center gap-2 text-sm text-white/80">
            <span className="opacity-80">Read more</span>
            <span aria-hidden className="translate-x-0 group-hover:translate-x-0.5 transition">
              →
            </span>
          </div>
        </div>
      </div>
    ))}
  </div>
</section>
  );
}