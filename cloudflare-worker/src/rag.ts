import type { Config } from "./config";
import { embedTexts } from "./embeddings";
import { HttpError } from "./http";
import { localVectorIndex } from "./local-vectorize";
import {
  countChunks,
  deleteCourseChunks,
  getChunksByIds,
  getMeta,
  listCourseChunkIds,
  listLessonChunks,
  replaceLessonChunks,
  setMeta,
} from "./storage";
import type { Env, FetchLike, RagDocument, RetrievedChunk, VectorMatch, VectorRecord } from "./types";

export function chunkText(text: string, size = 800, overlap = 150): string[] {
  const normalized = text.replace(/\s+/g, " ").trim();
  if (!normalized) return [];
  if (overlap >= size) throw new HttpError(500, "CHUNK_OVERLAP must be smaller than CHUNK_SIZE");
  const chunks: string[] = [];
  let start = 0;
  while (start < normalized.length) {
    let end = Math.min(start + size, normalized.length);
    if (end < normalized.length) {
      const window = normalized.slice(start, end);
      const cut = Math.max(window.lastIndexOf(". "), window.lastIndexOf("? "), window.lastIndexOf("! "), window.lastIndexOf(".\n"));
      if (cut > size * 0.5) end = start + cut + 1;
    }
    const chunk = normalized.slice(start, end).trim();
    if (chunk) chunks.push(chunk);
    if (end >= normalized.length) break;
    start = Math.max(end - overlap, start + 1);
  }
  return chunks;
}

export async function documentId(courseId: string, lessonTitle: string, index: number): Promise<string> {
  const bytes = new TextEncoder().encode(`${courseId}|${lessonTitle}|${index}`);
  const digest = await crypto.subtle.digest("SHA-1", bytes);
  return Array.from(new Uint8Array(digest)).map((byte) => byte.toString(16).padStart(2, "0")).join("");
}

function vectorMatches(result: { matches: VectorMatch[] } | VectorMatch[]): VectorMatch[] {
  return Array.isArray(result) ? result : result.matches ?? [];
}

function vectorIndex(env: Env, config: Config) {
  if (config.localVectors) return localVectorIndex(env.DB);
  if (!env.VECTORIZE) throw new HttpError(503, "Vectorize binding VECTORIZE is not configured");
  return env.VECTORIZE;
}

async function checkEmbeddingModel(env: Env, config: Config): Promise<void> {
  const previous = await getMeta(env, "embedding_model");
  if (previous && previous !== config.embeddingModel) {
    throw new HttpError(
      409,
      `embedding model changed from ${previous} to ${config.embeddingModel}; use a new Vectorize index and migrate the corpus`,
    );
  }
  if ((await countChunks(env)) > 0 && !previous) {
    throw new HttpError(409, "existing chunks have no embedding_model marker; refusing to mix vector spaces");
  }
}

/** Ingest is idempotent for the same course/lesson/text and never stores chunk text in Vectorize. */
export async function ingestLesson(
  env: Env,
  courseId: string,
  lessonTitle: string,
  text: string,
  sourceUrl: string | null,
  config: Config,
  fetchImpl: FetchLike = fetch,
  now = Date.now(),
): Promise<number> {
  const index = vectorIndex(env, config);
  const chunks = chunkText(text, config.chunkSize, config.chunkOverlap);
  if (!chunks.length) return 0;
  await checkEmbeddingModel(env, config);
  const oldDocuments = await listLessonChunks(env, courseId, lessonTitle);
  const embeddings = await embedTexts(env, chunks, config, fetchImpl);
  const documents: RagDocument[] = [];
  const vectors: VectorRecord[] = [];
  for (let index = 0; index < chunks.length; index += 1) {
    const id = await documentId(courseId, lessonTitle, index);
    documents.push({
      id,
      course_id: courseId,
      lesson_title: lessonTitle,
      chunk_index: index,
      text: chunks[index],
      source_url: sourceUrl ?? "",
      embedding_model: config.embeddingModel,
      created_at: now / 1000,
    });
    vectors.push({
      id,
      values: embeddings[index],
      metadata: {
        course_id: courseId,
        lesson_title: lessonTitle.slice(0, 256),
        chunk_index: index,
      },
    });
  }

  // Upsert vectors before publishing the D1 rows. If the D1 transaction fails,
  // the request fails and a retry is safe; retrieval always joins back to D1.
  for (let start = 0; start < vectors.length; start += 100) {
    await index.upsert(vectors.slice(start, start + 100));
  }
  await replaceLessonChunks(env, documents, courseId, lessonTitle, now);
  const currentIds = new Set(documents.map((doc) => doc.id));
  const staleIds = oldDocuments.map((doc) => doc.id).filter((id) => !currentIds.has(id));
  if (staleIds.length && index.deleteByIds) await index.deleteByIds(staleIds);
  await setMeta(env, "embedding_model", config.embeddingModel, now);
  await setMeta(env, "embedding_dimensions", String(config.embeddingDimensions), now);
  return documents.length;
}

export async function retrieve(
  env: Env,
  courseId: string,
  query: string,
  config: Config,
  fetchImpl: FetchLike = fetch,
  k = config.retrieveK,
): Promise<RetrievedChunk[]> {
  const index = vectorIndex(env, config);
  const vector = (await embedTexts(env, [query], config, fetchImpl))[0];
  // Fetch extra IDs because a recently changed/deleted vector may no longer have
  // a D1 row. Only small metadata is sent to Vectorize; text comes from D1.
  const result = await index.query(vector, {
    topK: Math.min(50, Math.max(k * 3, k)),
    filter: { course_id: { $eq: courseId } },
    returnMetadata: "none",
    returnValues: false,
  });
  const matches = vectorMatches(result);
  const documents = await getChunksByIds(env, matches.map((match) => match.id));
  const byId = new Map(documents.map((doc) => [doc.id, doc]));
  return matches.flatMap((match) => {
    const doc = byId.get(match.id);
    if (!doc?.text) return [];
    return [{
      text: doc.text,
      lesson_title: doc.lesson_title,
      source_url: doc.source_url,
      // The index is created with cosine metric: closer to 1 is more similar.
      similarity: Math.max(0, Math.min(1, Number(match.score) || 0)),
    }];
  }).sort((a, b) => b.similarity - a.similarity).slice(0, k);
}

export function bestSimilarity(chunks: RetrievedChunk[]): number {
  return chunks.reduce((best, chunk) => Math.max(best, chunk.similarity), 0);
}

export async function deleteCourse(env: Env, courseId: string, config: Config): Promise<number> {
  const index = vectorIndex(env, config);
  const ids = await listCourseChunkIds(env, courseId);
  // Delete vectors first so a failed request leaves D1 IDs available for an
  // idempotent retry. If D1 deletion fails, the next retry repeats both steps.
  if (ids.length && !index.deleteByIds) throw new HttpError(501, "the configured vector store does not support deletion");
  if (ids.length && index.deleteByIds) {
    for (let start = 0; start < ids.length; start += 100) await index.deleteByIds(ids.slice(start, start + 100));
  }
  await deleteCourseChunks(env, courseId);
  return ids.length;
}

export async function courseChunkCount(env: Env, courseId?: string): Promise<number> {
  return countChunks(env, courseId);
}
