import { readFileSync, readdirSync } from "node:fs";
import { DatabaseSync } from "node:sqlite";
import { webcrypto } from "node:crypto";
import { handleRequest } from "../src/index";
import { hashEmbed } from "../src/embeddings";
import type {
  AppDependencies,
  D1Database,
  D1PreparedStatement,
  D1Result,
  Env,
  ExecutionContextLike,
  VectorMatch,
  VectorRecord,
} from "../src/types";

if (!globalThis.crypto) Object.defineProperty(globalThis, "crypto", { value: webcrypto });

const migrations = readdirSync(new URL("../migrations", import.meta.url)).filter((name) => name.endsWith(".sql")).sort()
  .map((name) => readFileSync(new URL(`../migrations/${name}`, import.meta.url), "utf8"));

class SqliteStatement implements D1PreparedStatement {
  private values: unknown[] = [];
  constructor(private readonly database: DatabaseSync, private readonly sql: string) {}
  bind(...values: unknown[]): D1PreparedStatement {
    this.values = values.map((value) => value === undefined ? null : value);
    return this;
  }
  private params(): never[] {
    return this.values as never[];
  }
  async first<T = Record<string, unknown>>(): Promise<T | null> {
    const row = this.database.prepare(this.sql).get(...this.params());
    return (row ?? null) as T | null;
  }
  async all<T = Record<string, unknown>>(): Promise<D1Result<T>> {
    return { results: this.database.prepare(this.sql).all(...this.params()) as T[] };
  }
  async run(): Promise<D1Result> {
    const result = this.database.prepare(this.sql).run(...this.params());
    return { meta: { changes: Number(result.changes) } };
  }
}

class SqliteD1 implements D1Database {
  readonly database: DatabaseSync;
  constructor() {
    this.database = new DatabaseSync(":memory:");
    for (const migration of migrations) this.database.exec(migration);
  }
  prepare(query: string): D1PreparedStatement {
    return new SqliteStatement(this.database, query);
  }
  async batch(statements: D1PreparedStatement[]): Promise<unknown[]> {
    this.database.exec("BEGIN");
    try {
      const results: unknown[] = [];
      for (const statement of statements) results.push(await statement.run());
      this.database.exec("COMMIT");
      return results;
    } catch (error) {
      this.database.exec("ROLLBACK");
      throw error;
    }
  }
}

export class FakeVectorize {
  readonly records = new Map<string, VectorRecord>();
  async upsert(vectors: VectorRecord[]): Promise<{ count: number }> {
    for (const vector of vectors) this.records.set(vector.id, structuredClone(vector));
    return { count: vectors.length };
  }
  async query(vector: number[], options: { filter?: Record<string, unknown>; topK?: number } = {}): Promise<{ matches: VectorMatch[] }> {
    const filter = options.filter?.course_id as { $eq?: string } | string | undefined;
    const courseId = typeof filter === "string" ? filter : filter?.$eq;
    const matches = [...this.records.values()].filter((record) => {
      if (!courseId) return true;
      return record.metadata?.course_id === courseId;
    }).map((record) => {
      const values = record.values;
      const dot = values.reduce((sum, value, index) => sum + value * (vector[index] ?? 0), 0);
      const left = Math.sqrt(values.reduce((sum, value) => sum + value * value, 0));
      const right = Math.sqrt(vector.reduce((sum, value) => sum + value * value, 0));
      return { id: record.id, score: dot / (left * right || 1), metadata: record.metadata };
    }).sort((a, b) => b.score - a.score).slice(0, options.topK ?? 5);
    return { matches };
  }
  async deleteByIds(ids: string[]): Promise<{ count: number }> {
    let count = 0;
    for (const id of ids) if (this.records.delete(id)) count += 1;
    return { count };
  }
}

export interface Harness {
  env: Env;
  db: SqliteD1;
  vectors: FakeVectorize;
  execution: ExecutionContextLike;
  waits: Promise<unknown>[];
  call(path: string, init?: RequestInit, dependencies?: AppDependencies): Promise<Response>;
}

export function makeHarness(overrides: Partial<Env> = {}): Harness {
  const db = new SqliteD1();
  const vectors = new FakeVectorize();
  const waits: Promise<unknown>[] = [];
  const execution: ExecutionContextLike = { waitUntil(promise) { waits.push(promise); } };
  const env: Env = {
    DB: db,
    VECTORIZE: vectors,
    AI: {
      async run(_model, input) {
        const texts = Array.isArray(input.text) ? input.text : [input.text];
        return { data: texts.map((text) => hashEmbed(text, 384)) };
      },
    },
    LLM_MOCK: "1",
    LLM_CONFIGURED: "0",
    ADMIN_TOKEN: "test-admin",
    RATE_LIMIT_PER_MIN: "1000",
    EMBEDDING_PROVIDER: "hash",
    EMBEDDING_MODEL: "test-hash",
    EMBEDDING_DIMENSIONS: "64",
    MIN_SIMILARITY: "0",
    SEARCH_FETCH_PAGES: "0",
    AUTO_INGEST: "0",
    ...overrides,
  };
  let id = 0;
  const call = (path: string, init: RequestInit = {}, dependencies: AppDependencies = {}) => {
    const request = new Request(`https://worker.test${path}`, init);
    return handleRequest(request, env, execution, { newId: () => `message-${++id}`, ...dependencies });
  };
  return { env, db, vectors, execution, waits, call };
}

export function jsonInit(method: string, body: unknown, headers: Record<string, string> = {}): RequestInit {
  return {
    method,
    headers: { "Content-Type": "application/json", ...headers },
    body: JSON.stringify(body),
  };
}

export const adminHeaders = { Authorization: "Bearer test-admin" };

export async function responseJson<T = Record<string, unknown>>(response: Response): Promise<T> {
  return await response.json() as T;
}
