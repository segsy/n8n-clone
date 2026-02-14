// app/api/auth/[...all]/route.ts
import { auth } from "@/src/auth/auth";

export const runtime = "nodejs";

export const GET = auth.handler;
export const POST = auth.handler;

export const PUT = auth.handler;    
export const PATCH = auth.handler;
export const DELETE = auth.handler;
