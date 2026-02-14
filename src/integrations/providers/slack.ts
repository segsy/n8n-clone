// src/integrations/providers/slack.ts
import { http } from "@/src/integrations/http";

export async function slackPostMessage(args: {
  token: string;
  channel: string;
  text: string;
}) {
  const res = await http<any>({
    url: "https://slack.com/api/chat.postMessage",
    method: "POST",
    headers: { Authorization: `Bearer ${args.token}` },
    body: { channel: args.channel, text: args.text },
    timeoutMs: 20_000,
  });

  if (!res.data?.ok) {
    throw new Error(`Slack error: ${res.data?.error ?? "unknown"}`);
  }

  return res.data;
}
