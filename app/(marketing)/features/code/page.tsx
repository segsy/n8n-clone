// app/(marketing)/features/code/page.tsx
import FeatureShell from "../_components/feature-shell";
export default function Page() {
  return (
    <FeatureShell
      eyebrow="Features / Code & Extensibility"
      title="Extend Flowwhip with code when you need it."
      subtitle="HTTP, custom nodes, and developer-friendly primitives."
      bullets={["Custom node registry", "HTTP action node", "SDK-ready architecture", "Secure secrets"]}
    />
  );
}
