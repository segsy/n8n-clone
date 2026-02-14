// src/workflows/registry/index.ts
import { triggerWebhook } from "./trigger.webhook";
import { aiOpenAI } from "./ai.openai";
import { actionHttp } from "./action.http";
import { conditionIf } from "./condition.if";

export type NodeRunArgs = {
  input: any;
  node: { id: string; type: string; name: string; data: Record<string, any>; next: string[]; branches?: Record<string, string> };
  ctx: { runId: string; workflowId: string; workspaceId?: string; plan: any; env?: Record<string, string> };
};

export type NodeHandler = {
  type: string;
  run: (args: NodeRunArgs) => Promise<any>;
};

const handlers: Record<string, NodeHandler> = {
  [triggerWebhook.type]: triggerWebhook,
  [aiOpenAI.type]: aiOpenAI,
  [actionHttp.type]: actionHttp,
  [conditionIf.type]: conditionIf,
};

export function getNodeHandler(type: string): NodeHandler {
  const h = handlers[type];
  if (!h) {
    const err = new Error(`Unknown node type: ${type}`);
    (err as any).code = "UNKNOWN_NODE_TYPE";
    throw err;
  }
  return h;
}
