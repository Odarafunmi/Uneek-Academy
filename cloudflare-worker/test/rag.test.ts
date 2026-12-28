import { describe, expect, it } from "vitest";
import { chunkText, deleteCourse, documentId, ingestLesson, retrieve } from "../src/rag";
import { getConfig } from "../src/config";
import { countChunks, getChunksByIds } from "../src/storage";
import { makeHarness } from "./helpers";

describe("D1 + Vectorize RAG", () => {
  it("chunks with overlap and deterministic IDs", async () => {
    const text = "First sentence is here. Second sentence follows with more detail. Third sentence completes the lesson.";
    const chunks = chunkText(text, 45, 10);
    expect(chunks.length).toBeGreaterThan(1);
    expect(chunks.every((chunk) => chunk.length > 0)).toBe(true);
    expect(await documentId("course", "lesson", 0)).toBe(await documentId("course", "lesson", 0));
    expect(await documentId("course", "lesson", 0)).not.toBe(await documentId("course", "lesson", 1));
  });

  it("stores text in D1, small metadata in Vectorize, and retrieves only the requested course", async () => {
    const h = makeHarness();
    const config = getConfig(h.env);
    const count = await ingestLesson(h.env, "psychology", "Lesson 1", "Psychology studies behavior. Active recall helps learners remember psychology.", "/lesson/1", config);
    expect(count).toBe(1);
    await ingestLesson(h.env, "networking", "Lesson 1", "Networks route packets between computers.", "", config);
    expect(await countChunks(h.env)).toBe(2);
    const stored = await getChunksByIds(h.env, [...h.vectors.records.keys()]);
    expect(stored).toHaveLength(2);
    expect([...h.vectors.records.values()][0].metadata).not.toHaveProperty("text");
    const results = await retrieve(h.env, "psychology", "What does psychology study?", config);
    expect(results).toHaveLength(1);
    expect(results[0].lesson_title).toBe("Lesson 1");
    expect(results[0].text).toContain("Psychology");
  });

  it("removes stale chunks when a lesson is re-ingested with shorter text", async () => {
    const h = makeHarness();
    const config = getConfig(h.env);
    const longText = Array.from({ length: 20 }, (_, i) => `Sentence number ${i} has enough useful detail for chunking.`).join(" ");
    expect(await ingestLesson(h.env, "course", "Lesson", longText, null, config)).toBeGreaterThan(1);
    const before = await countChunks(h.env);
    expect(await ingestLesson(h.env, "course", "Lesson", "Short replacement text.", null, config)).toBe(1);
    expect(await countChunks(h.env)).toBe(1);
    expect(h.vectors.records.size).toBe(1);
    expect(before).toBeGreaterThan(1);
  });

  it("deletes both vector IDs and D1 chunks for a course", async () => {
    const h = makeHarness();
    const config = getConfig(h.env);
    await ingestLesson(h.env, "course", "Lesson", "Course text to delete.", null, config);
    expect(await deleteCourse(h.env, "course", config)).toBe(1);
    expect(await countChunks(h.env, "course")).toBe(0);
    expect(h.vectors.records.size).toBe(0);
  });

  it("uses D1 vector emulation only when explicitly enabled", async () => {
    const h = makeHarness({ LOCAL_VECTORS: "1", VECTORIZE: undefined });
    const config = getConfig(h.env);
    await ingestLesson(h.env, "local", "Lesson", "Local vector emulation stores course text and vectors in D1.", null, config);
    const results = await retrieve(h.env, "local", "local vector course text", config);
    expect(results).toHaveLength(1);
    expect(h.vectors.records.size).toBe(0);
    const row = await h.db.database.prepare("SELECT COUNT(*) AS count FROM local_vectors").get() as { count: number };
    expect(Number(row.count)).toBe(1);
  });

  it("refuses to mix embedding model vector spaces", async () => {
    const h = makeHarness();
    const config = getConfig(h.env);
    await ingestLesson(h.env, "course", "Lesson", "Some course text.", null, config);
    const changed = { ...h.env, EMBEDDING_MODEL: "another-model" };
    await expect(ingestLesson(changed, "course", "Other", "Other text.", null, getConfig(changed))).rejects.toMatchObject({ status: 409 });
  });
});
