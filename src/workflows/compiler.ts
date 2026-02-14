// src/workflows/compiler.ts
// Optional "compile" step: graph (nodes/edges) -> ordered steps + routing.
// This keeps engine simple and makes validation/execution deterministic.

import type { WorkflowGraph, WorkflowNode, WorkflowEdge } from "@/src/workflows/validator";

export type CompiledStep = {
  id: string;          // nodeId
  type: string;        // node.type
  name: string;
  data: Record<string, any>;
  next: string[];      // next node ids (order preserved)
  // For condition nodes: label-based routing
  branches?: Record<string, string>; // e.g. { true: "nodeA", false: "nodeB" }
};

export type CompiledWorkflow = {
  entryNodeId: string;
  steps: Record<string, CompiledStep>;
  order: string[]; // topological-ish order for predictable traversal
};

function nodeDisplayName(n: WorkflowNode) {
  return n.name || n.data?.label || n.type || n.id;
}

export function compileWorkflow(graph: WorkflowGraph): CompiledWorkflow {
  const nodesById = new Map<string, WorkflowNode>();
  for (const n of graph.nodes) nodesById.set(n.id, n);

  const edgesOut = new Map<string, WorkflowEdge[]>();
  for (const e of graph.edges) {
    const list = edgesOut.get(e.source) ?? [];
    list.push(e);
    edgesOut.set(e.source, list);
  }

  // find entry: prefer trigger.* node, else first node
  const entry =
    graph.nodes.find((n) => String(n.type).startsWith("trigger."))?.id ??
    graph.nodes[0]?.id ??
    "";

  const steps: Record<string, CompiledStep> = {};
  for (const n of graph.nodes) {
    const out = edgesOut.get(n.id) ?? [];

    // Build basic next list
    const next = out.map((e) => e.target);

    // Condition branching support
    let branches: Record<string, string> | undefined;
    if (String(n.type) === "condition.if") {
      branches = {};
      for (const e of out) {
        const key = e.label ?? "default";
        branches[key] = e.target;
      }
    }

    steps[n.id] = {
      id: n.id,
      type: String(n.type),
      name: nodeDisplayName(n),
      data: n.data ?? {},
      next,
      ...(branches ? { branches } : {}),
    };
  }

  // Build a stable traversal order (DFS from entry; then append any disconnected)
  const seen = new Set<string>();
  const order: string[] = [];

  const dfs = (id: string) => {
    if (!id || seen.has(id)) return;
    seen.add(id);
    order.push(id);
    const nxt = steps[id]?.next ?? [];
    for (const t of nxt) dfs(t);
  };

  dfs(entry);

  // Append remaining nodes (in case of disconnected segments)
  for (const n of graph.nodes) {
    if (!seen.has(n.id)) order.push(n.id);
  }

  return { entryNodeId: entry, steps, order };
}
