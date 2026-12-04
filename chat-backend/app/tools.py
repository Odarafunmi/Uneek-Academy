"""External tools: web search (swappable), page reading, weather. All keyless.

- SEARCH_PROVIDER=ddg     -> duckduckgo-search library (no key)
- SEARCH_PROVIDER=searxng -> self-hosted SearXNG instance (SEARXNG_URL) — swap-point for later
Weather uses Open-Meteo (geocoding + forecast), no key needed.
Search and weather results are cached for CACHE_TTL_S / WEATHER_TTL_S minutes.
If search fails, callers must say live info is unavailable — never guess.
"""
import logging
import re
import time
from dataclasses import dataclass, field
from typing import Dict, List, Optional, Tuple
from html import unescape

import httpx

from .config import settings

log = logging.getLogger("chat.tools")


class ToolError(RuntimeError):
    pass


# ----------------------------- TTL cache -----------------------------

@dataclass
class _TTLCache:
    ttl_s: int
    _store: Dict[str, Tuple[float, object]] = field(default_factory=dict)

    def get(self, key: str) -> Optional[object]:
        hit = self._store.get(key)
        if not hit:
            return None
        ts, val = hit
        if time.time() - ts > self.ttl_s:
            self._store.pop(key, None)
            return None
        return val

    def set(self, key: str, val: object) -> None:
        self._store[key] = (time.time(), val)


_search_cache = _TTLCache(settings.cache_ttl_s)
_weather_cache = _TTLCache(settings.weather_ttl_s)


# ----------------------------- search -----------------------------

@dataclass
class SearchResult:
    title: str
    url: str
    snippet: str = ""


def search(query: str, max_results: Optional[int] = None) -> List[SearchResult]:
    """Swappable web search. Raises ToolError when the provider is unreachable."""
    n = max_results or settings.search_results
    key = f"{query}::{n}"
    cached = _search_cache.get(key)
    if cached is not None:
        return cached  # type: ignore[return-value]
    provider = settings.search_provider.lower()
    try:
        if provider == "searxng":
            results = _search_searxng(query, n)
        else:
            results = _search_ddg(query, n)
    except Exception as e:  # noqa: BLE001
        raise ToolError(f"web search unavailable: {e}") from e
    _search_cache.set(key, results)
    return results


def _search_ddg(query: str, n: int) -> List[SearchResult]:
    # imported lazily so the backend boots even without the package installed
    try:
        from ddgs import DDGS  # type: ignore  (new package name)
    except ImportError:
        from duckduckgo_search import DDGS  # type: ignore  (legacy name)

    out: List[SearchResult] = []
    with DDGS() as ddgs:
        for r in ddgs.text(query, max_results=n):
            out.append(
                SearchResult(
                    title=r.get("title") or r.get("href") or "",
                    url=r.get("href") or r.get("link") or "",
                    snippet=r.get("body") or r.get("snippet") or "",
                )
            )
    return out


def _search_searxng(query: str, n: int) -> List[SearchResult]:
    r = httpx.get(
        f"{settings.searxng_url.rstrip('/')}/search",
        params={"q": query, "format": "json"},
        timeout=15,
    )
    r.raise_for_status()
    data = r.json()
    return [
        SearchResult(title=x.get("title", ""), url=x.get("url", ""), snippet=x.get("content", ""))
        for x in data.get("results", [])[:n]
    ]


def read_page(url: str, max_chars: int = 6000) -> str:
    """Fetch a page and return plain text (best effort). Raises ToolError on failure."""
    try:
        r = httpx.get(url, timeout=15, follow_redirects=True, headers={"User-Agent": "UneekChat/1.0"})
        r.raise_for_status()
    except Exception as e:  # noqa: BLE001
        raise ToolError(f"page fetch failed: {e}") from e
    return html_to_text(r.text, max_chars=max_chars)


def html_to_text(html: str, max_chars: int = 6000) -> str:
    """Dependency-free HTML → readable text: drop script/style/tags, collapse whitespace."""
    h = re.sub(r"(?is)<(script|style|noscript|svg|header|footer|nav)[^>]*>.*?</\1>", " ", html)
    h = re.sub(r"(?is)<br\s*/?>|</p>|</div>|</li>|</h\d>", "\n", h)
    h = re.sub(r"(?s)<[^>]+>", " ", h)
    h = unescape(h)
    h = re.sub(r"[ \t\r\f\v]+", " ", h)
    h = re.sub(r"\n\s*\n+", "\n", h)
    return h.strip()[:max_chars]


def gather_sources(results: List[SearchResult], fetch_pages: Optional[int] = None) -> Tuple[str, List[dict]]:
    """Turn search results into grounding text + source list. Reads full pages where useful."""
    fp = settings.fetch_pages if fetch_pages is None else fetch_pages
    texts: List[str] = []
    sources: List[dict] = []
    for i, r in enumerate(results):
        page_text = ""
        if i < fp and r.url.startswith("http"):
            try:
                page_text = read_page(r.url)
            except ToolError:
                page_text = ""  # fall back to the snippet
        body = page_text or r.snippet
        if body:
            texts.append(f"[{i + 1}] {r.title}\n{body[:2500]}")
        sources.append({"title": r.title, "url": r.url})
    return "\n\n".join(texts), sources


# ----------------------------- weather -----------------------------

_WX_CODES = {
    0: "clear sky", 1: "mainly clear", 2: "partly cloudy", 3: "overcast",
    45: "fog", 48: "depositing rime fog", 51: "light drizzle", 53: "drizzle",
    55: "dense drizzle", 61: "light rain", 63: "rain", 65: "heavy rain",
    71: "light snow", 73: "snow", 75: "heavy snow", 80: "rain showers",
    81: "rain showers", 82: "violent rain showers", 95: "thunderstorm",
    96: "thunderstorm with hail", 99: "thunderstorm with heavy hail",
}


@dataclass
class WeatherReport:
    place: str
    temperature_c: float
    windspeed_kmh: float
    weather: str
    humidity: Optional[float] = None
    forecast_next: str = ""

    def render(self) -> str:
        line = (
            f"{self.place}: {self.temperature_c}°C, {self.weather}, "
            f"wind {self.windspeed_kmh} km/h"
        )
        if self.humidity is not None:
            line += f", humidity {self.humidity}%"
        if self.forecast_next:
            line += f". {self.forecast_next}"
        return line


def weather(place: str) -> WeatherReport:
    """Live weather via Open-Meteo (geocoding + forecast). Raises ToolError on failure."""
    key = place.strip().lower()
    cached = _weather_cache.get(key)
    if cached is not None:
        return cached  # type: ignore[return-value]
    try:
        geo = httpx.get(
            "https://geocoding-api.open-meteo.com/v1/search",
            params={"name": place, "count": 1, "language": "en"},
            timeout=10,
        )
        geo.raise_for_status()
        hits = geo.json().get("results") or []
        if not hits:
            raise ToolError(f"place not found: {place}")
        loc = hits[0]
        fc = httpx.get(
            "https://api.open-meteo.com/v1/forecast",
            params={
                "latitude": loc["latitude"],
                "longitude": loc["longitude"],
                "current": "temperature_2m,relative_humidity_2m,weather_code,wind_speed_10m",
                "daily": "temperature_2m_max,temperature_2m_min,weather_code",
                "forecast_days": 2,
                "timezone": "auto",
            },
            timeout=10,
        )
        fc.raise_for_status()
        data = fc.json()
        cur = data.get("current", {})
        code = cur.get("weather_code", 0)
        place_name = loc.get("name", place)
        country = loc.get("country_code", "")
        label = f"{place_name}, {country}" if country else place_name
        forecast_next = ""
        daily = data.get("daily", {})
        try:
            tmax = daily["temperature_2m_max"][1]
            tmin = daily["temperature_2m_min"][1]
            forecast_next = f"Tomorrow: {tmin}–{tmax}°C."
        except (KeyError, IndexError, TypeError):
            pass
        report = WeatherReport(
            place=label,
            temperature_c=float(cur.get("temperature_2m", 0.0)),
            windspeed_kmh=float(cur.get("wind_speed_10m", 0.0)),
            weather=_WX_CODES.get(int(code), f"weather code {code}"),
            humidity=cur.get("relative_humidity_2m"),
            forecast_next=forecast_next,
        )
    except ToolError:
        raise
    except Exception as e:  # noqa: BLE001
        raise ToolError(f"weather unavailable: {e}") from e
    _weather_cache.set(key, report)
    return report
