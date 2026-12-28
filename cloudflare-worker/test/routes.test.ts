import { describe, expect, it } from "vitest";
import { DatabaseSync } from "node:sqlite";
import { mkdtempSync, readFileSync, rmSync } from "node:fs";
import { execFileSync } from "node:child_process";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { getConfig } from "../src/config";
import { ingestLesson } from "../src/rag";
import { adminHeaders, jsonInit, makeHarness, responseJson } from "./helpers";

describe("legacy SQLite exporter", () => {
  it("emits retryable D1-compatible SQL without transaction wrappers", () => {
    const dir = mkdtempSync(join(tmpdir(), "uneek-export-test-"));
    try {
      const source = new DatabaseSync(join(dir, "legacy.db"));
      source.exec(`
        CREATE TABLE tutor_personas (
          id TEXT PRIMARY KEY, name TEXT NOT NULL, title TEXT, tone TEXT,
          system_prompt TEXT NOT NULL, voice_json TEXT, language TEXT,
          greeting TEXT, emoji TEXT, accent TEXT, updated_at REAL
        );
        INSERT INTO tutor_personas VALUES (
          'editor', 'Editor', NULL, NULL, 'Prompt', NULL, NULL,
          'Editor''s greeting', NULL, NULL, 1767225600
        );
        CREATE TABLE chat_history (
          id INTEGER PRIMARY KEY AUTOINCREMENT, user_id TEXT NOT NULL, mode TEXT NOT NULL,
          course_id TEXT, tutor_id TEXT, role TEXT NOT NULL, content TEXT NOT NULL,
          message_id TEXT, created_at REAL
        );
        INSERT INTO chat_history VALUES (
          1, 'learner', 'general', NULL, NULL, 'user', 'Question', 'message', 1767225600
        );
        CREATE TABLE feedback (
          id INTEGER PRIMARY KEY AUTOINCREMENT, message_id TEXT NOT NULL,
          rating TEXT NOT NULL, comment TEXT, created_at REAL
        );
        INSERT INTO feedback VALUES (1, 'message', 'down', 'Needs work', 1767225600);
        CREATE TABLE message_log (
          message_id TEXT PRIMARY KEY, user_id TEXT, mode TEXT, course_id TEXT,
          tutor_id TEXT, question TEXT, answer TEXT, retrieved_json TEXT, created_at REAL
        );
        INSERT INTO message_log VALUES (
          'message', 'learner', 'general', NULL, NULL, 'Question', 'Answer', '[]', 1767225600
        );
      `);
      source.close();
      const output = join(dir, "migration.sql");
      execFileSync(process.execPath, [fileURLToPath(new URL("../scripts/migrate-sqlite.mjs", import.meta.url)), join(dir, "legacy.db"), output]);
      const sql = readFileSync(output, "utf8");
      expect(sql).not.toMatch(/BEGIN|COMMIT/);
      expect(sql).toContain("Editor''s greeting");
      const target = new DatabaseSync(":memory:");
      target.exec(readFileSync(fileURLToPath(new URL("../migrations/0001_initial.sql", import.meta.url)), "utf8"));
      target.exec(sql);
      expect(target.prepare("SELECT greeting FROM tutor_personas WHERE id = 'editor'").get()).toEqual({ greeting: "Editor's greeting" });
      expect(target.prepare("SELECT rating FROM feedback").get()).toEqual({ rating: "down" });
      expect(target.prepare("SELECT question FROM message_log").get()).toEqual({ question: "Question" });
      target.exec(sql); // The same file can be retried without duplicate-key failures.
      target.close();
    } finally {
      rmSync(dir, { recursive: true, force: true });
    }
  });
});

describe("Worker HTTP contract", () => {
  it("reports configuration without claiming live provider verification", async () => {
    const h = makeHarness();
    const response = await h.call("/health");
    expect(response.status).toBe(200);
    const body = await responseJson(response);
    expect(body).toMatchObject({ ok: true, llm_configured: false, llm_mock: true, provider_status: "demo_or_unavailable" });
    expect(body.bindings_configured).toEqual({ d1: true, vectorize: true, workers_ai: true });
    expect(body.binding_health).toBe("not_checked");
    expect((await h.call("/health", { method: "POST" })).status).toBe(405);
  });

  it("returns explicit demo provenance and persists general history", async () => {
    const h = makeHarness();
    const response = await h.call("/chat/general", jsonInit("POST", { message: "hello", history: [], user_id: "learner-1" }, { "X-User-Id": "learner-1" }));
    expect(response.status).toBe(200);
    const body = await responseJson(response);
    expect(body.offline_demo).toBe(true);
    expect(body.persona_label).toBe("Nova — everyday AI assistant");
    expect(body.message_id).toBe("message-1");
    const history = await h.db.database.prepare("SELECT role,content FROM chat_history ORDER BY id").all();
    expect(history).toHaveLength(2);
  });

  it("validates chat input and protects admin routes", async () => {
    const h = makeHarness();
    expect((await h.call("/chat/general", jsonInit("POST", { message: "" }))).status).toBe(422);
    expect((await h.call("/admin/personas")).status).toBe(401);
    expect((await h.call("/admin/personas", { headers: adminHeaders })).status).toBe(200);
    const personas = await responseJson<{ tutors: unknown[] }>(await h.call("/admin/personas", { headers: adminHeaders }));
    expect(personas.tutors.length).toBeGreaterThan(0);
  });

  it("supports persona PATCH, feedback, and the thumbs-down review join", async () => {
    const h = makeHarness();
    const chat = await responseJson(await h.call("/chat/general", jsonInit("POST", { message: "hello" }, { "X-User-Id": "learner-2" })));
    const patched = await h.call("/admin/personas/assistant", jsonInit("PATCH", { tone: "Calm and practical" }, adminHeaders));
    expect(patched.status).toBe(200);
    expect((await responseJson<{ tutor: { tone: string } }>(patched)).tutor.tone).toBe("Calm and practical");
    const fb = await h.call("/feedback", jsonInit("POST", { message_id: chat.message_id, rating: "down", comment: "Needs a source" }, { "X-User-Id": "learner-2" }));
    expect(fb.status).toBe(200);
    const review = await responseJson<{ items: Array<{ question: string }> }>(await h.call("/admin/review", { headers: adminHeaders }));
    expect(review.items).toHaveLength(1);
    expect(review.items[0].question).toBe("hello");
    expect((await h.call("/admin/review/page", { headers: adminHeaders })).headers.get("content-type")).toContain("text/html");
  });

  it("ingests JSON course content and returns grounded course metadata", async () => {
    const h = makeHarness();
    const ingest = await h.call("/ingest", jsonInit("POST", {
      course_id: "psychology", lesson_title: "Day 1: What Psychology Actually Is",
      text: "Psychology is the careful study of how people think, feel, and behave. Psychologists observe behavior and test explanations.", source_url: "/app/courses/psychology/day/1",
    }, adminHeaders));
    expect(ingest.status).toBe(200);
    expect((await responseJson(ingest)).chunks_ingested).toBe(1);
    const response = await h.call("/chat/course", jsonInit("POST", {
      message: "What does psychology study?", course_id: "psychology", tutor_id: "assistant", history: [],
    }, { "X-User-Id": "learner-3" }));
    expect(response.status).toBe(200);
    const body = await responseJson(response);
    expect(body.badges).toContain("course");
    expect(body.used_lessons).toContain("Day 1: What Psychology Actually Is");
    expect(body.persona_label).toContain("AI assistant in the style of");
    expect(body.offline_demo).toBe(true);
  });

  it("uses an honest labelled fallback when no grounding exists", async () => {
    const h = makeHarness({ SEARCH_PROVIDER: "searxng", SEARXNG_URL: "" });
    const response = await h.call("/chat/course", jsonInit("POST", { message: "unrelated question", course_id: "empty", tutor_id: "assistant" }));
    expect(response.status).toBe(200);
    const body = await responseJson<{ offline_demo: boolean; answer: string; warnings: string[] }>(response);
    expect(body.offline_demo).toBe(true);
    expect(body.answer.toLowerCase()).toContain("don't have reliable information");
    expect(body.warnings).toContain("no_grounding_available");
  });

  it("supports multipart transcript ingestion and strips timestamps", async () => {
    const h = makeHarness();
    const form = new FormData();
    form.set("course_id", "voiceover");
    form.set("lesson_title", "Transcript lesson");
    form.set("file", new File(["1\n00:00:01,000 --> 00:00:03,000\nHello learner.\n\n2\n00:00:03,000 --> 00:00:05,000\nWelcome to the lesson."], "lesson.vtt", { type: "text/vtt" }));
    const response = await h.call("/ingest", { method: "POST", headers: adminHeaders, body: form });
    expect(response.status).toBe(200);
    const rows = await h.db.database.prepare("SELECT text FROM course_chunks").all() as Array<{ text: string }>;
    expect(rows[0].text).toContain("Hello learner.");
    expect(rows[0].text).not.toContain("00:00");
  });

  it("enforces the configured per-identity rate limit", async () => {
    const h = makeHarness({ RATE_LIMIT_PER_MIN: "1" });
    const init = () => jsonInit("POST", { message: "hello" }, { "X-User-Id": "limited" });
    const dependencies = { now: () => 1_700_000_000_000 };
    expect((await h.call("/chat/general", init(), dependencies)).status).toBe(200);
    const second = await h.call("/chat/general", init(), dependencies);
    expect(second.status).toBe(429);
    expect(second.headers.get("retry-after")).toBeTruthy();
  });

  it("does not start background seeding from health or unauthorized admin requests", async () => {
    const h = makeHarness({ AUTO_INGEST: "1" });
    expect((await h.call("/health")).status).toBe(200);
    expect((await h.call("/admin/personas")).status).toBe(401);
    expect(h.waits).toHaveLength(0);
  });

  it("applies the ingestion rate limit to the supplied user identity", async () => {
    const h = makeHarness({ RATE_LIMIT_PER_MIN: "1" });
    const init = () => jsonInit("POST", { course_id: "limited", lesson_title: "Lesson", text: "Some course text." }, { ...adminHeaders, "X-User-Id": "import-user" });
    const dependencies = { now: () => 1_700_000_000_000 };
    expect((await h.call("/ingest", init(), dependencies)).status).toBe(200);
    expect((await h.call("/ingest", init(), dependencies)).status).toBe(429);
  });

  it("can require and verify a Supabase bearer token", async () => {
    const h = makeHarness({ CHAT_REQUIRE_AUTH: "1", SUPABASE_URL: "https://supabase.test", SUPABASE_ANON_KEY: "anon" });
    const fetchMock = async (input: RequestInfo | URL) => {
      expect(String(input)).toBe("https://supabase.test/auth/v1/user");
      return Response.json({ id: "user-123" });
    };
    const unauthorized = await h.call("/chat/general", jsonInit("POST", { message: "hello" }), { fetch: fetchMock });
    expect(unauthorized.status).toBe(401);
    const authorized = await h.call("/chat/general", jsonInit("POST", { message: "hello" }, { Authorization: "Bearer token" }), { fetch: fetchMock });
    expect(authorized.status).toBe(200);
    const row = await h.db.database.prepare("SELECT user_id FROM chat_history LIMIT 1").get() as { user_id: string };
    expect(row.user_id).toBe("sb:user-123");
  });
});
