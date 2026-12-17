#!/usr/bin/env node
/**
 * `npm run dev` — starts the AI chat backend (chat-backend/) alongside `next dev`,
 * so the chat box connects out of the box instead of falling back to "offline demo".
 *
 * - Skips the backend if chat-backend/.venv is missing (web-only) or CHAT_BACKEND=0.
 * - Loads chat-backend/.env for the backend process (real env vars still win).
 * - LLM_MOCK defaults to 1 when no LLM_BASE_URL is configured, so the preview runs
 *   the labelled demo engine instead of erroring — set LLM_BASE_URL in
 *   chat-backend/.env for real ChatGPT-style answers.
 */
import { spawn } from 'node:child_process';
import { existsSync, readFileSync } from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const children = [];

function launch(cmd, args, opts = {}) {
  const child = spawn(cmd, args, { stdio: 'inherit', ...opts });
  children.push(child);
  return child;
}

function loadEnvFile(file) {
  const env = {};
  if (!existsSync(file)) return env;
  for (const line of readFileSync(file, 'utf8').split('\n')) {
    const t = line.trim();
    if (!t || t.startsWith('#') || !t.includes('=')) continue;
    const k = t.slice(0, t.indexOf('=')).trim();
    let v = t.slice(t.indexOf('=') + 1).trim();
    if ((v.startsWith('"') && v.endsWith('"')) || (v.startsWith("'") && v.endsWith("'"))) v = v.slice(1, -1);
    env[k] = v;
  }
  return env;
}

const uvicorn = path.join(root, 'chat-backend', '.venv', 'bin', 'uvicorn');
if (process.env.CHAT_BACKEND !== '0' && existsSync(uvicorn)) {
  const fileEnv = loadEnvFile(path.join(root, 'chat-backend', '.env'));
  const backendEnv = {
    ...process.env,
    ...fileEnv,
    LLM_MOCK:
      process.env.LLM_MOCK ??
      fileEnv.LLM_MOCK ??
      (fileEnv.LLM_BASE_URL || process.env.LLM_BASE_URL ? '0' : '1'),
    ADMIN_TOKEN: process.env.ADMIN_TOKEN ?? fileEnv.ADMIN_TOKEN ?? 'dev-admin-token',
  };
  console.log('› chat backend: starting on http://127.0.0.1:8000 (set CHAT_BACKEND=0 to skip)');
  launch(uvicorn, ['app.main:app', '--host', '0.0.0.0', '--port', '8000'], {
    cwd: path.join(root, 'chat-backend'),
    env: backendEnv,
  });
}

console.log('› web: starting next dev');
// use the LOCAL pinned Next.js — never let npx fetch a random latest major
const nextBin = path.join(root, 'node_modules', '.bin', 'next');
if (!existsSync(nextBin)) {
  console.error('› node_modules is missing — run `npm install` first (then `npm run dev` again).');
  shutdown();
  process.exit(1);
}
const next = launch(nextBin, ['dev', '-H', '0.0.0.0', '-p', '3000'], { cwd: root });

function shutdown() {
  for (const c of children) {
    if (!c.killed) c.kill('SIGTERM');
  }
}
process.on('SIGINT', shutdown);
process.on('SIGTERM', shutdown);
next.on('exit', (code) => {
  shutdown();
  process.exit(code ?? 0);
});
