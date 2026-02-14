// src/integrations/providers/hubspot.ts
// HubSpot (token-based). Store tokens encrypted in DB.

import { http } from "@/src/integrations/http";

export async function hubspotCreateContact(args: {
  token: string;
  email: string;
  firstname?: string;
  lastname?: string;
  properties?: Record<string, any>;
}) {
  const res = await http<any>({
    url: "https://api.hubapi.com/crm/v3/objects/contacts",
    method: "POST",
    headers: { Authorization: `Bearer ${args.token}` },
    body: {
      properties: {
        email: args.email,
        firstname: args.firstname,
        lastname: args.lastname,
        ...(args.properties ?? {}),
      },
    },
  });

  return res.data;
}
