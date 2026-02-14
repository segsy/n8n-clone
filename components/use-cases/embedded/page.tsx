import { UseCaseSection } from "@/components/use-cases/use-case-section"

export default function EmbeddedAutomationPage() {
  return (
    <main className="min-h-screen bg-[#07050D]">
      <UseCaseSection
        eyebrow="Embedded automation"
        heading="Native automation workflows inside your product"
        subheading="White-label the UI and give customers access to hundreds of native integrations — without rebuilding an automation engine."
        cards={[
          {
            eyebrow: "How it works",
            title: "Make it yours",
            description:
              "Embed n8n, match your brand, and let users create workflows safely inside your app.",
            media: { src: "/use-cases/embed/how-it-works.png", alt: "Embedded automation UI" },
          },
          {
            eyebrow: "Licensing",
            title: "Understand embed licensing",
            description:
              "Learn when you need an embed license, what’s included, and how to get started with your rollout.",
            media: { src: "/use-cases/embed/embed-faq.png", alt: "Embed license FAQ" },
          },
        ]}
        faqs={[
          {
            q: "How do I know I need an embed license?",
            a: "You’ll typically need an embed license if you host n8n as part of a commercial offering or provide access to the UI to end users (white-labeling, reselling, or cloud hosting).",
          },
          {
            q: "How much does an embed license cost?",
            a: "Pricing depends on scope and requirements. Contact sales for an exact quote for your use case.",
          },
          {
            q: "What do I get with the embed license?",
            a: "It allows you to white-label and integrate n8n into your product and make it available to your customers.",
          },
          {
            q: "How do I get started?",
            a: "Talk to sales to confirm your use case, get the code, and share the docs internally so you can build + test against your requirements.",
          },
        ]}
      />
    </main>
  )
}
