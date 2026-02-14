// src/integrations/ai/gemini.ts
import { http } from "@/src/integrations/http";

export type GeminiArgs = {
  apiKey: string;
  model: string;
  prompt: string;
};

export async function geminiGenerate(args: GeminiArgs) {
  const url = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(
    args.model
  )}:generateContent`;

  const res = await http<any>({
    url,
    method: "POST",
    query: { key: args.apiKey },
    body: { contents: [{ role: "user", parts: [{ text: args.prompt }] }] },
    timeoutMs: 30_000,
  });

  const text =
    res.data?.candidates?.[0]?.content?.parts?.map((p: any) => p?.text ?? "").join("") ?? "";

  return { text, raw: res.data };
}
