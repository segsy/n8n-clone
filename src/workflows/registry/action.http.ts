// src/workflows/registry/action.http.ts
import type { NodeHandler, NodeRunArgs } from "./index";

/**
 * Action: HTTP Request
 * Node data config example:
 * {
 *   method: "POST",
 *   url: "https://example.com/api",
 *   headers: { "Content-Type": "application/json" },
 *   body: { foo: "{{input.foo}}" }
 * }
 */
export const actionHttp: NodeHandler = {
  type: "action.http",
  async run({ input, node }: NodeRunArgs) {
    const method = String(node.data?.method ?? "GET").toUpperCase();
    const url = String(node.data?.url ?? "");
    if (!url) throw new Error("HTTP node missing `url`");

    const headers = (node.data?.headers ?? {}) as Record<string, string>;

    // Interpolate strings in a JSON-like object
    const interpolate = (val: any): any => {
      if (typeof val === "string") {
        return val.replace(/\{\{\s*([^}]+)\s*\}\}/g, (_m, path) => {
          const parts = String(path).trim().split(".");
          let cur: any = { input };
          for (const p of parts) cur = cur?.[p];
          return cur == null ? "" : String(cur);
        });
      }
      if (Array.isArray(val)) return val.map(interpolate);
      if (val && typeof val === "object") {
        const out: any = {};
        for (const k of Object.keys(val)) out[k] = interpolate(val[k]);
        return out;
      }
      return val;
    };

    const bodyData =
      method === "GET" || method === "HEAD"
        ? undefined
        : interpolate(node.data?.body ?? undefined);

    const res = await fetch(url, {
      method,
      headers,
      body: bodyData ? JSON.stringify(bodyData) : undefined,
    });

    const contentType = res.headers.get("content-type") || "";
    const isJson = contentType.includes("application/json");

    const payload = isJson ? await res.json().catch(() => null) : await res.text().catch(() => "");

    if (!res.ok) {
      throw new Error(`HTTP request failed (${res.status}): ${typeof payload === "string" ? payload : "See payload"}`);
    }

    return {
      ok: true,
      status: res.status,
      url,
      method,
      data: payload,
    };
  },
};
