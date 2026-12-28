import type { RequestContext } from "./context";
import { requireAdmin, HttpError, jsonResponse, readJson, textResponse } from "./http";
import { enforceRateLimit } from "./rate-limit";
import { rateLimitIdentity } from "./auth";
import { deleteCourse, ingestLesson } from "./rag";
import { scheduleAutoSeed } from "./seed";
import { courseStatus, ensurePersonas, listPersonas, getPersona, reviewQueue, updatePersona } from "./storage";
import { pdfToText, stripTranscriptTimestamps } from "./pdf";
import { feedbackRequest, ingestRequest, personaPatch } from "./validation";
import { saveFeedback } from "./storage";
import { resolveUser } from "./auth";

function escapeHtml(value: unknown): string {
  return String(value ?? "").replace(/[&<>"']/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[char] ?? char);
}

export async function ingest(context: RequestContext): Promise<Response> {
  requireAdmin(context.request, context.env, context.config);
  const rateUser = context.request.headers.get("x-user-id")?.trim() || undefined;
  await enforceRateLimit(context.env, rateLimitIdentity(context.request, rateUser), context.config.rateLimitPerMin, context.now());
  scheduleAutoSeed(context);
  const contentType = context.request.headers.get("content-type") ?? "";
  let courseId: string;
  let lessonTitle: string;
  let text: string;
  let sourceUrl: string | null = null;
  if (contentType.startsWith("application/json")) {
    const payload = ingestRequest(await readJson(context.request, context.env, context.config.maxBodyBytes));
    courseId = payload.course_id;
    lessonTitle = payload.lesson_title;
    text = payload.text;
    sourceUrl = payload.source_url ?? null;
  } else if (contentType.startsWith("multipart/form-data")) {
    let form: FormData;
    try {
      form = await context.request.formData();
    } catch {
      throw new HttpError(422, "invalid multipart payload");
    }
    courseId = String(form.get("course_id") ?? "");
    lessonTitle = String(form.get("lesson_title") ?? "");
    sourceUrl = String(form.get("source_url") ?? "") || null;
    const file = form.get("file");
    if (!courseId || courseId.length > 64 || !lessonTitle || lessonTitle.length > 300 || !file || typeof file === "string" || typeof (file as File).arrayBuffer !== "function") {
      throw new HttpError(422, "course_id, lesson_title and file are required");
    }
    const raw = await (file as File).arrayBuffer();
    if (raw.byteLength > context.config.maxBodyBytes) throw new HttpError(413, "upload is too large");
    const name = ((file as File).name ?? "").toLowerCase();
    if (name.endsWith(".pdf")) text = await pdfToText(raw);
    else {
      text = new TextDecoder("utf-8", { fatal: false }).decode(raw);
      if (name.endsWith(".vtt") || name.endsWith(".srt")) text = stripTranscriptTimestamps(text);
    }
    if (!text.trim()) throw new HttpError(422, "the uploaded file has no readable text");
  } else {
    throw new HttpError(415, "use application/json or multipart/form-data");
  }
  const chunks = await ingestLesson(context.env, courseId, lessonTitle, text, sourceUrl, context.config, context.fetch, context.now());
  return jsonResponse({ chunks_ingested: chunks, course_id: courseId, lesson_title: lessonTitle }, context.env, context.request);
}

export async function feedback(context: RequestContext): Promise<Response> {
  const payload = feedbackRequest(await readJson(context.request, context.env));
  const userId = await resolveUser(context.request, context.env, undefined, context.fetch);
  await enforceRateLimit(context.env, rateLimitIdentity(context.request, userId), context.config.rateLimitPerMin, context.now());
  const saved = await saveFeedback(context.env, payload.message_id, payload.rating, payload.comment, context.now());
  return jsonResponse({ ok: true, saved }, context.env, context.request);
}

export async function review(context: RequestContext): Promise<Response> {
  requireAdmin(context.request, context.env, context.config);
  return jsonResponse({ items: await reviewQueue(context.env) }, context.env, context.request);
}

export async function reviewPage(context: RequestContext): Promise<Response> {
  requireAdmin(context.request, context.env, context.config);
  const items = await reviewQueue(context.env);
  const rows = items.map((item) => `<tr><td>${escapeHtml(item.mode)}</td><td>${escapeHtml(item.course_id)}</td><td>${escapeHtml((item.question ?? "").slice(0, 200))}</td><td>${escapeHtml((item.answer ?? "").slice(0, 300))}</td><td>${item.retrieved.length} chunks</td><td>${escapeHtml(item.comment)}</td></tr>`).join("");
  return textResponse(`<html><head><meta charset="utf-8"><title>Uneek chat — review queue</title></head><body style="font-family:system-ui;margin:2rem"><h1>Thumbs-down review queue</h1><p>Fix or add course content for these, then re-ingest.</p><table border="1" cellpadding="6" style="border-collapse:collapse"><tr><th>Mode</th><th>Course</th><th>Question</th><th>Answer</th><th>Retrieved</th><th>Comment</th></tr>${rows}</table></body></html>`, context.env, context.request, 200, "text/html; charset=utf-8");
}

export async function personas(context: RequestContext): Promise<Response> {
  requireAdmin(context.request, context.env, context.config);
  await ensurePersonas(context.env);
  return jsonResponse({ tutors: await listPersonas(context.env) }, context.env, context.request);
}

export async function patchPersona(context: RequestContext, tutorId: string): Promise<Response> {
  requireAdmin(context.request, context.env, context.config);
  await ensurePersonas(context.env);
  const fields = personaPatch(await readJson(context.request, context.env));
  if (!await updatePersona(context.env, tutorId, fields, context.now())) throw new HttpError(404, "tutor not found or nothing to update");
  return jsonResponse({ ok: true, tutor: await getPersona(context.env, tutorId) }, context.env, context.request);
}

export async function courses(context: RequestContext): Promise<Response> {
  requireAdmin(context.request, context.env, context.config);
  return jsonResponse({ courses: await courseStatus(context.env) }, context.env, context.request);
}

export async function deleteCourseRoute(context: RequestContext, courseId: string): Promise<Response> {
  requireAdmin(context.request, context.env, context.config);
  if (!courseId || courseId.length > 64) throw new HttpError(422, "invalid course_id");
  const chunks = await deleteCourse(context.env, courseId, context.config);
  return jsonResponse({ ok: true, course_id: courseId, chunks_deleted: chunks }, context.env, context.request);
}
