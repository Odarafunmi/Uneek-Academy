import { asRecord, HttpError, optionalString, requiredString } from "./http";
import type { CourseChatRequest, GeneralChatRequest, HistoryMessage } from "./types";

function history(value: unknown): HistoryMessage[] {
  if (value === undefined) return [];
  if (!Array.isArray(value) || value.length > 100) throw new HttpError(422, "invalid history");
  return value.map((item) => {
    const record = asRecord(item);
    if (!record || (record.role !== "user" && record.role !== "assistant") || typeof record.content !== "string" || record.content.length > 12_000) {
      throw new HttpError(422, "invalid history message");
    }
    return { role: record.role, content: record.content };
  });
}

export function generalRequest(value: unknown): GeneralChatRequest {
  const record = asRecord(value);
  if (!record) throw new HttpError(422, "invalid JSON payload");
  return {
    message: requiredString(record, "message", 4000),
    history: history(record.history),
    user_id: optionalString(record, "user_id", 128) ?? "anonymous",
  };
}

export function courseRequest(value: unknown): CourseChatRequest {
  const record = asRecord(value);
  if (!record) throw new HttpError(422, "invalid JSON payload");
  return {
    ...generalRequest(record),
    course_id: requiredString(record, "course_id", 64),
    tutor_id: optionalString(record, "tutor_id", 64) || "assistant",
  };
}

export function ingestRequest(value: unknown): { course_id: string; lesson_title: string; text: string; source_url?: string } {
  const record = asRecord(value);
  if (!record) throw new HttpError(422, "invalid JSON payload — expected {course_id, lesson_title, text}");
  const text = requiredString(record, "text", 10_000_000);
  return {
    course_id: requiredString(record, "course_id", 64),
    lesson_title: requiredString(record, "lesson_title", 300),
    text,
    source_url: optionalString(record, "source_url", 2000),
  };
}

export function feedbackRequest(value: unknown): { message_id: string; rating: "up" | "down"; comment: string | null } {
  const record = asRecord(value);
  if (!record) throw new HttpError(422, "invalid JSON payload");
  const rating = record.rating;
  if (rating !== "up" && rating !== "down") throw new HttpError(422, "invalid rating");
  return {
    message_id: requiredString(record, "message_id", 64),
    rating,
    comment: optionalString(record, "comment", 2000) ?? null,
  };
}

export function personaPatch(value: unknown): Record<string, string> {
  const record = asRecord(value);
  if (!record) throw new HttpError(422, "invalid JSON payload");
  const output: Record<string, string> = {};
  for (const key of ["name", "title", "tone", "system_prompt", "language", "greeting"]) {
    const field = record[key];
    if (field === undefined || field === null) continue;
    if (typeof field !== "string" || field.length > (key === "system_prompt" ? 20_000 : 2000)) {
      throw new HttpError(422, `invalid ${key}`);
    }
    output[key] = field;
  }
  return output;
}
