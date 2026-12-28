import type { Config } from "./config";
import type { RequestContext } from "./context";
import { courseUnits } from "./data";
import { chunkText, ingestLesson } from "./rag";
import { courseStatus } from "./storage";
import type { Env, FetchLike } from "./types";

/**
 * Optional background import; the explicit scripts/seed.mjs path is preferred.
 * Existing complete lessons are skipped so a partially completed import can resume.
 */
export async function autoSeedCourses(env: Env, config: Config, fetchImpl: FetchLike = fetch): Promise<{ units: number; chunks: number }> {
  const existing = await courseStatus(env);
  const counts = new Map(existing.map((row) => [`${row.course_id}|${row.lesson_title}`, row.chunks]));
  const pending = courseUnits.filter((unit) => counts.get(`${unit.course_id}|${unit.lesson_title}`) !== chunkText(unit.text, config.chunkSize, config.chunkOverlap).length);
  let units = 0;
  let chunks = 0;
  const batchSize = config.seedBatchSize;
  for (let start = 0; start < pending.length; start += batchSize) {
    const batch = pending.slice(start, start + batchSize);
    const results = await Promise.allSettled(batch.map((unit) => ingestLesson(
      env, unit.course_id, unit.lesson_title, unit.text, unit.source_url ?? null, config, fetchImpl,
    )));
    for (const result of results) {
      if (result.status === "fulfilled") {
        units += 1;
        chunks += result.value;
      } else {
        throw new Error("automatic course seed failed; rerun scripts/seed.mjs to retry idempotently");
      }
    }
  }
  return { units, chunks };
}

const autoSeedPromises = new WeakMap<Env, Promise<unknown>>();

/** Schedule only from an identified chat or admin-authorized ingest request. */
export function scheduleAutoSeed(context: RequestContext): void {
  const { env, config } = context;
  if (!config.autoIngest || !env.DB || (!config.localVectors && !env.VECTORIZE)) return;
  if (autoSeedPromises.has(env)) return;
  const promise = autoSeedCourses(env, config, context.fetch).catch(() => {
    // The explicit import script reports the actual failed lesson and can retry.
    autoSeedPromises.delete(env);
  });
  autoSeedPromises.set(env, promise);
  context.execution.waitUntil(promise);
}
