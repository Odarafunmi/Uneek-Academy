"""Simple per-user token bucket rate limiter (in-process)."""
import threading
import time
from collections import defaultdict, deque
from typing import Deque, Dict

from .config import settings

_lock = threading.Lock()
_hits: Dict[str, Deque[float]] = defaultdict(deque)


def allow(user_id: str) -> bool:
    """True if the user is under the per-minute limit."""
    now = time.time()
    window = 60.0
    with _lock:
        q = _hits[user_id]
        while q and now - q[0] > window:
            q.popleft()
        if len(q) >= settings.rate_limit_per_min:
            return False
        q.append(now)
        return True
