"""SQLite storage: tutor personas (admin-editable), chat history, feedback/review queue."""
import json
import os
import sqlite3
import threading
import time
import uuid
from typing import List, Optional

from .config import settings

_lock = threading.Lock()
_conn: Optional[sqlite3.Connection] = None

SCHEMA = """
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
  mode TEXT NOT NULL,            -- 'general' | 'course'
  course_id TEXT,
  tutor_id TEXT,
  role TEXT NOT NULL,            -- 'user' | 'assistant'
  content TEXT NOT NULL,
  message_id TEXT,
  created_at REAL
);
CREATE TABLE IF NOT EXISTS feedback (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  message_id TEXT NOT NULL,
  rating TEXT NOT NULL,          -- 'up' | 'down'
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
  retrieved_json TEXT,           -- chunks used at answer time (for the review queue)
  created_at REAL
);
CREATE INDEX IF NOT EXISTS idx_hist ON chat_history (user_id, mode, course_id);
CREATE INDEX IF NOT EXISTS idx_fb ON feedback (message_id);
"""


def get_conn() -> sqlite3.Connection:
    global _conn
    if _conn is None:
        os.makedirs(os.path.dirname(settings.db_path), exist_ok=True)
        _conn = sqlite3.connect(settings.db_path, check_same_thread=False)
        _conn.row_factory = sqlite3.Row
        _conn.executescript(SCHEMA)
        _conn.commit()
    return _conn


def seed_personas(seed_path: Optional[str] = None) -> int:
    """Load seed_personas.json into tutor_personas if not already present. Returns rows seeded."""
    path = seed_path or os.path.join(os.path.dirname(__file__), "..", "seed_personas.json")
    if not os.path.exists(path):
        return 0
    data = json.load(open(path, encoding="utf-8"))
    conn = get_conn()
    n = 0
    with _lock:
        for t in data.get("tutors", []):
            exists = conn.execute("SELECT 1 FROM tutor_personas WHERE id=?", (t["id"],)).fetchone()
            if exists:
                continue
            conn.execute(
                "INSERT INTO tutor_personas (id,name,title,tone,system_prompt,voice_json,language,"
                "greeting,emoji,accent,updated_at) VALUES (?,?,?,?,?,?,?,?,?,?,?)",
                (
                    t["id"],
                    t.get("name", t["id"]),
                    t.get("title", ""),
                    t.get("tone", ""),
                    t.get("system_prompt", ""),
                    json.dumps(t.get("voice", {})),
                    t.get("language", "English"),
                    t.get("greeting", ""),
                    t.get("emoji", "✨"),
                    t.get("accent", "#4F46E5"),
                    time.time(),
                ),
            )
            n += 1
        conn.commit()
    return n


def get_persona(tutor_id: str) -> Optional[dict]:
    conn = get_conn()
    row = conn.execute("SELECT * FROM tutor_personas WHERE id=?", (tutor_id,)).fetchone()
    return _persona_row(row) if row else None


def list_personas() -> List[dict]:
    conn = get_conn()
    rows = conn.execute("SELECT * FROM tutor_personas ORDER BY name").fetchall()
    return [_persona_row(r) for r in rows]


def _persona_row(row: sqlite3.Row) -> dict:
    d = dict(row)
    try:
        d["voice"] = json.loads(d.pop("voice_json") or "{}")
    except json.JSONDecodeError:
        d["voice"] = {}
    return d


def update_persona(tutor_id: str, fields: dict) -> bool:
    """Admin edit: name, title, tone, system_prompt, language, greeting."""
    allowed = {"name", "title", "tone", "system_prompt", "language", "greeting"}
    sets, vals = [], []
    for k, v in fields.items():
        if k in allowed:
            sets.append(f"{k}=?")
            vals.append(v)
    if not sets:
        return False
    vals.append(time.time())
    vals.append(tutor_id)
    conn = get_conn()
    with _lock:
        cur = conn.execute(f"UPDATE tutor_personas SET {', '.join(sets)}, updated_at=? WHERE id=?", vals)
        conn.commit()
    return cur.rowcount > 0


def log_message(message_id: str, user_id: str, mode: str, course_id: Optional[str], tutor_id: Optional[str],
                question: str, answer: str, retrieved: list) -> None:
    conn = get_conn()
    with _lock:
        conn.execute(
            "INSERT OR REPLACE INTO message_log (message_id,user_id,mode,course_id,tutor_id,question,answer,"
            "retrieved_json,created_at) VALUES (?,?,?,?,?,?,?,?,?)",
            (message_id, user_id, mode, course_id, tutor_id, question, answer, json.dumps(retrieved), time.time()),
        )
        conn.commit()


def add_history(user_id: str, mode: str, course_id: Optional[str], tutor_id: Optional[str],
                role: str, content: str, message_id: Optional[str] = None) -> None:
    conn = get_conn()
    with _lock:
        conn.execute(
            "INSERT INTO chat_history (user_id,mode,course_id,tutor_id,role,content,message_id,created_at)"
            " VALUES (?,?,?,?,?,?,?,?)",
            (user_id, mode, course_id, tutor_id, role, content, message_id, time.time()),
        )
        conn.commit()


def get_history(user_id: str, mode: str, course_id: Optional[str], limit: int = 40) -> List[dict]:
    conn = get_conn()
    q = "SELECT role, content, message_id, created_at FROM chat_history WHERE user_id=? AND mode=?"
    args: list = [user_id, mode]
    if course_id:
        q += " AND course_id=?"
        args.append(course_id)
    q += " ORDER BY id DESC LIMIT ?"
    args.append(limit)
    rows = conn.execute(q, args).fetchall()
    return [dict(r) for r in reversed(rows)]


def new_message_id() -> str:
    return uuid.uuid4().hex[:16]


def save_feedback(message_id: str, rating: str, comment: Optional[str]) -> bool:
    conn = get_conn()
    with _lock:
        conn.execute(
            "INSERT INTO feedback (message_id,rating,comment,created_at) VALUES (?,?,?,?)",
            (message_id, rating, comment, time.time()),
        )
        conn.commit()
    return True


def review_queue() -> List[dict]:
    """Thumbs-down answers joined with the question + retrieved chunks that produced them."""
    conn = get_conn()
    rows = conn.execute(
        "SELECT f.message_id, f.rating, f.comment, f.created_at, m.question, m.answer, m.retrieved_json,"
        " m.mode, m.course_id, m.tutor_id"
        " FROM feedback f LEFT JOIN message_log m ON m.message_id = f.message_id"
        " WHERE f.rating='down' ORDER BY f.created_at DESC LIMIT 200"
    ).fetchall()
    out = []
    for r in rows:
        d = dict(r)
        try:
            d["retrieved"] = json.loads(d.pop("retrieved_json") or "[]")
        except json.JSONDecodeError:
            d["retrieved"] = []
        out.append(d)
    return out
