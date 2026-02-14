// src/inngest/client.ts
import { Inngest } from "inngest";

if (!process.env.INNGEST_EVENT_KEY) {
  // For local dev, you can leave it blank (Inngest dev server can still run),
  // but production should set it.
}

export const inngest = new Inngest({
  id: "flowwhip",
  eventKey: process.env.INNGEST_EVENT_KEY,
});
