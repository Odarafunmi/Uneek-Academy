import type { Env } from "./types";

export interface ProviderConfig {
  name: "primary" | "fallback";
  baseUrl: string;
  apiKey: string;
  model: string;
}

export interface Config {
  providers: ProviderConfig[];
  llmConfigured: boolean;
  llmMock: boolean;
  llmTimeoutMs: number;
  llmRetries: number;
  llmTemperature: number;
  adminToken: string;
  rateLimitPerMin: number;
  searchProvider: "ddg" | "searxng";
  searxngUrl: string;
  searchResults: number;
  fetchPages: number;
  cacheTtlMs: number;
  weatherTtlMs: number;
  chunkSize: number;
  chunkOverlap: number;
  retrieveK: number;
  minSimilarity: number;
  embeddingProvider: "workers-ai" | "openai" | "hash";
  embeddingModel: string;
  embeddingDimensions: number;
  embeddingBatchSize: number;
  localVectors: boolean;
  autoIngest: boolean;
  seedBatchSize: number;
  corsOrigin: string;
  supabaseUrl: string;
  supabaseAnonKey: string;
  requireAuth: boolean;
  maxBodyBytes: number;
}

function stringValue(env: Env, key: string, fallback = ""): string {
  const value = env[key];
  return typeof value === "string" ? value : fallback;
}

function numberValue(env: Env, key: string, fallback: number, min = 0): number {
  const raw = Number(stringValue(env, key, ""));
  return stringValue(env, key, "") !== "" && Number.isFinite(raw) && raw >= min ? raw : fallback;
}

function boolValue(env: Env, key: string, fallback: boolean): boolean {
  const raw = stringValue(env, key, "").toLowerCase();
  if (["1", "true", "yes", "on"].includes(raw)) return true;
  if (["0", "false", "no", "off"].includes(raw)) return false;
  return fallback;
}

function provider(env: Env, prefix: "LLM" | "LLM_FALLBACK", name: "primary" | "fallback"): ProviderConfig | null {
  const baseUrl = stringValue(env, `${prefix}_BASE_URL`).trim();
  const model = stringValue(env, `${prefix}_MODEL`).trim();
  if (!baseUrl || !model) return null;
  return { name, baseUrl, model, apiKey: stringValue(env, `${prefix}_API_KEY`) };
}

export function getConfig(env: Env): Config {
  const primary = provider(env, "LLM", "primary");
  const fallback = provider(env, "LLM_FALLBACK", "fallback");
  const providers = [primary, fallback].filter((p): p is ProviderConfig => p !== null);
  const configured = boolValue(env, "LLM_CONFIGURED", providers.length > 0) && providers.length > 0;
  const requestedEmbedding = stringValue(env, "EMBEDDING_PROVIDER").toLowerCase();
  // Hashing is an explicit local/test choice, never an automatic production
  // fallback. Missing AI/Vectorize bindings are reported by the adapter/health.
  const embeddingProvider = (["workers-ai", "openai", "hash"].includes(requestedEmbedding)
    ? requestedEmbedding
    : "workers-ai") as Config["embeddingProvider"];
  const minSimilarity = stringValue(env, "MIN_SIMILARITY") === ""
    ? embeddingProvider === "hash" ? 0.10 : 0.25
    : numberValue(env, "MIN_SIMILARITY", 0.25);

  return {
    providers,
    llmConfigured: configured,
    llmMock: boolValue(env, "LLM_MOCK", !configured),
    llmTimeoutMs: numberValue(env, "LLM_TIMEOUT_S", 60, 1) * 1000,
    llmRetries: Math.floor(numberValue(env, "LLM_RETRIES", 2)),
    llmTemperature: numberValue(env, "LLM_TEMPERATURE", 0.25),
    adminToken: stringValue(env, "ADMIN_TOKEN"),
    rateLimitPerMin: Math.floor(numberValue(env, "RATE_LIMIT_PER_MIN", 20, 1)),
    searchProvider: stringValue(env, "SEARCH_PROVIDER", "ddg").toLowerCase() === "searxng" ? "searxng" : "ddg",
    searxngUrl: stringValue(env, "SEARXNG_URL"),
    searchResults: Math.floor(numberValue(env, "SEARCH_RESULTS", 5, 1)),
    fetchPages: Math.floor(numberValue(env, "SEARCH_FETCH_PAGES", 2)),
    cacheTtlMs: numberValue(env, "CACHE_TTL_S", 300) * 1000,
    weatherTtlMs: numberValue(env, "WEATHER_TTL_S", 300) * 1000,
    chunkSize: Math.floor(numberValue(env, "CHUNK_SIZE", 800, 1)),
    chunkOverlap: Math.floor(numberValue(env, "CHUNK_OVERLAP", 150)),
    retrieveK: Math.floor(numberValue(env, "RETRIEVE_K", 6, 1)),
    minSimilarity,
    embeddingProvider,
    embeddingModel: stringValue(env, "EMBEDDING_MODEL", "@cf/baai/bge-small-en-v1.5"),
    embeddingDimensions: Math.floor(numberValue(env, "EMBEDDING_DIMENSIONS", 384, 1)),
    embeddingBatchSize: Math.max(1, Math.min(100, Math.floor(numberValue(env, "EMBEDDING_BATCH_SIZE", 16, 1)))),
    localVectors: boolValue(env, "LOCAL_VECTORS", false),
    autoIngest: boolValue(env, "AUTO_INGEST", false),
    seedBatchSize: Math.max(1, Math.floor(numberValue(env, "SEED_BATCH_SIZE", 2, 1))),
    corsOrigin: stringValue(env, "CORS_ORIGIN", "*"),
    supabaseUrl: stringValue(env, "SUPABASE_URL").replace(/\/$/, ""),
    supabaseAnonKey: stringValue(env, "SUPABASE_ANON_KEY"),
    requireAuth: boolValue(env, "CHAT_REQUIRE_AUTH", false),
    maxBodyBytes: Math.floor(numberValue(env, "MAX_BODY_BYTES", 15_000_000, 1024)),
  };
}
