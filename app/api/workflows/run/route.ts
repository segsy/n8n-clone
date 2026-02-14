// app/api/workflows/run/route.ts
import { requireApiUser } from "@/src/auth/middleware";
import { getWorkspacesForUser } from "@/src/db/queries";


export const runtime = "nodejs";

export async function POST(req: Request) {
  const auth = await requireApiUser(req);
  if (auth.response) return auth.response;

   
  const userId = auth.user!.id;
  const workspaces = await getWorkspacesForUser(userId);
  const workspace = workspaces[0];
  const body = await req.json();
  const workflowId = String(body?.workflowId ?? "demo");

   // Create run row immediately so UI can stream/poll it
  const run = await createRun({
    workflowId,
    workflowVersionId: body?.workflowVersionId ?? null,
    status: "queued",
    startedAt: new Date(),
  });


  if (!workspace) return new Response("No workspace", { status: 400 });

  // Now you have workspace.id for ownership + limits + billing checks.
  // TODO: createRun({ workspaceId: workspace.id, ... })
  // Emit event to Inngest
  await inngest.send({
    name: "workflow/run",
    data: {
      runId: run.id,
      workflowId,
      nodes: body?.nodes ?? [],
      edges: body?.edges ?? [],
      userId: auth.user!.id,
    },
  });

  return Response.json({
    ok: true,
    workspaceId: workspace.id,
    message: "Workspace context resolved ✅",
  });
}
