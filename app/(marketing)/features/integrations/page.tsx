// app/(marketing)/features/integrations/page.tsx
import FeatureShell from "../_components/feature-shell";

export const metadata = {
  title: "Integrations • Flowwhip",
};

export default function IntegrationsFeaturePage() {
  return (
    <FeatureShell
      eyebrow="Features / Integrations"
      title="Connect anything. Ship automations faster."
      subtitle="Native integrations, OAuth connections, and HTTP building blocks — designed to scale from MVP to enterprise."
      bullets={[
        "OAuth providers + token storage",
        "Slack, HubSpot, Jira and more",
        "AI providers (OpenAI, Claude, Gemini)",
        "Webhooks + triggers + event workflows",
      ]}
      ctaHref="/signup"
      ctaLabel="Connect integrations"
    >
      {/* Replace with your real preview component later */}
      <div className="grid gap-3 sm:grid-cols-2">
        {["Slack", "HubSpot", "Jira", "OpenAI"].map((x) => (
          <div
            key={x}
            className="rounded-2xl border border-white/10 bg-white/[0.04] p-4 text-sm text-white/75"
          >
            <div className="text-white/90 font-medium">{x}</div>
            <div className="mt-1 text-xs text-white/50">Connected • Ready</div>
          </div>
        ))}
      </div>
    </FeatureShell>
  );
}
