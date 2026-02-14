// src/inngest/functions/runWorkflow.ts
import { inngest } from "@/src/inngest/client";
import { EVENTS, type WorkflowGraph } from "@/src/inngest/events";
import { updateRun } from "@/src/db/queries";

// If you already have a workflow execution engine, swap this stub with it:
// import { executeGraph } from "@/src/workflows/engine";

type StepResult = {
  nodeId: string;
  status: "success" | "error";
  output?: any;
  error?: string;
};

async function executeGraphStub(graph: WorkflowGraph): Promise<StepResult[]> {
  // Replace with your real engine. This stub just "runs" nodes in order.
  const results: StepResult[] = [];
  for (const n of graph.nodes) {
    // pretend some work
    await new Promise((r) => setTimeout(r, 120));
    results.push({ nodeId: n.id, status: "success", output: { ok: true } });
  }
  return results;
}

export const runWorkflow = inngest.createFunction(
  {
    id: "run-workflow",
    name: "Run Workflow",
    concurrency: { limit: 50 }, // tune for your plan tiers
  },
  { event: EVENTS.WORKFLOW_RUN },
  async ({ event, step }) => {
    const { workflowId, runId, workflowVersionId, graph } = event.data;

    await step.run("db:mark-running", async () => {
      await updateRun({ runId, status: "running" });
    });

    try {
      const results = await step.run("engine:execute-graph", async () => {
        return executeGraphStub(graph);
      });

      // If you want to persist step logs, add a `run_steps` table later.
      // For now, we mark run success.
      await step.run("db:mark-success", async () => {
        await updateRun({ runId, status: "success", completed: true });
      });

      return {
        ok: true,
        workflowId,
        runId,
        workflowVersionId,
        results,
      };
    } catch (err: any) {
      await step.run("db:mark-error", async () => {
        await updateRun({ runId, status: "error", completed: true });
      });

      return {
        ok: false,
        workflowId,
        runId,
        error: err?.message ?? "Run failed",
      };
    }
  }
);
