import Image from "next/image";
import { WorkflowSVG } from "@/lib/utils/marketing/WorkflowSVG";

export function UseCaseSection({ title }: { title: string }) {
  return (
    <section className="mx-auto max-w-6xl px-6 pb-24">
      <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-10">
        <h4 className="text-xl text-white/80">{title}</h4>
        <Image
  src="/workflows/sales.svg"
  alt="Sales automation workflow"
  fill
  className="object-contain opacity-90"
/>
        <p className="mt-2 text-white/60">Automate complex workflows with AI agents and tools.</p>
        <div className="mt-6 h-64 rounded-xl bg-black/40 border border-white/10 flex items-center justify-center">
          <span className="text-white/30">Workflow Preview</span>
        </div>
        <div className="mt-6 h-64 rounded-xl bg-black/40 border border-white/10 p-4">
  <WorkflowSVG />
</div>

      </div>
    </section>
  );
}