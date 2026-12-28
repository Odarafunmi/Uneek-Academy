import { personaTutors } from "./data";
import { HttpError } from "./http";
import type {
  D1Database,
  Env,
  HistoryInput,
  MessageLogInput,
  Persona,
  PersonaPatch,
  RagDocument,
  ReviewItem,
} from "./types";

function db(env: Env): D1Database {
  if (!env.DB) throw new HttpError(503, "D1 binding DB is not configured");
  return env.DB;
}

function seconds(now = Date.now()): number {
  return now / 1000;
}

function parseJson<T>(value: unknown, fallback: T): T {
  if (typeof value !== "string" || !value) return fallback;
  try {
    return JSON.parse(value) as T;
  } catch {
    return fallback;
  }
}

function personaRow(row: Record<string, unknown>): Persona {
  return {
    id: String(row.id ?? ""),
    name: String(row.name ?? ""),
    title: row.title == null ? "" : String(row.title),
    tone: row.tone == null ? "" : String(row.tone),
    system_prompt: String(row.system_prompt ?? ""),
    voice: parseJson<Record<string, unknown>>(row.voice_json, {}),
    language: row.language == null ? "" : String(row.language),
    greeting: row.greeting == null ? "" : String(row.greeting),
    emoji: row.emoji == null ? "" : String(row.emoji),
    accent: row.accent == null ? "" : String(row.accent),
    updated_at: Number(row.updated_at ?? 0),
  };
}

const personaInitializations = new WeakMap<D1Database, Promise<void>>();

export async function seedPersonas(env: Env, now = Date.now()): Promise<number> {
  const database = db(env);
  const statements = personaTutors.map((tutor) =>
    database.prepare(
      `INSERT OR IGNORE INTO tutor_personas
       (id,name,title,tone,system_prompt,voice_json,language,greeting,emoji,accent,updated_at)
       VALUES(?,?,?,?,?,?,?,?,?,?,?)`,
    ).bind(
      tutor.id,
      tutor.name ?? tutor.id,
      tutor.title ?? "",
      tutor.tone ?? "",
      tutor.system_prompt ?? "",
      JSON.stringify(tutor.voice ?? {}),
      tutor.language ?? "English",
      tutor.greeting ?? "",
      tutor.emoji ?? "✨",
      tutor.accent ?? "#4F46E5",
      seconds(now),
    ),
  );
  const results = await database.batch(statements) as Array<{ meta?: { changes?: number } }>;
  return results.reduce((total, result) => total + Number(result?.meta?.changes ?? 0), 0);
}

/** Seed once per isolate, without overwriting persona edits made by an admin. */
export async function ensurePersonas(env: Env): Promise<void> {
  const database = db(env);
  const existing = personaInitializations.get(database);
  if (existing) return existing;
  const promise = seedPersonas(env).then(() => undefined);
  personaInitializations.set(database, promise);
  try {
    await promise;
  } catch (error) {
    personaInitializations.delete(database);
    throw error;
  }
}

export async function getPersona(env: Env, tutorId: string): Promise<Persona | null> {
  const row = await db(env).prepare("SELECT * FROM tutor_personas WHERE id=?").bind(tutorId).first<Record<string, unknown>>();
  return row ? personaRow(row) : null;
}

export async function listPersonas(env: Env): Promise<Persona[]> {
  const result = await db(env).prepare("SELECT * FROM tutor_personas ORDER BY name").all<Record<string, unknown>>();
  return (result.results ?? []).map(personaRow);
}

export async function updatePersona(env: Env, tutorId: string, fields: PersonaPatch, now = Date.now()): Promise<boolean> {
  const allowed = ["name", "title", "tone", "system_prompt", "language", "greeting"] as const;
  const entries = allowed.filter((key) => fields[key] !== undefined).map((key) => [key, fields[key]] as const);
  if (!entries.length) return false;
  const assignments = entries.map(([key]) => `${key}=?`).join(",");
  const values = entries.map(([, value]) => value);
  const result = await db(env).prepare(`UPDATE tutor_personas SET ${assignments},updated_at=? WHERE id=?`)
    .bind(...values, seconds(now), tutorId).run();
  return Number(result.meta?.changes ?? 0) > 0;
}

export async function recordChat(
  env: Env,
  log: MessageLogInput,
  userHistory: HistoryInput,
  assistantHistory: HistoryInput,
  now = Date.now(),
): Promise<void> {
  const database = db(env);
  const timestamp = seconds(now);
  await database.batch([
    database.prepare(
      `INSERT OR REPLACE INTO message_log
       (message_id,user_id,mode,course_id,tutor_id,question,answer,retrieved_json,created_at)
       VALUES(?,?,?,?,?,?,?,?,?)`,
    ).bind(
      log.messageId, log.userId, log.mode, log.courseId ?? null, log.tutorId ?? null,
      log.question, log.answer, JSON.stringify(log.retrieved), timestamp,
    ),
    database.prepare(
      `INSERT INTO chat_history(user_id,mode,course_id,tutor_id,role,content,message_id,created_at)
       VALUES(?,?,?,?,?,?,?,?)`,
    ).bind(
      userHistory.userId, userHistory.mode, userHistory.courseId ?? null, userHistory.tutorId ?? null,
      userHistory.role, userHistory.content, userHistory.messageId ?? null, timestamp,
    ),
    database.prepare(
      `INSERT INTO chat_history(user_id,mode,course_id,tutor_id,role,content,message_id,created_at)
       VALUES(?,?,?,?,?,?,?,?)`,
    ).bind(
      assistantHistory.userId, assistantHistory.mode, assistantHistory.courseId ?? null,
      assistantHistory.tutorId ?? null, assistantHistory.role, assistantHistory.content,
      assistantHistory.messageId ?? null, timestamp,
    ),
  ]);
}

export async function getHistory(
  env: Env,
  userId: string,
  mode: "general" | "course",
  courseId?: string | null,
  limit = 40,
): Promise<Array<Record<string, unknown>>> {
  let query = "SELECT role,content,message_id,created_at FROM chat_history WHERE user_id=? AND mode=?";
  const values: unknown[] = [userId, mode];
  if (courseId) {
    query += " AND course_id=?";
    values.push(courseId);
  }
  query += " ORDER BY id DESC LIMIT ?";
  values.push(limit);
  const result = await db(env).prepare(query).bind(...values).all<Record<string, unknown>>();
  return (result.results ?? []).reverse();
}

export async function saveFeedback(
  env: Env,
  messageId: string,
  rating: "up" | "down",
  comment: string | null,
  now = Date.now(),
): Promise<boolean> {
  await db(env).prepare("INSERT INTO feedback(message_id,rating,comment,created_at) VALUES(?,?,?,?)")
    .bind(messageId, rating, comment, seconds(now)).run();
  return true;
}

export async function reviewQueue(env: Env): Promise<ReviewItem[]> {
  const result = await db(env).prepare(
    `SELECT f.message_id,f.rating,f.comment,f.created_at,m.question,m.answer,m.retrieved_json,
            m.mode,m.course_id,m.tutor_id
     FROM feedback f LEFT JOIN message_log m ON m.message_id=f.message_id
     WHERE f.rating='down' ORDER BY f.created_at DESC LIMIT 200`,
  ).all<Record<string, unknown>>();
  return (result.results ?? []).map((row) => ({
    message_id: String(row.message_id ?? ""),
    rating: String(row.rating ?? ""),
    comment: row.comment == null ? null : String(row.comment),
    created_at: Number(row.created_at ?? 0),
    question: row.question == null ? null : String(row.question),
    answer: row.answer == null ? null : String(row.answer),
    retrieved: parseJson<unknown[]>(row.retrieved_json, []),
    mode: row.mode == null ? null : String(row.mode),
    course_id: row.course_id == null ? null : String(row.course_id),
    tutor_id: row.tutor_id == null ? null : String(row.tutor_id),
  }));
}

export async function getMeta(env: Env, key: string): Promise<string | null> {
  const row = await db(env).prepare("SELECT value FROM app_meta WHERE key=?").bind(key).first<{ value: string }>();
  return row?.value ?? null;
}

export async function setMeta(env: Env, key: string, value: string, now = Date.now()): Promise<void> {
  await db(env).prepare(
    `INSERT INTO app_meta(key,value,updated_at) VALUES(?,?,?)
     ON CONFLICT(key) DO UPDATE SET value=excluded.value,updated_at=excluded.updated_at`,
  ).bind(key, value, seconds(now)).run();
}

export async function listLessonChunks(env: Env, courseId: string, lessonTitle: string): Promise<RagDocument[]> {
  const result = await db(env).prepare(
    "SELECT * FROM course_chunks WHERE course_id=? AND lesson_title=? ORDER BY chunk_index",
  ).bind(courseId, lessonTitle).all<Record<string, unknown>>();
  return (result.results ?? []).map(chunkRow);
}

function chunkRow(row: Record<string, unknown>): RagDocument {
  return {
    id: String(row.id ?? ""),
    course_id: String(row.course_id ?? ""),
    lesson_title: String(row.lesson_title ?? ""),
    chunk_index: Number(row.chunk_index ?? 0),
    text: String(row.text ?? ""),
    source_url: row.source_url == null ? "" : String(row.source_url),
    embedding_model: row.embedding_model == null ? "" : String(row.embedding_model),
    created_at: Number(row.created_at ?? 0),
  };
}

export async function replaceLessonChunks(env: Env, documents: RagDocument[], courseId: string, lessonTitle: string, now = Date.now()): Promise<void> {
  const database = db(env);
  const statements = [
    database.prepare("DELETE FROM course_chunks WHERE course_id=? AND lesson_title=?").bind(courseId, lessonTitle),
    ...documents.map((doc) => database.prepare(
      `INSERT INTO course_chunks
       (id,course_id,lesson_title,chunk_index,text,source_url,embedding_model,created_at)
       VALUES(?,?,?,?,?,?,?,?)`,
    ).bind(
      doc.id, doc.course_id, doc.lesson_title, doc.chunk_index, doc.text,
      doc.source_url || null, doc.embedding_model ?? "", seconds(now),
    )),
  ];
  await database.batch(statements);
}

export async function getChunksByIds(env: Env, ids: string[]): Promise<RagDocument[]> {
  if (!ids.length) return [];
  const database = db(env);
  const output: RagDocument[] = [];
  // Keep below SQLite's traditional 999-variable limit and D1's bind limits.
  for (let start = 0; start < ids.length; start += 100) {
    const batchIds = ids.slice(start, start + 100);
    const placeholders = batchIds.map(() => "?").join(",");
    const result = await database.prepare(`SELECT * FROM course_chunks WHERE id IN (${placeholders})`)
      .bind(...batchIds).all<Record<string, unknown>>();
    output.push(...(result.results ?? []).map(chunkRow));
  }
  return output;
}

export async function listCourseChunkIds(env: Env, courseId: string): Promise<string[]> {
  const result = await db(env).prepare("SELECT id FROM course_chunks WHERE course_id=?").bind(courseId).all<{ id: string }>();
  return (result.results ?? []).map((row) => String(row.id));
}

export async function deleteCourseChunks(env: Env, courseId: string): Promise<string[]> {
  const ids = await listCourseChunkIds(env, courseId);
  await db(env).prepare("DELETE FROM course_chunks WHERE course_id=?").bind(courseId).run();
  return ids;
}

export async function countChunks(env: Env, courseId?: string): Promise<number> {
  const row = courseId
    ? await db(env).prepare("SELECT COUNT(*) AS count FROM course_chunks WHERE course_id=?").bind(courseId).first<{ count: number }>()
    : await db(env).prepare("SELECT COUNT(*) AS count FROM course_chunks").first<{ count: number }>();
  return Number(row?.count ?? 0);
}

export interface CourseStatus {
  course_id: string;
  lesson_title: string;
  chunks: number;
  updated_at: number;
}

export async function courseStatus(env: Env): Promise<CourseStatus[]> {
  const result = await db(env).prepare(
    `SELECT course_id,lesson_title,COUNT(*) AS chunks,MAX(created_at) AS updated_at
     FROM course_chunks GROUP BY course_id,lesson_title ORDER BY course_id,lesson_title`,
  ).all<Record<string, unknown>>();
  return (result.results ?? []).map((row) => ({
    course_id: String(row.course_id ?? ""),
    lesson_title: String(row.lesson_title ?? ""),
    chunks: Number(row.chunks ?? 0),
    updated_at: Number(row.updated_at ?? 0),
  }));
}
