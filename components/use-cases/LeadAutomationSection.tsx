// components/use-cases/LeadAutomationSection.tsx
import Image from "next/image";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

type Feature = { title: string; description: string };
type Template = { title: string; author: string; tags: string[] };

const features: Feature[] = [
  {
    title: "Enrich leads automatically",
    description:
      "Connect form builders (Typeform, HubSpot, etc.) to validation/enrichment so every lead arrives clean and complete.",
  },
  {
    title: "Limitless CRM integration",
    description:
      "Route leads to the CRM you already use. Pipedrive? Salesforce? HubSpot? Connect and sync without glue code.",
  },
  {
    title: "Set up automated actions",
    description:
      "Trigger actions when events happen (lead status changes, new signup, purchase). Keep sales in motion.",
  },
];

const templates: Template[] = [
  {
    title: "Validate email of new contacts in Mautic",
    author: "Jonathan",
    tags: ["Mautic", "Email", "Validation"],
  },
  {
    title: "Update HubSpot when a new invoice is registered in Stripe",
    author: "Jonathan",
    tags: ["HubSpot", "Stripe", "Billing"],
  },
  {
    title: "Capture leads in HubSpot from Typeform",
    author: "Lorena",
    tags: ["HubSpot", "Typeform", "Leads"],
  },
  {
    title: "Enrich contact information with HubSpot and Clearbit",
    author: "Harshil Agrawal",
    tags: ["Clearbit", "Enrichment", "CRM"],
  },
  {
    title: "Generate PDF invoices with CustomJS API",
    author: "CustomJS",
    tags: ["PDF", "CustomJS", "Docs"],
  },
  {
    title: "Build an endpoint to perform CRUD operations (HTTP)",
    author: "Giulio",
    tags: ["API", "HTTP", "CRUD"],
  },
];

export default function LeadAutomationSection() {
  return (
    <section className="relative overflow-hidden py-20">
      {/* Background */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-[#120A1F] via-[#1A0B22] to-[#0B0714]" />
      <div className="absolute inset-0 -z-10 opacity-60 [background:radial-gradient(900px_500px_at_20%_10%,rgba(255,128,0,.18),transparent_55%),radial-gradient(900px_500px_at_80%_30%,rgba(138,92,246,.18),transparent_60%)]" />

      <div className="mx-auto max-w-6xl px-6">
        {/* Hero */}
        <div className="grid items-center gap-10 lg:grid-cols-2">
          <div>
            <Badge className="mb-4 bg-orange-500/15 text-orange-300 hover:bg-orange-500/20">
              Scale your operations
            </Badge>

            <h2 className="text-4xl font-semibold tracking-tight text-white md:text-5xl">
              Automate lead <span className="text-white/70">management</span>
            </h2>

            <p className="mt-4 max-w-xl text-base leading-relaxed text-white/70">
              Connect your marketing tools to manage leads faster — enrich data,
              route to your CRM, and trigger follow-up actions automatically.
            </p>

            <div className="mt-7 flex flex-wrap gap-3">
              <Button className="bg-orange-500 text-black hover:bg-orange-400">
                Get Started
              </Button>
              <Button variant="outline" className="border-white/15 text-white hover:bg-white/5">
                Contact Sales
              </Button>
            </div>
          </div>

          {/* Workflow preview (replace src with your asset) */}
          <Card className="border-white/10 bg-white/5 shadow-[0_0_0_1px_rgba(255,255,255,.04),0_20px_80px_rgba(0,0,0,.45)]">
            <CardContent className="p-3 md:p-4">
              <div className="relative aspect-[16/9] overflow-hidden rounded-xl bg-white">
                {/* Swap with your real screenshot */}
                <Image
                  src="/use-cases/lead-workflow.png"
                  alt="Lead automation workflow preview"
                  fill
                  className="object-contain"
                  priority={false}
                />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Feature cards row */}
        <div className="mt-12 grid gap-4 lg:grid-cols-3">
          {features.map((f) => (
            <Card
              key={f.title}
              className="border-white/10 bg-white/5"
            >
              <CardHeader className="space-y-2">
                <CardTitle className="text-base text-white">
                  <span className="mr-2 text-yellow-300">⚡</span>
                  {f.title}
                </CardTitle>
              </CardHeader>
              <CardContent className="text-sm leading-relaxed text-white/70">
                {f.description}
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Templates header */}
        <div className="mt-16 text-center">
          <h3 className="text-3xl font-semibold tracking-tight text-white md:text-4xl">
            Ready to use templates
          </h3>
          <div className="mt-6">
            <Button className="bg-indigo-500 text-white hover:bg-indigo-400">
              Browse All Templates
            </Button>
          </div>
        </div>

        {/* Templates grid */}
        <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {templates.map((t) => (
            <Card key={t.title} className="border-white/10 bg-white/5">
              <CardHeader className="space-y-3">
                <div className="flex items-center gap-2 text-xs text-white/60">
                  <span className="rounded-md bg-white/10 px-2 py-1">≡</span>
                  <span className="rounded-md bg-white/10 px-2 py-1">✦</span>
                  <span className="rounded-md bg-white/10 px-2 py-1">▶</span>
                  <span className="rounded-md bg-white/10 px-2 py-1">+3</span>
                </div>

                <CardTitle className="text-base text-white">{t.title}</CardTitle>
              </CardHeader>

              <CardContent className="flex items-center justify-between gap-3">
                <div className="flex flex-wrap gap-2">
                  {t.tags.slice(0, 2).map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-white/10 bg-white/5 px-2 py-1 text-xs text-white/70"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="flex items-center gap-2">
                  <div className="h-7 w-7 rounded-full bg-white/10" />
                  <span className="text-xs text-white/70">{t.author}</span>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* CTA card */}
        <Card className="mt-16 border-white/10 bg-gradient-to-r from-white/10 to-white/5">
          <CardContent className="flex flex-col items-center gap-6 p-10 text-center">
            <h4 className="text-3xl font-semibold text-white md:text-4xl">
              Scale your company&apos;s operations with our advanced on-prem or cloud automation
            </h4>
            <div className="flex flex-wrap justify-center gap-3">
              <Button className="bg-indigo-500 text-white hover:bg-indigo-400">
                Get started
              </Button>
              <Button variant="outline" className="border-white/15 text-white hover:bg-white/5">
                Contact Sales
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
