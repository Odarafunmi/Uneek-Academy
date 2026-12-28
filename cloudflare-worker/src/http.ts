import { getConfig, type Config } from "./config";
import type { Env } from "./types";

export class HttpError extends Error {
  constructor(public status: number, public detail: string, public headers?: Record<string, string>) {
    super(detail);
    this.name = "HttpError";
  }
}

export function corsHeaders(env: Env, request?: Request): Record<string, string> {
  const configured = getConfig(env).corsOrigin;
  const origin = request?.headers.get("origin") ?? "";
  const allowed = configured === "*" ? "*" : configured.split(",").map((x) => x.trim()).filter(Boolean);
  const allowOrigin = configured === "*"
    ? "*"
    : Array.isArray(allowed) && allowed.includes(origin) ? origin : allowed[0] ?? "null";
  return {
    "Access-Control-Allow-Origin": allowOrigin,
    "Access-Control-Allow-Methods": "GET,POST,PATCH,DELETE,OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type,Authorization,X-User-Id",
    "Access-Control-Max-Age": "86400",
    Vary: "Origin",
    "X-Content-Type-Options": "nosniff",
    "Referrer-Policy": "no-referrer",
  };
}

export function jsonResponse(
  value: unknown,
  env: Env,
  request: Request,
  status = 200,
  headers: Record<string, string> = {},
): Response {
  return new Response(JSON.stringify(value), {
    status,
    headers: { "Content-Type": "application/json; charset=utf-8", ...corsHeaders(env, request), ...headers },
  });
}

export function textResponse(
  value: string,
  env: Env,
  request: Request,
  status = 200,
  contentType = "text/plain; charset=utf-8",
): Response {
  return new Response(value, {
    status,
    headers: { "Content-Type": contentType, ...corsHeaders(env, request) },
  });
}

export function errorResponse(error: unknown, env: Env, request: Request): Response {
  if (error instanceof HttpError) {
    return jsonResponse({ detail: error.detail }, env, request, error.status, error.headers);
  }
  // Do not return provider response bodies, environment values, or stack traces.
  console.error("Worker request failed", error instanceof Error ? error.name : "UnknownError");
  return jsonResponse({ detail: "internal server error" }, env, request, 500);
}

export async function readJson(request: Request, env: Env, maxBytes = 64_000): Promise<unknown> {
  const length = Number(request.headers.get("content-length") ?? "");
  if (Number.isFinite(length) && length > maxBytes) {
    throw new HttpError(413, "request body is too large");
  }
  let raw: ArrayBuffer;
  try {
    raw = await request.arrayBuffer();
  } catch {
    throw new HttpError(400, "could not read request body");
  }
  if (raw.byteLength > maxBytes) throw new HttpError(413, "request body is too large");
  if (!raw.byteLength) throw new HttpError(422, "JSON body is required");
  try {
    return JSON.parse(new TextDecoder().decode(raw));
  } catch {
    throw new HttpError(422, "invalid JSON payload");
  }
}

export function requireAdmin(request: Request, env: Env, config: Config = getConfig(env)): void {
  if (!config.adminToken) throw new HttpError(503, "ADMIN_TOKEN is not configured");
  if (request.headers.get("authorization") !== `Bearer ${config.adminToken}`) {
    throw new HttpError(401, "admin token required", { "WWW-Authenticate": "Bearer" });
  }
}

export function methodNotAllowed(env: Env, request: Request, allow: string): Response {
  return jsonResponse({ detail: "method not allowed" }, env, request, 405, { Allow: allow });
}

export function asRecord(value: unknown): Record<string, unknown> | null {
  return value !== null && typeof value === "object" && !Array.isArray(value)
    ? value as Record<string, unknown>
    : null;
}

export function requiredString(
  record: Record<string, unknown>,
  key: string,
  max: number,
  fallback?: string,
): string {
  const value = record[key] === undefined && fallback !== undefined ? fallback : record[key];
  if (typeof value !== "string" || !value.trim() || value.length > max) {
    throw new HttpError(422, `invalid ${key}`);
  }
  return value;
}

export function optionalString(record: Record<string, unknown>, key: string, max: number): string | undefined {
  const value = record[key];
  if (value === undefined || value === null) return undefined;
  if (typeof value !== "string" || value.length > max) throw new HttpError(422, `invalid ${key}`);
  return value;
}
