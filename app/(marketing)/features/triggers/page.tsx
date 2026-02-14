// app/(marketing)/features/triggers/page.tsx
import FeatureShell from "../_components/feature-shell";
export default function Page() {
  return (
    <FeatureShell
      eyebrow="Features / Triggers & Events"
      title="Triggers, webhooks, schedules — built for scale."
      subtitle="Event-driven workflows with Inngest: retries, concurrency, and cron."
      bullets={["Webhook triggers", "Cron schedules", "Event fan-out", "Retries + backoff"]}
    />
  );
}
