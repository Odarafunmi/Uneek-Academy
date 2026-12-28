import { HttpError } from "./http";
import type { D1Database, Env } from "./types";

const memoryHits = new Map<string, { window: number; count: number }>();

/** Fixed-window limiting backed by D1 in production; memory is only a local fallback. */
export async function allowRateLimit(
  env: Env,
  identity: string,
  limit: number,
  now = Date.now(),
): Promise<{ allowed: boolean; retryAfter: number }> {
  const window = Math.floor(now / 60_000);
  const key = identity.slice(0, 180);
  if (!env.DB) {
    const previous = memoryHits.get(key);
    const current = previous?.window === window ? previous : { window, count: 0 };
    current.count += 1;
    memoryHits.set(key, current);
    return { allowed: current.count <= limit, retryAfter: Math.max(1, 60 - Math.floor((now % 60_000) / 1000)) };
  }
  const db = env.DB as D1Database;
  // RETURNING makes the check-and-increment one SQLite statement, rather than
  // a read followed by a race-prone write.
  const row = await db.prepare(
    `INSERT INTO rate_limits(identity,window_start,count) VALUES(?,?,1)
     ON CONFLICT(identity,window_start) DO UPDATE SET count=rate_limits.count+1
     RETURNING count`,
  ).bind(key, window).first<{ count: number }>();
  const count = Number(row?.count ?? limit + 1);
  // Occasionally remove old windows without adding a write to every request.
  if (Math.random() < 0.01) {
    await db.prepare("DELETE FROM rate_limits WHERE window_start < ?").bind(window - 2).run();
  }
  return { allowed: count <= limit, retryAfter: Math.max(1, 60 - Math.floor((now % 60_000) / 1000)) };
}

export async function enforceRateLimit(env: Env, identity: string, limit: number, now = Date.now()): Promise<void> {
  const result = await allowRateLimit(env, identity, limit, now);
  if (!result.allowed) {
    throw new HttpError(429, "rate limit exceeded — try again in a minute", { "Retry-After": String(result.retryAfter) });
  }
}
