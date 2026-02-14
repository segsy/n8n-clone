// src/inngest/functions/cronTriggers.ts
import { inngest } from "@/src/inngest/client";
import { EVENTS } from "@/src/inngest/events";

// Example daily maintenance function:
// - clean up old runs
// - sync subscription statuses
// - compress logs
export const cronTriggers = inngest.createFunction(
  {
    id: "cron-daily-maintenance",
    name: "Daily Maintenance",
  },
  // Inngest cron trigger syntax:
  { cron: "0 3 * * *" }, // daily at 03:00 UTC (adjust if you want)
  async ({ step }) => {
    // Keep it safe and minimal. Add real tasks later.
    await step.run("noop", async () => {
      return { ok: true, at: new Date().toISOString(), event: EVENTS.CRON_DAILY_MAINTENANCE };
    });

    return { ok: true };
  }
);
