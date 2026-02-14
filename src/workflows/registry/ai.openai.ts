// src/workflows/registry/ai.openai.ts
import type { NodeHandler, NodeRunArgs } from "./index";

/**
 * AI: OpenAI
 * Requires env:
 * - OPENAI_API_KEY
 *
 * Node data config example:
 * {
 *   model: "gpt-4o-mini",
 *   prompt: "Summarize this: {{input.text}}",
 *   temperature: 0.2
 * }
 */
export const aiOpenAI: NodeHandler = {
  type: "ai.openai",
  async run({ input, node, ctx }: NodeRunArgs) {
    const apiKey = ctx.env?.OPENAI_API_KEY || process.env.OPENAI_API_KEY;
    if (!apiKey) {
      throw new Error("Missing OPENAI_API_KEY");
    }

    const model = node.data?.model ?? "gpt-4o-mini";
    const temperature = Number(node.data?.temperature ?? 0.2);

    // Very simple template interpolation: {{path.to.value}}
    const resolve = (tpl: string) =>
      String(tpl).replace(/\{\{\s*([^}]+)\s*\}\}/g, (_m, path) => {
        const parts = String(path).trim().split(".");
        let cur: any = { input };
        for (const p of parts) cur = cur?.[p];
        return cur == null ? "" : String(cur);
      });

    const prompt = resolve(node.data?.prompt ?? "You are a helpful assistant.");

    // Lightweight fetch (no SDK required)
    const res = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model,
        temperature,
        messages: [
          { role: "system", content: "You are Flowwhip AI node." },
          { role: "user", content: prompt },
        ],
      }),
    });

    if (!res.ok) {
      const msg = await res.text().catch(() => "");
      throw new Error(`OpenAI request failed (${res.status}): ${msg}`);
    }

    const json = await res.json();
    const text =
      json?.choices?.[0]?.message?.content ??
      json?.choices?.[0]?.text ??
      "";

    return {
      ok: true,
      provider: "openai",
      model,
      output: text,
      raw: {
        id: json?.id,
        usage: json?.usage,
      },
    };
  },
};
