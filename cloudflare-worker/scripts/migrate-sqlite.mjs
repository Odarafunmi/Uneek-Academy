#!/usr/bin/env node
/**
 * Export the legacy FastAPI SQLite tables as a D1-compatible SQL file.
 * This does not contact Cloudflare and does not print chat contents to the terminal.
 * Usage: node scripts/migrate-sqlite.mjs [path-to-chat.db] [output.sql]
 */
import { writeFileSync } from "node:fs";
import { DatabaseSync } from "node:sqlite";

const source = process.argv[2] ?? new URL("../../chat-backend/data/chat.db", import.meta.url).pathname;
const output = process.argv[3] ?? new URL("../.legacy-chat-migration.sql", import.meta.url).pathname;
let db;
try {
  db = new DatabaseSync(source, { readOnly: true });
} catch (error) {
  console.error(`Cannot open legacy SQLite database: ${error instanceof Error ? error.message : "unknown error"}`);
  process.exit(1);
}
const quote = (value) => value === null || value === undefined ? "NULL" : typeof value === "number" ? String(value) : `'${String(value).replace(/'/g, "''")}'`;
// D1 imports auto-commit and docs require SQLite dump transaction wrappers to
// be removed. Each INSERT OR REPLACE is independently retryable.
const statements = [];
const tables = [
  ["tutor_personas", ["id", "name", "title", "tone", "system_prompt", "voice_json", "language", "greeting", "emoji", "accent", "updated_at"]],
  ["chat_history", ["id", "user_id", "mode", "course_id", "tutor_id", "role", "content", "message_id", "created_at"]],
  ["feedback", ["id", "message_id", "rating", "comment", "created_at"]],
  ["message_log", ["message_id", "user_id", "mode", "course_id", "tutor_id", "question", "answer", "retrieved_json", "created_at"]],
];
for (const [table, columns] of tables) {
  let rows;
  try {
    rows = db.prepare(`SELECT ${columns.join(",")} FROM ${table}`).all();
  } catch {
    console.log(`Skipping ${table}: table not present in legacy database.`);
    continue;
  }
  for (const row of rows) {
    const values = columns.map((column) => quote(row[column]));
    statements.push(`INSERT OR REPLACE INTO ${table}(${columns.join(",")}) VALUES(${values.join(",")});`);
  }
  console.log(`Exported ${rows.length} rows from ${table}.`);
}
writeFileSync(output, statements.join("\n"), { mode: 0o600 });
console.log(`Wrote ${output} (chmod 600). Review it, then apply with:`);
console.log(`npx wrangler d1 execute uneek-academy-chat --remote --file "${output}"`);
db.close();
