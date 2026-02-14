// src/inngest/events.ts
// Centralized event names + payload types

export const EVENTS = {
  WORKFLOW_RUN: "workflow/run",
  WORKFLOW_RETRY: "workflow/retry",
  CRON_DAILY_MAINTENANCE: "cron/daily-maintenance",
} as const;

export type WorkflowGraph = {
  nodes: Array<{
    id: string;
    type: string;
    data?: Record<string, any>;
    position?: { x: number; y: number };
  }>;
  edges: Array<{
    id: string;
    source: string;
    target: string;
    data?: Record<string, any>;
  }>;
};

export type WorkflowRunEvent = {
  name: typeof EVENTS.WORKFLOW_RUN;
  data: {
    workflowId: string;
    runId: string; // created immediately by API
    workflowVersionId?: string;
    graph: WorkflowGraph;
    input?: Record<string, any>;
    workspaceId?: string;
    triggeredByUserId?: string;
  };
};

export type WorkflowRetryEvent = {
  name: typeof EVENTS.WORKFLOW_RETRY;
  data: {
    workflowId: string;
    runId: string;
    retryOfRunId: string;
    workflowVersionId?: string;
    graph: WorkflowGraph;
    reason?: string;
  };
};

export type DailyMaintenanceEvent = {
  name: typeof EVENTS.CRON_DAILY_MAINTENANCE;
  data: { at: string };
};

export type InngestEvent = WorkflowRunEvent | WorkflowRetryEvent | DailyMaintenanceEvent;
