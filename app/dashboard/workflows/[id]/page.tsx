// app/(app)/dashboard/workflows/[id]/page.tsx
import WorkflowRunner from "@/components/workflows/workflow-runner";

export default async function WorkflowBuilderPage({
  params,
}: {
  params: { id: string };
}) {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Workflow Builder</h1>
        <p className="mt-1 text-sm text-white/60">
          Run and validate executions through Inngest.
        </p>
      </div>

      <WorkflowRunner workflowId={params.id} />
    </div>
  );
}
