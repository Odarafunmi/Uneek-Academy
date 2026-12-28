#!/usr/bin/env node
/** Idempotently import the repository's bundled course corpus through /ingest. */
import { readFileSync } from "node:fs";

const args = process.argv.slice(2);
function arg(name, fallback = "") {
  const prefix = `--${name}=`;
  const inline = args.find((value) => value.startsWith(prefix));
  if (inline) return inline.slice(prefix.length);
  const index = args.indexOf(`--${name}`);
  return index >= 0 ? args[index + 1] ?? fallback : fallback;
}
const dryRun = args.includes("--dry-run");
const force = args.includes("--force");
const baseUrl = (arg("base-url", process.env.CHAT_BACKEND_URL ?? "http://127.0.0.1:8787")).replace(/\/$/, "");
const token = process.env.ADMIN_TOKEN ?? "";
const courseFilter = arg("course");
const concurrency = Math.max(1, Math.min(8, Number(arg("concurrency", "1")) || 1));
const chunkSize = Number(arg("chunk-size", "800"));
const chunkOverlap = Number(arg("chunk-overlap", "150"));
const corpus = JSON.parse(readFileSync(new URL("../../chat-backend/data/course_content.json", import.meta.url), "utf8"));
const units = (Array.isArray(corpus) ? corpus : corpus.units ?? []).filter((unit) => !courseFilter || unit.course_id === courseFilter);

function chunkText(text, size = chunkSize, overlap = chunkOverlap) {
  const normalized = text.replace(/\s+/g, " ").trim();
  if (!normalized) return [];
  if (overlap >= size) throw new Error("chunk-overlap must be smaller than chunk-size");
  const chunks = [];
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

if (dryRun) {
  console.log(JSON.stringify({ units: units.length, expected_chunks: units.reduce((sum, unit) => sum + chunkText(unit.text ?? "").length, 0), courses: [...new Set(units.map((unit) => unit.course_id))] }, null, 2));
  process.exit(0);
}
if (!token) {
  console.error("Set ADMIN_TOKEN in the environment; do not put it in the URL or source code.");
  process.exit(2);
}

const headers = { Authorization: `Bearer ${token}`, "Content-Type": "application/json" };
async function request(path, init = {}) {
  return fetch(`${baseUrl}${path}`, { ...init, headers: { ...headers, ...(init.headers ?? {}) } });
}
async function waitForRetry(response, attempt) {
  if (response.status !== 429 || attempt >= 5) return false;
  const seconds = Math.max(1, Math.min(65, Number(response.headers.get("retry-after")) || 60));
  console.log(`Rate limited; waiting ${seconds}s before retrying.`);
  await new Promise((resolve) => setTimeout(resolve, seconds * 1000));
  return true;
}

let existing = [];
const statusResponse = await request("/admin/courses");
if (!statusResponse.ok) {
  console.error(`Could not read /admin/courses (${statusResponse.status}); fix admin auth/bindings before importing.`);
  process.exit(1);
}
if (!force) existing = (await statusResponse.json()).courses ?? [];
const existingCounts = new Map(existing.map((row) => [`${row.course_id}|${row.lesson_title}`, Number(row.chunks)]));
const pending = units.filter((unit) => force || existingCounts.get(`${unit.course_id}|${unit.lesson_title}`) !== chunkText(unit.text ?? "").length);
console.log(`Course import: ${units.length} lessons found, ${pending.length} to ingest (${units.length - pending.length} already present).`);

let cursor = 0;
let completed = 0;
let failed = 0;
let chunkTotal = 0;
async function worker() {
  while (cursor < pending.length) {
    const index = cursor++;
    const unit = pending[index];
    let done = false;
    for (let attempt = 0; attempt < 6 && !done; attempt += 1) {
      try {
        const response = await request("/ingest", {
          method: "POST",
          headers: { "X-User-Id": `seed-${unit.course_id}` },
          body: JSON.stringify({ course_id: unit.course_id, lesson_title: unit.lesson_title, text: unit.text, source_url: unit.source_url ?? null }),
        });
        if (await waitForRetry(response, attempt)) continue;
        if (!response.ok) throw new Error(`HTTP ${response.status}: ${(await response.text()).slice(0, 300)}`);
        const result = await response.json();
        chunkTotal += Number(result.chunks_ingested ?? 0);
        completed += 1;
        done = true;
        console.log(`[${completed}/${pending.length}] ${unit.course_id} — ${unit.lesson_title} (${result.chunks_ingested} chunks)`);
      } catch (error) {
        if (attempt === 5) {
          failed += 1;
          console.error(`FAILED ${unit.course_id} — ${unit.lesson_title}: ${error instanceof Error ? error.message : "unknown error"}`);
        } else {
          await new Promise((resolve) => setTimeout(resolve, 500 * (attempt + 1)));
        }
      }
    }
  }
}
await Promise.all(Array.from({ length: Math.min(concurrency, Math.max(1, pending.length)) }, () => worker()));
console.log(JSON.stringify({ completed, failed, chunks_ingested: chunkTotal, remaining: pending.length - completed - failed }, null, 2));
if (failed) process.exitCode = 1;
