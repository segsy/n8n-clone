// app/api/integrations/route.ts
import { requireApiUser } from "@/src/auth/middleware";

export const runtime = "nodejs";

// This can be backed by DB later (installed integrations per workspace)
const catalog = [
  { key: "slack", name: "Slack", category: "providers" },
  { key: "hubspot", name: "HubSpot", category: "providers" },
  { key: "jira", name: "Jira", category: "providers" },
  { key: "openai", name: "OpenAI", category: "ai" },
  { key: "claude", name: "Claude", category: "ai" },
  { key: "gemini", name: "Gemini", category: "ai" },
  { key: "http", name: "HTTP Request", category: "core" },
];

export async function GET(req: Request) {
  const auth = await requireApiUser(req);
  if (auth.response) return auth.response;

  return Response.json({ ok: true, integrations: catalog });
}
