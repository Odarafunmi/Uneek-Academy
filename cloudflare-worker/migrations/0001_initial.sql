-- Uneek Academy chat Worker: relational data and canonical chunk text live in D1.
CREATE TABLE IF NOT EXISTS tutor_personas (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  title TEXT,
  tone TEXT,
  system_prompt TEXT NOT NULL,
  voice_json TEXT,
  language TEXT,
  greeting TEXT,
  emoji TEXT,
  accent TEXT,
  updated_at REAL
);

CREATE TABLE IF NOT EXISTS chat_history (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  user_id TEXT NOT NULL,
  mode TEXT NOT NULL,
  course_id TEXT,
  tutor_id TEXT,
  role TEXT NOT NULL,
  content TEXT NOT NULL,
  message_id TEXT,
  created_at REAL
);

CREATE TABLE IF NOT EXISTS feedback (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  message_id TEXT NOT NULL,
  rating TEXT NOT NULL,
  comment TEXT,
  created_at REAL
);

CREATE TABLE IF NOT EXISTS message_log (
  message_id TEXT PRIMARY KEY,
  user_id TEXT,
  mode TEXT,
  course_id TEXT,
  tutor_id TEXT,
  question TEXT,
  answer TEXT,
  retrieved_json TEXT,
  created_at REAL
);

-- Vectorize contains only the embedding and small metadata. This table is the
-- source of truth for chunk text, lesson names, and source URLs.
CREATE TABLE IF NOT EXISTS course_chunks (
  id TEXT PRIMARY KEY,
  course_id TEXT NOT NULL,
  lesson_title TEXT NOT NULL,
  chunk_index INTEGER NOT NULL,
  text TEXT NOT NULL,
  source_url TEXT,
  embedding_model TEXT NOT NULL,
  created_at REAL NOT NULL,
  UNIQUE(course_id, lesson_title, chunk_index)
);

CREATE TABLE IF NOT EXISTS app_meta (
  key TEXT PRIMARY KEY,
  value TEXT NOT NULL,
  updated_at REAL NOT NULL
);

-- One row per identity and fixed one-minute window. The upsert is atomic in D1.
CREATE TABLE IF NOT EXISTS rate_limits (
  identity TEXT NOT NULL,
  window_start INTEGER NOT NULL,
  count INTEGER NOT NULL,
  PRIMARY KEY(identity, window_start)
);

CREATE INDEX IF NOT EXISTS idx_hist ON chat_history(user_id, mode, course_id);
CREATE INDEX IF NOT EXISTS idx_fb ON feedback(message_id);
CREATE INDEX IF NOT EXISTS idx_chunks_course ON course_chunks(course_id);
CREATE INDEX IF NOT EXISTS idx_chunks_lesson ON course_chunks(course_id, lesson_title);
CREATE INDEX IF NOT EXISTS idx_rate_window ON rate_limits(window_start);
