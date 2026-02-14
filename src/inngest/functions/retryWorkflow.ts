// src/inngest/functions/retryWorkflow.ts
import { inngest } from "@/src/inngest/client";
import { EVENTS } from "@/src/inngest/events";
import { createRun } from "@/src/db/queries";

export const retryWorkflow = inngest.createFunction(
  {
    id: "retry-workflow",
    name: "Retry Workflow",
  },
  { event: EVENTS.WORKFLOW_RETRY },
  async ({ event, step }) => {
    const { workflowId, graph, retryOfRunId } = event.data;

    // Create a NEW run for the retry, then dispatch the standard run event
    const newRun = await step.run("db:create-retry-run", async () => {
      return createRun({
        workflowId,
        status: "queued",
      });
    });

    await step.run("event:dispatch-run", async () => {
      await inngest.send({
        name: EVENTS.WORKFLOW_RUN,
        data: {
          workflowId,
          runId: newRun.id,
          graph,
          input: { retryOfRunId },
        },
      });
    });

    return { ok: true, workflowId, runId: newRun.id, retryOfRunId };
  }
);
