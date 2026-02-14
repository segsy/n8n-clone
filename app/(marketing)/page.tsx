import {
  SectionShell,
  HeroSplitCard,
  UseCasesTabs,
  PricingCardsN8nStyle,
  TemplateCardsGrid,
  ThreeStepCards,
  BigCtaBanner,
  PunchlineCta,
  FaqAccordion,
} from "@/lib/utils/marketing/n8n-cards";

export default function Page() {
  return (
    <>
      {/* LIMITLESS INTEGRATIONS */}
      <SectionShell>
        <HeroSplitCard
          eyebrow="1000+ integrations"
          title="Limitless integrations"
          description="Current tools have limits to integrations? With n8n, you can build the automation that meets your exact needs."
          primaryCta={{ label: "Get Started" }}
          secondaryCta={{ label: "Contact Sales" }}
          image={{
            src: "/images/workflow-limitless.png", // replace
            alt: "Workflow diagram",
          }}
        />
      </SectionShell>

      {/* HOW TEAMS INTEGRATE */}
      <SectionShell>
        <UseCasesTabs
          tabs={[
            {
              key: "complex",
              label: "Complex systems at your fingertips",
              bullets: [
                "Why spend extra on advanced integration add-ons when you can build them yourself?",
                "Orchestrate all your apps into one custom automation.",
              ],
              imageSrc: "/images/workflow-integrate.png",
            },
            {
              key: "features",
              label: "Unlock additional features",
              bullets: [
                "Test and ship features faster with reusable workflow building blocks.",
                "Add validations, guardrails, and conditional branching reliably.",
              ],
              imageSrc: "/images/workflow-features.png",
            },
            {
              key: "path",
              label: "You define the path, n8n will follow",
              bullets: [
                "Create deterministic routing and fallbacks so automation stays stable.",
                "Scale up execution volume without rewriting your logic.",
              ],
              imageSrc: "/images/workflow-path.png",
            },
          ]}
        />
      </SectionShell>

      {/* PRICING */}
      <SectionShell>
        <PricingCardsN8nStyle />
      </SectionShell>

      {/* READY TO USE TEMPLATES */}
      <SectionShell>
        <TemplateCardsGrid />
      </SectionShell>

      {/* HOW IT WORKS */}
      <SectionShell>
        <ThreeStepCards />
      </SectionShell>

      {/* BACKEND PROTOTYPING */}
      <SectionShell>
        <HeroSplitCard
          eyebrow="Production-ready"
          title="SaaS backend prototyping"
          description="Quickly set up endpoints for new features and internal tooling, investigate and fix endpoints when they don’t work, and more."
          primaryCta={{ label: "Get Started" }}
          secondaryCta={{ label: "Contact Sales" }}
          image={{
            src: "/images/workflow-backend.png",
            alt: "Backend prototyping workflow",
          }}
        />
      </SectionShell>

      {/* BIG CTA (scale operations) */}
      <SectionShell>
        <BigCtaBanner title="Scale your company’s operations with our advanced on-prem or cloud automation" />
      </SectionShell>

      {/* PUNCHLINE CTA */}
      <SectionShell>
        <PunchlineCta />
      </SectionShell>

      {/* FAQ */}
      <SectionShell>
        <FaqAccordion />
      </SectionShell>
    </>
  );
}
