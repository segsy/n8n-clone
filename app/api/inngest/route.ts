// app/api/inngest/route.ts
import { serve } from "inngest/next";
import { inngest } from "@/src/inngest/client";
import { runWorkflow } from "@/src/inngest/functions/runWorkflow";
import { retryWorkflow } from "@/src/inngest/functions/retryWorkflow";
import { cronTriggers } from "@/src/inngest/functions/cronTriggers";

// In Next.js App Router this must be edge-safe if you want,
// but Node runtime is usually fine for Inngest handler:
export const runtime = "nodejs";

export const { GET, POST, PUT } = serve({
  client: inngest,
  functions: [runWorkflow, retryWorkflow, cronTriggers],
});
