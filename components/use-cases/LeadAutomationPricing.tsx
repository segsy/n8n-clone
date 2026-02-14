// components/use-cases/LeadAutomationPricing.tsx
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Check, Cloud, Server } from "lucide-react";

type Plan = {
  name: string;
  cta: { label: string; variant: "trial" | "sales" };
  hosting: { label: string; mode: "hosted" | "self" | "both" };
  intro: string;
  bullets: { label: string; underline?: boolean }[];
};

const plans: Plan[] = [
  {
    name: "Starter",
    cta: { label: "Start free trial", variant: "trial" },
    hosting: { label: "Hosted by n8n", mode: "hosted" },
    intro: "This plan includes:",
    bullets: [
      { label: "1 shared project", underline: true },
      { label: "5 concurrent executions", underline: true },
      { label: "Unlimited users", underline: true },
      { label: "50 AI Workflow Builder credits", underline: true },
      { label: "Forum support" },
    ],
  },
  {
    name: "Pro",
    cta: { label: "Start free trial", variant: "trial" },
    hosting: { label: "Hosted by n8n", mode: "hosted" },
    intro: "Everything in Starter plan, plus:",
    bullets: [
      { label: "3 shared projects", underline: true },
      { label: "20 concurrent executions", underline: true },
      { label: "7 days of insights", underline: true },
      { label: "150 AI Workflow Builder credits", underline: true },
      { label: "Admin roles", underline: true },
      { label: "Global variables", underline: true },
      { label: "Workflow history", underline: true },
      { label: "Execution search", underline: true },
    ],
  },
  {
    name: "Business",
    cta: { label: "Start free trial", variant: "trial" },
    hosting: { label: "Self-hosted", mode: "self" },
    intro: "Everything in Pro plan, plus:",
    bullets: [
      { label: "6 shared projects", underline: true },
      { label: "SSO, SAML and LDAP", underline: true },
      { label: "30 days of insights", underline: true },
      { label: "AI Workflow Builder coming soon", underline: true },
      { label: "Different environments", underline: true },
      { label: "Scaling options", underline: true },
      { label: "Version control using Git", underline: true },
      { label: "Forum support" },
    ],
  },
  {
    name: "Enterprise",
    cta: { label: "Contact sales", variant: "sales" },
    hosting: { label: "Hosted by n8n or Self-hosted", mode: "both" },
    intro: "Everything in Business plan, plus:",
    bullets: [
      { label: "Unlimited shared projects", underline: true },
      { label: "200+ concurrent executions", underline: true },
      { label: "365 days of insights", underline: true },
      { label: "1000 AI Workflow Builder credits (coming soon on self-hosted)", underline: true },
      { label: "External secret store integration", underline: true },
      { label: "Log streaming", underline: true },
      { label: "Extended data retention", underline: true },
      { label: "Dedicated support with SLA", underline: true },
      { label: "Invoice billing", underline: true },
    ],
  },
];

function HostingPill({ mode, label }: { mode: Plan["hosting"]["mode"]; label: string }) {
  const Icon =
    mode === "hosted" ? Cloud : mode === "self" ? Server : Cloud;

  return (
    <div className="flex items-center gap-2 text-sm text-white/80">
      <Icon className="h-4 w-4 text-white/60" />
      <span className="text-white/80">{label}</span>
      {mode === "both" && (
        <>
          <span className="text-white/50">or</span>
          <Server className="h-4 w-4 text-white/60" />
          <span className="text-white/80">Self-hosted</span>
        </>
      )}
    </div>
  );
}

export default function LeadAutomationPricing() {
  return (
    <section className="mt-14">
      <div className="grid gap-4 lg:grid-cols-4">
        {plans.map((plan) => (
          <Card
            key={plan.name}
            className="border-white/10 bg-white/5 shadow-[0_0_0_1px_rgba(255,255,255,.04)]"
          >
            <CardContent className="p-5">
              {/* CTA button */}
              <Button
                className={[
                  "w-full rounded-xl py-6 text-sm font-semibold",
                  "bg-gradient-to-r from-[#0EA5E9] via-[#4F46E5] to-[#7C3AED] text-white",
                  "hover:opacity-95",
                ].join(" ")}
              >
                {plan.cta.label}
              </Button>

              {plan.cta.variant === "trial" && (
                <p className="mt-2 text-center text-xs text-white/60">
                  No credit card required
                </p>
              )}

              <div className="my-5 h-px w-full bg-white/10" />

              {/* Hosting line */}
              <HostingPill mode={plan.hosting.mode} label={plan.hosting.label} />

              <div className="my-5 h-px w-full bg-white/10" />

              <p className="text-sm font-medium text-white/80">{plan.intro}</p>

              <ul className="mt-4 space-y-3">
                {plan.bullets.map((b) => (
                  <li key={b.label} className="flex items-start gap-3">
                    <span className="mt-0.5 inline-flex h-5 w-5 items-center justify-center rounded-full bg-white/10">
                      <Check className="h-3.5 w-3.5 text-white/80" />
                    </span>

                    <span
                      className={[
                        "text-sm leading-relaxed text-white/80",
                        b.underline ? "underline decoration-white/30 underline-offset-4" : "",
                      ].join(" ")}
                    >
                      {b.label}
                    </span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
}
