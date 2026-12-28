-- Used only when LOCAL_VECTORS=1 is explicitly set for local development.
-- Production course retrieval uses the Vectorize binding instead.
CREATE TABLE IF NOT EXISTS local_vectors (
  id TEXT PRIMARY KEY,
  course_id TEXT NOT NULL,
  lesson_title TEXT NOT NULL,
  chunk_index INTEGER NOT NULL,
  values_json TEXT NOT NULL,
  created_at REAL NOT NULL
);
CREATE INDEX IF NOT EXISTS idx_local_vectors_course ON local_vectors(course_id);
