// src/workflows/registry/condition.if.ts
import type { NodeHandler, NodeRunArgs } from "./index";

/**
 * Condition: IF
 * Node data config example:
 * {
 *   left: "{{input.score}}",
 *   operator: "gte",
 *   right: "80"
 * }
 *
 * Output:
 * { ok: true, branch: "true" } or { ok: true, branch: "false" }
 *
 * Engine routes branch using edge labels "true"/"false".
 */
export const conditionIf: NodeHandler = {
  type: "condition.if",
  async run({ input, node }: NodeRunArgs) {
    const op = String(node.data?.operator ?? "eq");

    const resolve = (tpl: any) => {
      if (typeof tpl !== "string") return tpl;
      return tpl.replace(/\{\{\s*([^}]+)\s*\}\}/g, (_m, path) => {
        const parts = String(path).trim().split(".");
        let cur: any = { input };
        for (const p of parts) cur = cur?.[p];
        return cur == null ? "" : String(cur);
      });
    };

    const leftRaw = resolve(node.data?.left ?? "");
    const rightRaw = resolve(node.data?.right ?? "");

    // Try numeric compare when possible
    const leftNum = Number(leftRaw);
    const rightNum = Number(rightRaw);
    const bothNumbers = Number.isFinite(leftNum) && Number.isFinite(rightNum);

    const left = bothNumbers ? leftNum : String(leftRaw);
    const right = bothNumbers ? rightNum : String(rightRaw);

    let pass = false;

    switch (op) {
      case "eq":
        pass = left === right;
        break;
      case "neq":
        pass = left !== right;
        break;
      case "gt":
        pass = (left as any) > (right as any);
        break;
      case "gte":
        pass = (left as any) >= (right as any);
        break;
      case "lt":
        pass = (left as any) < (right as any);
        break;
      case "lte":
        pass = (left as any) <= (right as any);
        break;
      case "contains":
        pass = String(left).includes(String(right));
        break;
      default:
        throw new Error(`Unsupported operator: ${op}`);
    }

    return {
      ok: true,
      branch: pass ? "true" : "false",
      evaluated: { left, operator: op, right, pass },
      nodeId: node.id,
    };
  },
};
