import { HttpError } from "./http";
import type { D1Database, VectorMatch, VectorRecord, VectorizeIndex } from "./types";

/**
 * Explicit local-development adapter. It is selected only by LOCAL_VECTORS=1;
 * deployed production configurations use the real Vectorize binding.
 */
export class LocalVectorize implements VectorizeIndex {
  constructor(private readonly db: D1Database) {}

  async upsert(vectors: VectorRecord[]): Promise<{ count: number }> {
    const now = Date.now() / 1000;
    const statements = vectors.map((vector) => this.db.prepare(
      `INSERT OR REPLACE INTO local_vectors(id,course_id,lesson_title,chunk_index,values_json,created_at)
       VALUES(?,?,?,?,?,?)`,
    ).bind(
      vector.id,
      String(vector.metadata?.course_id ?? ""),
      String(vector.metadata?.lesson_title ?? ""),
      Number(vector.metadata?.chunk_index ?? 0),
      JSON.stringify(vector.values),
      now,
    ));
    if (statements.length) await this.db.batch(statements);
    return { count: vectors.length };
  }

  async query(vector: number[], options: { topK?: number; filter?: Record<string, unknown> } = {}): Promise<{ matches: VectorMatch[] }> {
    const filter = options.filter?.course_id as { $eq?: string } | string | undefined;
    const courseId = typeof filter === "string" ? filter : filter?.$eq;
    const result = courseId
      ? await this.db.prepare("SELECT * FROM local_vectors WHERE course_id=?").bind(courseId).all<Record<string, unknown>>()
      : await this.db.prepare("SELECT * FROM local_vectors").all<Record<string, unknown>>();
    const rightNorm = Math.sqrt(vector.reduce((sum, value) => sum + value * value, 0));
    const matches = (result.results ?? []).flatMap((row): VectorMatch[] => {
      try {
        const values = JSON.parse(String(row.values_json)) as number[];
        if (values.length !== vector.length) return [];
        const dot = values.reduce((sum, value, index) => sum + value * vector[index], 0);
        const leftNorm = Math.sqrt(values.reduce((sum, value) => sum + value * value, 0));
        return [{
          id: String(row.id),
          score: dot / (leftNorm * rightNorm || 1),
          metadata: { course_id: row.course_id, lesson_title: row.lesson_title, chunk_index: row.chunk_index },
        }];
      } catch {
        return [];
      }
    });
    return { matches: matches.sort((a, b) => b.score - a.score).slice(0, options.topK ?? 5) };
  }

  async deleteByIds(ids: string[]): Promise<{ count: number }> {
    let count = 0;
    for (let start = 0; start < ids.length; start += 100) {
      const batch = ids.slice(start, start + 100);
      const placeholders = batch.map(() => "?").join(",");
      const result = await this.db.prepare(`DELETE FROM local_vectors WHERE id IN (${placeholders})`).bind(...batch).run();
      count += Number(result.meta?.changes ?? 0);
    }
    return { count };
  }
}

export function localVectorIndex(db: D1Database | undefined): VectorizeIndex {
  if (!db) throw new HttpError(503, "D1 binding DB is required for LOCAL_VECTORS=1");
  return new LocalVectorize(db);
}
