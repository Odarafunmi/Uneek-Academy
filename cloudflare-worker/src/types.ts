export type Role = "user" | "assistant";
export type Badge = "course" | "web";

export interface HistoryMessage {
  role: Role;
  content: string;
}

export interface GeneralChatRequest {
  message: string;
  history?: HistoryMessage[];
  user_id?: string;
}

export interface CourseChatRequest extends GeneralChatRequest {
  course_id: string;
  tutor_id?: string;
}

export interface Source {
  title: string;
  url: string;
}

export interface ChatResponse {
  message_id: string;
  answer: string;
  sources: Source[];
  used_lessons: string[];
  badges: Badge[];
  persona_label?: string | null;
  /** Always present: true if any part of the reply used the demo engine. */
  offline_demo: boolean;
  /** Optional operational warnings; never a substitute for offline_demo. */
  warnings?: string[];
}

export interface Persona {
  id: string;
  name: string;
  title?: string;
  tone?: string;
  system_prompt: string;
  voice?: Record<string, unknown>;
  language?: string;
  greeting?: string;
  emoji?: string;
  accent?: string;
  updated_at?: number;
}

export interface PersonaPatch {
  name?: string;
  title?: string;
  tone?: string;
  system_prompt?: string;
  language?: string;
  greeting?: string;
}

export interface RagDocument {
  id: string;
  course_id: string;
  lesson_title: string;
  chunk_index: number;
  text: string;
  source_url: string;
  embedding_model?: string;
  created_at?: number;
}

export interface RetrievedChunk {
  text: string;
  lesson_title: string;
  source_url: string;
  similarity: number;
}

export interface CourseUnit {
  course_id: string;
  lesson_title: string;
  text: string;
  source_url?: string;
}

export interface SearchResult {
  title: string;
  url: string;
  snippet: string;
}

export interface WeatherReport {
  place: string;
  temperature_c: number;
  windspeed_kmh: number;
  weather: string;
  humidity?: number;
  forecast_next?: string;
}

export interface ReviewItem {
  message_id: string;
  rating: string;
  comment?: string | null;
  created_at: number;
  question?: string | null;
  answer?: string | null;
  retrieved: unknown[];
  mode?: string | null;
  course_id?: string | null;
  tutor_id?: string | null;
}

export interface MessageLogInput {
  messageId: string;
  userId: string;
  mode: "general" | "course";
  courseId?: string | null;
  tutorId?: string | null;
  question: string;
  answer: string;
  retrieved: unknown[];
}

export interface HistoryInput {
  userId: string;
  mode: "general" | "course";
  courseId?: string | null;
  tutorId?: string | null;
  role: Role;
  content: string;
  messageId?: string | null;
}

export interface VectorRecord {
  id: string;
  values: number[];
  namespace?: string;
  metadata?: Record<string, unknown>;
}

export interface VectorMatch {
  id: string;
  score: number;
  metadata?: Record<string, unknown>;
}

export interface D1Result<T = Record<string, unknown>> {
  results?: T[];
  meta?: { changes?: number };
}

export interface D1PreparedStatement {
  bind(...values: unknown[]): D1PreparedStatement;
  first<T = Record<string, unknown>>(): Promise<T | null>;
  all<T = Record<string, unknown>>(): Promise<D1Result<T>>;
  run(): Promise<D1Result>;
}

export interface D1Database {
  prepare(query: string): D1PreparedStatement;
  batch(statements: D1PreparedStatement[]): Promise<unknown[]>;
}

export interface VectorizeIndex {
  upsert(vectors: VectorRecord[]): Promise<unknown>;
  query(
    vector: number[],
    options?: {
      topK?: number;
      namespace?: string;
      filter?: Record<string, unknown>;
      returnMetadata?: "none" | "indexed" | "all";
      returnValues?: boolean;
    },
  ): Promise<{ matches: VectorMatch[] } | VectorMatch[]>;
  deleteByIds?(ids: string[]): Promise<unknown>;
}

export interface AiBinding {
  run(
    model: string,
    input: { text: string | string[]; pooling?: "mean" | "cls" },
  ): Promise<{ data: number[][] }>;
}

export interface Env {
  DB?: D1Database;
  VECTORIZE?: VectorizeIndex;
  AI?: AiBinding;
  LLM_BASE_URL?: string;
  LLM_API_KEY?: string;
  LLM_MODEL?: string;
  LLM_FALLBACK_BASE_URL?: string;
  LLM_FALLBACK_API_KEY?: string;
  LLM_FALLBACK_MODEL?: string;
  LLM_TIMEOUT_S?: string;
  LLM_RETRIES?: string;
  LLM_TEMPERATURE?: string;
  LLM_MOCK?: string;
  LLM_CONFIGURED?: string;
  ADMIN_TOKEN?: string;
  RATE_LIMIT_PER_MIN?: string;
  SEARCH_PROVIDER?: string;
  SEARXNG_URL?: string;
  SEARCH_RESULTS?: string;
  SEARCH_FETCH_PAGES?: string;
  CACHE_TTL_S?: string;
  WEATHER_TTL_S?: string;
  CHUNK_SIZE?: string;
  CHUNK_OVERLAP?: string;
  RETRIEVE_K?: string;
  MIN_SIMILARITY?: string;
  EMBEDDING_PROVIDER?: string;
  EMBEDDING_MODEL?: string;
  EMBEDDING_DIMENSIONS?: string;
  EMBEDDING_BATCH_SIZE?: string;
  LOCAL_VECTORS?: string;
  AUTO_INGEST?: string;
  SEED_BATCH_SIZE?: string;
  CORS_ORIGIN?: string;
  SUPABASE_URL?: string;
  SUPABASE_ANON_KEY?: string;
  CHAT_REQUIRE_AUTH?: string;
  MAX_BODY_BYTES?: string;
  [key: string]: unknown;
}

export interface ExecutionContextLike {
  waitUntil(promise: Promise<unknown>): void;
}

export type FetchLike = (input: RequestInfo | URL, init?: RequestInit) => Promise<Response>;

export interface AppDependencies {
  fetch?: FetchLike;
  now?: () => number;
  newId?: () => string;
}
