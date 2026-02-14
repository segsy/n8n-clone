// src/integrations/ai/openai.ts
import { http } from "@/src/integrations/http";

export type OpenAIChatArgs = {
  apiKey: string;
  model: string;
  messages: Array<{ role: "system" | "user" | "assistant"; content: string }>;
  temperature?: number;
};

export async function openaiChat(args: OpenAIChatArgs) {
  const res = await http<{
    id: string;
    choices: Array<{ message: { content: string } }>;
    usage?: any;
  }>({
    url: "https://api.openai.com/v1/chat/completions",
    method: "POST",
    headers: { Authorization: `Bearer ${args.apiKey}` },
    body: {
      model: args.model,
      temperature: args.temperature ?? 0.2,
      messages: args.messages,
    },
    timeoutMs: 30_000,
  });

  const text = res.data?.choices?.[0]?.message?.content ?? "";
  return { text, raw: res.data };
}
