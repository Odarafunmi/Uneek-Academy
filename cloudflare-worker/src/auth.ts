import { getConfig } from "./config";
import { HttpError } from "./http";
import type { Env, FetchLike } from "./types";

function bearerToken(request: Request): string {
  const value = request.headers.get("authorization") ?? "";
  return value.startsWith("Bearer ") ? value.slice(7).trim() : "";
}

async function supabaseUserId(token: string, env: Env, fetchImpl: FetchLike): Promise<string> {
  const config = getConfig(env);
  if (!config.supabaseUrl || !config.supabaseAnonKey) {
    throw new HttpError(503, "Supabase auth is not configured on the Worker");
  }
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 10_000);
  try {
    const response = await fetchImpl(`${config.supabaseUrl}/auth/v1/user`, {
      headers: { apikey: config.supabaseAnonKey, Authorization: `Bearer ${token}` },
      signal: controller.signal,
    });
    if (!response.ok) throw new HttpError(401, "invalid or expired Supabase session");
    const data = await response.json() as { id?: unknown };
    if (typeof data.id !== "string" || !data.id) throw new HttpError(401, "invalid Supabase user response");
    return `sb:${data.id}`;
  } catch (error) {
    if (error instanceof HttpError) throw error;
    throw new HttpError(401, "could not verify Supabase session");
  } finally {
    clearTimeout(timer);
  }
}

/**
 * Resolve the chat identity. When Supabase is configured, a presented bearer
 * token is verified and becomes the identity; X-User-Id is a backwards-
 * compatible local/device mode when verification is not configured.
 * CHAT_REQUIRE_AUTH=1 disables that compatibility mode. Admin routes use
 * requireAdmin separately.
 */
export async function resolveUser(
  request: Request,
  env: Env,
  bodyUserId: unknown,
  fetchImpl: FetchLike,
): Promise<string> {
  const config = getConfig(env);
  const token = bearerToken(request);
  if (token && config.supabaseUrl && config.supabaseAnonKey) {
    return (await supabaseUserId(token, env, fetchImpl)).slice(0, 128);
  }
  if (config.requireAuth) {
    if (token && (!config.supabaseUrl || !config.supabaseAnonKey)) {
      throw new HttpError(503, "Supabase auth is not configured on the Worker");
    }
    throw new HttpError(401, "a valid Supabase bearer token is required", { "WWW-Authenticate": "Bearer" });
  }
  const header = request.headers.get("x-user-id") ?? "";
  const body = typeof bodyUserId === "string" ? bodyUserId : "";
  const identity = (header || body || "anonymous").trim() || "anonymous";
  return identity.slice(0, 128);
}

export function rateLimitIdentity(request: Request, userId?: string): string {
  if (userId) return `user:${userId}`;
  return `ip:${request.headers.get("cf-connecting-ip") ?? request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown"}`;
}
