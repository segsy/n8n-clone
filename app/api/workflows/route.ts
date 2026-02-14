// app/api/runs/route.ts
import { requireApiUser } from "@/src/auth/middleware";
import { listRuns } from "@/src/db/queries";

export const runtime = "nodejs";

export async function GET(req: Request) {
  const auth = await requireApiUser(req);
  if (auth.response) return auth.response;

  const url = new URL(req.url);
  const workflowId = url.searchParams.get("workflowId");
  const limit = Number(url.searchParams.get("limit") ?? 50);

  const runs = await listRuns({ workflowId, limit });
  return Response.json({ ok: true, runs });
}
