// app/use-cases/lead-automation/page.tsx
import LeadAutomationSection from "@/components/use-cases/LeadAutomationSection";
import LeadAutomationPricing from "@/components/use-cases/LeadAutomationPricing";

export default function Page() {
  return (
    <>
      <LeadAutomationSection />
      <div className="mx-auto max-w-6xl px-6 pb-20">
        <LeadAutomationPricing />
      </div>
    </>
  );
}
