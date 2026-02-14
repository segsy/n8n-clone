// src/workflows/validator.ts
// Validates workflow graphs (nodes + edges) to keep execution safe.

export type WorkflowNodeType = "trigger.webhook" | "ai.openai" | "action.http" | "condition.if";

export type WorkflowNode = {
  id: string;
  type: WorkflowNodeType | string;
  name?: string;
  data?: Record<string, any>;
};

export type WorkflowEdge = {
  id: string;
  source: string;
  target: string;
  // Optional branching labels for conditions
  label?: "true" | "false" | string;
};

export type WorkflowGraph = {
  nodes: WorkflowNode[];
  edges: WorkflowEdge[];
};

export type ValidationIssue = {
  code:
    | "EMPTY_GRAPH"
    | "DUPLICATE_NODE_ID"
    | "UNKNOWN_NODE_TYPE"
    | "MISSING_TRIGGER"
    | "INVALID_EDGE"
    | "DISCONNECTED"
    | "CYCLE"
    | "TOO_LARGE";
  message: string;
  meta?: Record<string, any>;
};

export type ValidationResult = {
  ok: boolean;
  issues: ValidationIssue[];
};

const MAX_NODES = 150;
const
