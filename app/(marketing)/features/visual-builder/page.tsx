// app/(marketing)/features/visual-builder/page.tsx
import FeatureShell from "../_components/feature-shell";
export default function Page() {
  return (
    <FeatureShell
      eyebrow="Features / Visual Builder"
      title="A visual workflow builder that feels like magic."
      subtitle="Drag, connect, run, monitor. n8n-style UX with your own product rules."
      bullets={["Node graph builder", "Live execution timeline", "Reusable templates", "Version history"]}
    />
  );
}
