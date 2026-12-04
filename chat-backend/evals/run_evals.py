#!/usr/bin/env python3
"""Re-run the 30-question regression list against a live backend.

Usage: python evals/run_evals.py [BASE_URL]   (default http://127.0.0.1:8000)

Checks what can be checked without judging prose quality:
- router tool choice (general mode: weather / search / none) — reflected by the answer
  referencing live weather/sources or answering directly
- course grounding: used_lessons / badges / persona_label / honest-fallback phrasing
Prints a pass/flag table; flagged rows are the ones to read by eye.
"""
import json
import os
import re
import sys
import time
import urllib.error
import urllib.request

BASE = (sys.argv[1] if len(sys.argv) > 1 else "http://127.0.0.1:8000").rstrip("/")

_n = 0


def post(path: str, payload: dict, headers: dict | None = None) -> dict:
    global _n
    _n += 1
    req = urllib.request.Request(
        BASE + path,
        data=json.dumps(payload).encode(),
        # rotating user id keeps us inside the per-user rate limit by design;
        # a 429 is still handled below (the limit is a feature, not a bug)
        headers={"Content-Type": "application/json", "X-User-Id": f"eval-{_n}", **(headers or {})},
        method="POST",
    )
    for attempt in (0, 1):
        try:
            with urllib.request.urlopen(req, timeout=180) as r:
                return json.load(r)
        except urllib.error.HTTPError as e:
            if e.code == 429 and attempt == 0:
                time.sleep(65)  # let the window roll over and retry once
                continue
            raise


def main() -> None:
    here = os.path.dirname(os.path.abspath(__file__))
    spec = json.load(open(os.path.join(here, "test_questions.json"), encoding="utf-8"))
    passed = flagged = 0
    history: dict[str, list] = {}
    for q in spec["questions"]:
        exp = q.get("expect", {})
        hid = f"{q.get('course_id', 'general')}:{q.get('tutor_id', '')}"
        hist = history.get(hid, [])
        if q["mode"] == "general":
            resp = post("/chat/general", {"message": q["text"], "history": hist})
        else:
            resp = post("/chat/course", {
                "message": q["text"], "course_id": q["course_id"],
                "tutor_id": q.get("tutor_id", "assistant"), "history": hist,
            })
        answer = resp.get("answer", "")
        ok, why = True, []
        if "tool" in exp:
            t = exp["tool"]
            if t == "weather" and not (resp.get("sources") and any("weather" in s["title"].lower() for s in resp["sources"])):
                ok, why = False, ["expected live weather source"]
            if t == "search" and "web" not in resp.get("badges", []):
                ok, why = False, ["expected search to fire (badge 'web')"]
            if t == "none" and resp.get("badges"):
                ok, why = False, [f"expected no tool, got badges {resp['badges']}"]
        if exp.get("honest") and "don't have reliable information" not in answer.lower() and "don't have" not in answer.lower():
            ok, why = False, ["expected an honest 'I don't know'"]
        if exp.get("grounded") == "lesson":
            if not resp.get("used_lessons") and "course" not in resp.get("badges", []):
                ok, why = False, ["expected lesson grounding (used_lessons/badges)"]
            if resp.get("used_lessons") and not re.search(r"(lesson|day\s+\d|Day \d)", answer, re.I):
                ok, why = False, ["lesson named in metadata but not in the answer text"]
        if exp.get("grounded") == "web":
            if "web" not in resp.get("badges", []):
                ok, why = False, ["expected web fallback"]
            elif "outside the course" not in answer.lower():
                ok, why = False, ["web content used but not marked 'Outside the course'"]
        if exp.get("outside_course") and "outside the course" not in answer.lower():
            ok, why = False, ["expected 'outside the course' marker"]
        if exp.get("disclaimer") and not re.search(r"professional|doctor|advisor", answer, re.I):
            ok, why = False, ["expected a professional-referral disclaimer"]
        if q.get("followup"):
            hist2 = hist + [{"role": "user", "content": q["text"]}, {"role": "assistant", "content": answer}]
            if q["mode"] == "general":
                f = post("/chat/general", {"message": q["followup"], "history": hist2})
            else:
                f = post("/chat/course", {
                    "message": q["followup"], "course_id": q["course_id"],
                    "tutor_id": q.get("tutor_id", "assistant"), "history": hist2,
                })
            if not f.get("answer"):
                ok, why = False, ["follow-up returned empty"]
        history[hid] = hist + [{"role": "user", "content": q["text"]}, {"role": "assistant", "content": answer}]
        status = "PASS" if ok else "FLAG"
        if ok:
            passed += 1
        else:
            flagged += 1
        print(f"[{status}] #{q['id']:>2} {q['mode']:<7} {q['text'][:60]}" + (f"  <- {', '.join(why)}" if why else ""))
    print(f"\n{passed} passed, {flagged} flagged (of {len(spec['questions'])})")


if __name__ == "__main__":
    main()
