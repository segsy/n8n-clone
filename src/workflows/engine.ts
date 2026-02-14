// src/workflows/engine.ts


// src/workflows/engine.ts
// Execution engine (enterprise-ish MVP):
// - Validates + compiles graph
// - Executes nodes in a deterministic traversal
// - Supports: trigger.webhook, ai.openai, action.http, condition.if
// - Emits step-level callbacks for UI streaming / logs
//
// You can later add: parallel branches, retries per node, timeouts, rate limits, secrets vault.

import { compileWorkflow, type CompiledWorkflow } from "@/src/workflows/compiler";
import {
  type WorkflowGraph,
  type ValidationResult,
  type WorkflowNode,
} from "@/src/workflows/validator";
import { validateGraph } from "@/src/workflows/validator"; // you started this file earlier
import { getNodeHandler } from "@/src/workflows/registry";
import type { Plan } from "@/src/workflows/limits";
import { assertLimit } from "@/src/workflows/limits";

export type StepStatus = "queued" | "running" | "success" | "error" | "skipped";

export type EngineCallbacks = {
  onRunStart?: (meta: { runId: string; workflowId: string }) => void | Promise<void>;
  onRunEnd?: (meta: { runId: string; status: "success" | "error" }) => void | Promise<void>;
  onStepStart?: (evt: { runId: string; nodeId: string; name: string }) => void | Promise<void>;
  onStepEnd?: (evt: {
    runId: string;
    nodeId: string;
    name: string;
    status: StepStatus;
    input?: any;
    output?: any;
    error?: string;
  }) => void | Promise<void>;
};

export type EngineContext = {
  runId: string;
  workflowId: string;
  workspaceId?: string;
  plan: Plan;
  // Provided secrets/config can be injected here later
  env?: Record<string, string>;
  // Arbitrary input payload for triggers
  input?: Record<string, any>;
};

export type StepRecord = {
  nodeId: string;
  name: string;
  type: string;
  status: StepStatus;
  startedAt?: number;
  finishedAt?: number;
  input?: any;
  output?: any;
  error?: string;
};

export type EngineResult = {
  ok: boolean;
  validation: ValidationResult;
  compiled?: CompiledWorkflow;
  steps: StepRecord[];
  error?: string;
};

type RuntimeState = {
  steps: StepRecord[];
  // per node output storage (to feed later nodes)
  outputs: Record<string, any>;
  // step status lookup
  status: Record<string, StepStatus>;
};

function now() {
  return Date.now();
}

function safeJson(x: any) {
  try {
    return x == null ? x : JSON.parse(JSON.stringify(x));
  } catch {
    return x;
  }
}

export async function executeWorkflowGraph(args: {
  graph: WorkflowGraph;
  ctx: EngineContext;
  callbacks?: EngineCallbacks;
}): Promise<EngineResult> {
  const { graph, ctx, callbacks } = args;

  // ---- Limits (nodes) ----
  assertLimit({
    plan: ctx.plan,
    key: "maxNodesPerWorkflow",
    current: graph.nodes.length,
    extra: 0,
  });

  const validation = validateGraph(graph);
  if (!validation.ok) {
    return { ok: false, validation, steps: [], error: "Graph validation failed" };
  }

  const compiled = compileWorkflow(graph);

  const state: RuntimeState = {
    steps: [],
    outputs: {},
    status: {},
  };

  await callbacks?.onRunStart?.({ runId: ctx.runId, workflowId: ctx.workflowId });

  try {
    // Traverse in compiled order; routing is handled after each step.
    // Note: For parallel branching, you’d schedule multiple queues.
    const visited = new Set<string>();
    let cursor: string | null = compiled.entryNodeId;

    // If entry missing for some reason, fallback to first in order
    if (!cursor) cursor = compiled.order[0] ?? null;

    while (cursor) {
      if (visited.has(cursor)) {
        // prevent infinite loops
        break;
      }
      visited.add(cursor);

      const step = compiled.steps[cursor];
      if (!step) break;

      const handler = getNodeHandler(step.type);
      const rec: StepRecord = {
        nodeId: step.id,
        name: step.name,
        type: step.type,
        status: "queued",
      };
      state.steps.push(rec);

      // Prepare input: combine global input + previous outputs
      const input = {
        ...(ctx.input ?? {}),
        $outputs: safeJson(state.outputs),
        $node: safeJson(step.data),
      };

      // condition short-circuiting: handler returns { next?: string } or branch label
      rec.status = "running";
      rec.startedAt = now();
      rec.input = safeJson(input);

      await callbacks?.onStepStart?.({ runId: ctx.runId, nodeId: rec.nodeId, name: rec.name });

      try {
        const output = await handler.run({
          input,
          node: step,
          ctx,
        });

        rec.output = safeJson(output);
        rec.status = "success";
        rec.finishedAt = now();
        state.status[rec.nodeId] = "success";
        state.outputs[rec.nodeId] = safeJson(output);

        await callbacks?.onStepEnd?.({
          runId: ctx.runId,
          nodeId: rec.nodeId,
          name: rec.name,
          status: rec.status,
          input: rec.input,
          output: rec.output,
        });

        // ---- Routing rules ----
        // - If handler returns { nextNodeId }, go there
        // - If condition node returns { branch: "true"|"false" }, follow compiled.branches
        // - Else follow first next
        let next: string | null = null;

        if (output && typeof output === "object") {
          if (typeof (output as any).nextNodeId === "string") {
            next = (output as any).nextNodeId;
          } else if (typeof (output as any).branch === "string" && step.branches) {
            next = step.branches[(output as any).branch] ?? null;
          }
        }

        if (!next) {
          next = step.next?.[0] ?? null;
        }

        cursor = next;
      } catch (err: any) {
        rec.status = "error";
        rec.error = err?.message ?? "Step failed";
        rec.finishedAt = now();
        state.status[rec.nodeId] = "error";

        await callbacks?.onStepEnd?.({
          runId: ctx.runId,
          nodeId: rec.nodeId,
          name: rec.name,
          status: rec.status,
          input: rec.input,
          error: rec.error,
        });

        // stop the run on error (n8n-like default)
        throw err;
      }
    }

    await callbacks?.onRunEnd?.({ runId: ctx.runId, status: "success" });
    return { ok: true, validation, compiled, steps: state.steps };
  } catch (e: any) {
    await callbacks?.onRunEnd?.({ runId: ctx.runId, status: "error" });
    return {
      ok: false,
      validation,
      compiled,
      steps: state.steps,
      error: e?.message ?? "Run failed",
    };
  }
}

export async function executeWorkflow({ graph, context }) {
  const nodes = graph.nodes
  const edges = graph.edges

  const executionMap = buildExecutionOrder(nodes, edges)

  for (const node of executionMap) {
    await executeNode(node, context)
  }
}

async function executeNode(node, context) {
  switch (node.type) {
    case "trigger":
      return context.payload
    case "ai":
      return runAI(node.config)
    case "http":
      return fetch(node.config.url)
    case "condition":
      return evaluate(node.config)
    default:
      throw new Error("Unknown node")
  }
}

