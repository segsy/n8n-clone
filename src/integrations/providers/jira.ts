// src/integrations/providers/jira.ts
import { http } from "@/src/integrations/http";

/**
 * Jira Cloud REST v3
 * Uses Basic auth: email + API token
 */
export async function jiraCreateIssue(args: {
  baseUrl: string; // https://your-domain.atlassian.net
  email: string;
  apiToken: string;
  projectKey: string;
  summary: string;
  description?: string;
  issueType?: string; // Task, Bug, Story...
}) {
  const auth = Buffer.from(`${args.email}:${args.apiToken}`).toString("base64");

  const res = await http<any>({
    url: `${args.baseUrl}/rest/api/3/issue`,
    method: "POST",
    headers: { Authorization: `Basic ${auth}` },
    body: {
      fields: {
        project: { key: args.projectKey },
        summary: args.summary,
        issuetype: { name: args.issueType ?? "Task" },
        ...(args.description
          ? {
              description: {
                type: "doc",
                version: 1,
                content: [
                  {
                    type: "paragraph",
                    content: [{ type: "text", text: args.description }],
                  },
                ],
              },
            }
          : {}),
      },
    },
    timeoutMs: 30_000,
  });

  return res.data;
}
