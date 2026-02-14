// src/integrations/http.ts
// Shared HTTP helper with timeouts + JSON parsing (safe defaults)

/**export type HttpMethod = "GET" | "POST" | "PUT" | "PATCH" | "DELETE";

export type HttpRequest = {
  url: string;
  method?: HttpMethod;
  headers?: Record<string, string>;
  query?: Record<string, string | number | boolean | undefined | null>;
  body?: any;
  timeoutMs?: number;
};

export class HttpError extends Error {
  status: number;
  url: string;
  bodyText?: string;

  constructor(args: { status: number; url: string; message: string; bodyText?: string }) {
    super(args.message);
    this.status = args.status;
    this.url = args.url;
    this.bodyText = args.bodyText;
  }
}

function buildUrl(url: string, query?: HttpRequest["query"]) {
  if (!query) return url;
  const u = new URL(url);
  for (const [k, v] of Object.entries(query)) {
    if (v === undefined || v === null) continue;
    u.searchParams.set(k, String(v));
  }
  return u.toString();
}

export async function http<T = any>(req: HttpRequest): Promise<{
  ok: boolean;
  status: number;
  data: T | null;
  headers: Record<string, string>;
}> {
  const method = (req.method ?? "GET").toUpperCase() as HttpMethod;
  const url = buildUrl(req.url, req.query);

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), req.timeoutMs ?? 20_000);

  try {
    const res = await fetch(url, {
      method,
      headers: {
        "Content-Type": "application/json",
        ...(req.headers ?? {}),
      },
      body: method === "GET" || method === "DELETE" ? undefined : JSON.stringify(req.body ?? {}),
      signal: controller.signal,
    });

    const headers: Record<string, string> = {};
    res.headers.forEach((v, k) => (headers[k] = v));

    const contentType = res.headers.get("content-type") || "";
    const isJson = contentType.includes("application/json");

    const data = isJson ? await res.json().catch(() => null) : ((await res.text().catch(() => "")) as any);

    if (!res.ok) {
      const bodyText = typeof data === "string" ? data : JSON.stringify(data);
      throw new HttpError({
        status: res.status,
        url,
        message: `HTTP ${res.status} for ${url}`,
        bodyText,
      });
    }

    return { ok: true, status: res.status, data: data as T, headers };
  } finally {
    clearTimeout(timeout);
  }
}*/

// src/integrations/http.ts
// Shared HTTP helper with timeout + safe JSON parsing (Next.js server-safe)

export type HttpMethod = "GET" | "POST" | "PUT" | "PATCH" | "DELETE";

export type HttpRequest = {
  url: string;
  method?: HttpMethod;
  headers?: Record<string, string>;
  query?: Record<string, string | number | boolean | null | undefined>;
  body?: any;
  timeoutMs?: number;
};

export class HttpError extends Error {
  status: number;
  url: string;
  responseText?: string;

  constructor(args: { status: number; url: string; responseText?: string }) {
    super(`HTTP ${args.status} — ${args.url}`);
    this.status = args.status;
    this.url = args.url;
    this.responseText = args.responseText;
  }
}

function withQuery(url: string, query?: HttpRequest["query"]) {
  if (!query) return url;
  const u = new URL(url);
  for (const [k, v] of Object.entries(query)) {
    if (v === undefined || v === null) continue;
    u.searchParams.set(k, String(v));
  }
  return u.toString();
}

export async function http<T = any>(req: HttpRequest): Promise<{
  ok: boolean;
  status: number;
  data: T | null;
  headers: Record<string, string>;
}> {
  const method = (req.method ?? "GET").toUpperCase() as HttpMethod;
  const url = withQuery(req.url, req.query);

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), req.timeoutMs ?? 20_000);

  try {
    const res = await fetch(url, {
      method,
      headers: {
        ...(req.body ? { "Content-Type": "application/json" } : {}),
        ...(req.headers ?? {}),
      },
      body:
        req.body && method !== "GET" && method !== "DELETE"
          ? JSON.stringify(req.body)
          : undefined,
      signal: controller.signal,
    });

    const headers: Record<string, string> = {};
    res.headers.forEach((v, k) => (headers[k] = v));

    const ct = res.headers.get("content-type") || "";
    const isJson = ct.includes("application/json");

    const data = isJson
      ? await res.json().catch(() => null)
      : ((await res.text().catch(() => "")) as any);

    if (!res.ok) {
      const responseText = typeof data === "string" ? data : JSON.stringify(data);
      throw new HttpError({ status: res.status, url, responseText });
    }

    return { ok: true, status: res.status, data: data as T, headers };
  } finally {
    clearTimeout(timeout);
  }
}

