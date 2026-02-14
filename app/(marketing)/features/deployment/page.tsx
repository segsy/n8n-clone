// app/(marketing)/features/deployment/page.tsx
import FeatureShell from "../_components/feature-shell";
export default function Page() {
  return (
    <FeatureShell
      eyebrow="Features / Deployment & Control"
      title="Deploy with confidence. Control with precision."
      subtitle="Limits, permissions, billing enforcement — enterprise-ready."
      bullets={["RBAC + permissions", "Plan limits", "Audit logs", "Secure webhooks"]}
    />
  );
}
