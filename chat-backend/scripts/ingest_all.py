#!/usr/bin/env python3
"""Ingest exported lesson units into the vector store.

1) npx tsx scripts/export-course-content.ts     (from the app root)
2) python chat-backend/scripts/ingest_all.py    (this script)

Or ingest through the API: POST /ingest with an ADMIN_TOKEN.
"""
import json
import os
import sys

sys.path.insert(0, os.path.join(os.path.dirname(__file__), ".."))

from app import rag  # noqa: E402


def main() -> None:
    path = os.path.join(os.path.dirname(__file__), "..", "data", "course_content.json")
    if not os.path.exists(path):
        print(f"not found: {path}\nrun first: npx tsx scripts/export-course-content.ts")
        sys.exit(1)
    data = json.load(open(path, encoding="utf-8"))
    total = 0
    for u in data.get("units", []):
        n = rag.ingest_lesson(u["course_id"], u["lesson_title"], u["text"], source_url=u.get("source_url"))
        total += n
    print(f"ingested {len(data.get('units', []))} units / {total} chunks")


if __name__ == "__main__":
    main()
