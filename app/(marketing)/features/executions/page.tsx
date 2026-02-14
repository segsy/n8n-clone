// app/(marketing)/features/executions/page.tsx
import FeatureShell from "../_components/feature-shell";
export default function Page() {
  return (
    <FeatureShell
      eyebrow="Features / Execution & Monitoring"
      title="Know exactly what ran, and why."
      subtitle="Runs, steps, logs, and timelines — designed for debugging."
      bullets={["Runs history", "Step-by-step logs", "SSE live updates", "Error tracing"]}
    />
  );
}
