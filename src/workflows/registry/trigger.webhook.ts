// src/workflows/registry/trigger.webhook.ts
import type { NodeHandler, NodeRunArgs } from "./index";

/**
 * Trigger: Webhook
 * In a real system, this node is "activated" by an incoming webhook event.
 * During a manual Run in the builder, we just pass through the input payload.
 */
export const triggerWebhook: NodeHandler = {
  type: "trigger.webhook",
  async run({ input, node }: NodeRunArgs) {
    return {
      ok: true,
      trigger: "webhook",
      received: input ?? {},
      nodeId: node.id,
    };
  },
};
