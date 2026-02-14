// app/(marketing)/features/transformations/page.tsx
import FeatureShell from "../_components/feature-shell";
export default function Page() {
  return (
    <FeatureShell
      eyebrow="Features / Transformations"
      title="Transform data between systems reliably."
      subtitle="Map, format, validate, and enrich payloads safely."
      bullets={["Schema validation", "JSON transforms", "Filters + conditions", "Reusable mappers"]}
    />
  );
}
