// src/integrations/ai/claude.ts
import { http } from "@/src/integrations/http";

export type ClaudeArgs = {
  apiKey: string;
  model: string;
  prompt: string;
  maxTokens?: number;
};

export async function claudeComplete(args: ClaudeArgs) {
  const res = await http<any>({
    url: "https://api.anthropic.com/v1/messages",
    method: "POST",
    headers: {
      "x-api-key": args.apiKey,
      "anthropic-version": "2023-06-01",
    },
    body: {
      model: args.model,
      max_tokens: args.maxTokens ?? 512,
      messages: [{ role: "user", content: args.prompt }],
    },
    timeoutMs: 30_000,
  });

  const text =
    res.data?.content?.map((c: any) => (c?.type === "text" ? c.text : "")).join("\n") ?? "";

  return { text, raw: res.data };
}
