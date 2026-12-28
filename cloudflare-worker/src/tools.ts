import type { Config } from "./config";
import type { Env, FetchLike, SearchResult, WeatherReport } from "./types";

export class ToolError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "ToolError";
  }
}

interface CacheEntry<T> { expires: number; value: T }
const searchCache = new Map<string, CacheEntry<SearchResult[]>>();
const weatherCache = new Map<string, CacheEntry<WeatherReport>>();

function cached<T>(cache: Map<string, CacheEntry<T>>, key: string, now: number): T | null {
  const hit = cache.get(key);
  if (!hit) return null;
  if (hit.expires <= now) {
    cache.delete(key);
    return null;
  }
  return hit.value;
}

function put<T>(cache: Map<string, CacheEntry<T>>, key: string, value: T, ttl: number, now: number): void {
  // Bound the isolate-local cache so a long-lived Worker cannot grow forever.
  if (cache.size > 500) cache.clear();
  cache.set(key, { value, expires: now + ttl });
}

async function fetchTimeout(fetchImpl: FetchLike, url: string, init: RequestInit = {}, timeoutMs = 15_000): Promise<Response> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    return await fetchImpl(url, { ...init, signal: controller.signal });
  } catch {
    throw new ToolError("external service could not be reached");
  } finally {
    clearTimeout(timer);
  }
}

export function decodeHtml(value: string): string {
  const entities: Record<string, string> = { amp: "&", lt: "<", gt: ">", quot: '"', apos: "'", nbsp: " ", "#39": "'" };
  return value.replace(/&(#x[0-9a-f]+|#\d+|[a-z0-9]+);/gi, (whole, code: string) => {
    if (code.startsWith("#x") || code.startsWith("#X")) return String.fromCodePoint(Number.parseInt(code.slice(2), 16));
    if (code.startsWith("#")) return String.fromCodePoint(Number.parseInt(code.slice(1), 10));
    return entities[code.toLowerCase()] ?? whole;
  });
}

export function htmlToText(html: string, maxChars = 6000): string {
  let text = html.replace(/<(script|style|noscript|svg|header|footer|nav)\b[^>]*>[\s\S]*?<\/\1>/gi, " ");
  text = text.replace(/<br\s*\/?>|<\/p>|<\/div>|<\/li>|<\/h\d>/gi, "\n");
  text = text.replace(/<[^>]+>/g, " ");
  return decodeHtml(text).replace(/[ \t\r\f\v]+/g, " ").replace(/\n\s*\n+/g, "\n").split("\n").map((line) => line.trim()).join("\n").trim().slice(0, maxChars);
}

function attribute(tag: string, name: string): string {
  const match = new RegExp(`\\b${name}\\s*=\\s*["']([^"']*)["']`, "i").exec(tag);
  return match ? decodeHtml(match[1]) : "";
}

function ddgRedirectUrl(url: string): string {
  if (url.startsWith("//")) url = `https:${url}`;
  try {
    const parsed = new URL(url, "https://duckduckgo.com");
    const target = parsed.searchParams.get("uddg");
    return target ? decodeURIComponent(target) : parsed.toString();
  } catch {
    return url;
  }
}

/** Keyless DuckDuckGo HTML adapter; failure is reported, never replaced with guesses. */
async function searchDdg(query: string, limit: number, fetchImpl: FetchLike): Promise<SearchResult[]> {
  const url = `https://html.duckduckgo.com/html/?q=${encodeURIComponent(query)}`;
  const response = await fetchTimeout(fetchImpl, url, {
    headers: { "User-Agent": "UneekChat/1.0", Accept: "text/html" },
  });
  if (!response.ok) throw new ToolError("DuckDuckGo search unavailable");
  const html = await response.text();
  const results: SearchResult[] = [];
  // Each result link and its optional snippet are parsed without a DOM dependency.
  const linkPattern = /<a\b[^>]*class=["'][^"']*result__a[^"']*["'][^>]*>[\s\S]*?<\/a>/gi;
  for (const match of html.matchAll(linkPattern)) {
    const tag = match[0];
    const href = ddgRedirectUrl(attribute(tag.slice(0, tag.indexOf(">") + 1), "href"));
    const title = htmlToText(tag.replace(/^<a\b[^>]*>|<\/a>$/gi, ""), 500).trim();
    if (!href || !title) continue;
    const after = html.slice((match.index ?? 0) + tag.length, (match.index ?? 0) + tag.length + 5000);
    const snippetMatch = /<a\b[^>]*class=["'][^"']*result__snippet[^"']*["'][^>]*>([\s\S]*?)<\/a>|<div\b[^>]*class=["'][^"']*result__snippet[^"']*["'][^>]*>([\s\S]*?)<\/div>/i.exec(after);
    const snippet = htmlToText(snippetMatch?.[1] ?? snippetMatch?.[2] ?? "", 1000).trim();
    results.push({ title, url: href, snippet });
    if (results.length >= limit) break;
  }
  return results;
}

async function searchSearxng(query: string, limit: number, config: Config, fetchImpl: FetchLike): Promise<SearchResult[]> {
  if (!config.searxngUrl) throw new ToolError("SEARXNG_URL is not configured");
  let base: URL;
  try {
    base = new URL(config.searxngUrl);
  } catch {
    throw new ToolError("SEARXNG_URL is invalid");
  }
  if (!['http:', 'https:'].includes(base.protocol)) throw new ToolError("SEARXNG_URL must use HTTP(S)");
  const url = new URL("/search", base);
  url.searchParams.set("q", query);
  url.searchParams.set("format", "json");
  const response = await fetchTimeout(fetchImpl, url.toString(), { headers: { Accept: "application/json" } });
  if (!response.ok) throw new ToolError("SearXNG search unavailable");
  const data = await response.json() as { results?: Array<Record<string, unknown>> };
  return (data.results ?? []).slice(0, limit).map((item) => ({
    title: typeof item.title === "string" ? item.title : "",
    url: typeof item.url === "string" ? item.url : "",
    snippet: typeof item.content === "string" ? item.content : "",
  }));
}

export async function search(
  query: string,
  env: Env,
  config: Config,
  fetchImpl: FetchLike = fetch,
  maxResults?: number,
  now = Date.now(),
): Promise<SearchResult[]> {
  const limit = maxResults ?? config.searchResults;
  const key = `${config.searchProvider}:${query}:${limit}`;
  const hit = cached(searchCache, key, now);
  if (hit) return hit;
  let results: SearchResult[];
  try {
    results = config.searchProvider === "searxng"
      ? await searchSearxng(query, limit, config, fetchImpl)
      : await searchDdg(query, limit, fetchImpl);
  } catch (error) {
    if (error instanceof ToolError) throw error;
    throw new ToolError("web search unavailable");
  }
  put(searchCache, key, results, config.cacheTtlMs, now);
  return results;
}

function safePageUrl(value: string): URL {
  let url: URL;
  try {
    url = new URL(value);
  } catch {
    throw new ToolError("invalid page URL");
  }
  const host = url.hostname.toLowerCase();
  if (!['http:', 'https:'].includes(url.protocol) || host === "localhost" || host === "0.0.0.0" || host === "::1" || host.endsWith(".local") || host.startsWith("127.") || host.startsWith("10.") || host.startsWith("192.168.") || host === "169.254.169.254" || /^172\.(1[6-9]|2\d|3[01])\./.test(host)) {
    throw new ToolError("page URL is not an allowed external address");
  }
  return url;
}

export async function readPage(url: string, fetchImpl: FetchLike = fetch, maxChars = 6000): Promise<string> {
  const target = safePageUrl(url);
  const response = await fetchTimeout(fetchImpl, target.toString(), {
    headers: { "User-Agent": "UneekChat/1.0", Accept: "text/html,text/plain" },
    redirect: "follow",
  });
  if (!response.ok) throw new ToolError("page fetch failed");
  return htmlToText(await response.text(), maxChars);
}

export async function gatherSources(
  results: SearchResult[],
  env: Env,
  config: Config,
  fetchImpl: FetchLike = fetch,
  fetchPages?: number,
): Promise<{ webInfo: string; sources: Array<{ title: string; url: string }> }> {
  const count = fetchPages ?? config.fetchPages;
  const texts: string[] = [];
  const sources: Array<{ title: string; url: string }> = [];
  for (let index = 0; index < results.length; index += 1) {
    const result = results[index];
    let pageText = "";
    if (index < count && /^https?:\/\//i.test(result.url)) {
      try {
        pageText = await readPage(result.url, fetchImpl);
      } catch {
        pageText = "";
      }
    }
    const body = pageText || result.snippet;
    if (body) texts.push(`[${index + 1}] ${result.title}\n${body.slice(0, 2500)}`);
    sources.push({ title: result.title, url: result.url });
  }
  return { webInfo: texts.join("\n\n"), sources };
}

const WEATHER_CODES: Record<number, string> = {
  0: "clear sky", 1: "mainly clear", 2: "partly cloudy", 3: "overcast", 45: "fog", 48: "depositing rime fog",
  51: "light drizzle", 53: "drizzle", 55: "dense drizzle", 61: "light rain", 63: "rain", 65: "heavy rain",
  71: "light snow", 73: "snow", 75: "heavy snow", 80: "rain showers", 81: "rain showers", 82: "violent rain showers",
  95: "thunderstorm", 96: "thunderstorm with hail", 99: "thunderstorm with heavy hail",
};

export function renderWeather(report: WeatherReport): string {
  let line = `${report.place}: ${report.temperature_c}°C, ${report.weather}, wind ${report.windspeed_kmh} km/h`;
  if (report.humidity !== undefined) line += `, humidity ${report.humidity}%`;
  if (report.forecast_next) line += `. ${report.forecast_next}`;
  return line;
}

export async function weather(
  place: string,
  env: Env,
  config: Config,
  fetchImpl: FetchLike = fetch,
  now = Date.now(),
): Promise<WeatherReport> {
  const key = place.trim().toLowerCase();
  const hit = cached(weatherCache, key, now);
  if (hit) return hit;
  try {
    const geoUrl = new URL("https://geocoding-api.open-meteo.com/v1/search");
    geoUrl.searchParams.set("name", place);
    geoUrl.searchParams.set("count", "1");
    geoUrl.searchParams.set("language", "en");
    const geoResponse = await fetchTimeout(fetchImpl, geoUrl.toString(), {}, 10_000);
    if (!geoResponse.ok) throw new ToolError("weather geocoding unavailable");
    const geo = await geoResponse.json() as { results?: Array<Record<string, unknown>> };
    const location = geo.results?.[0];
    if (!location) throw new ToolError("place not found");
    const forecastUrl = new URL("https://api.open-meteo.com/v1/forecast");
    forecastUrl.searchParams.set("latitude", String(location.latitude));
    forecastUrl.searchParams.set("longitude", String(location.longitude));
    forecastUrl.searchParams.set("current", "temperature_2m,relative_humidity_2m,weather_code,wind_speed_10m");
    forecastUrl.searchParams.set("daily", "temperature_2m_max,temperature_2m_min,weather_code");
    forecastUrl.searchParams.set("forecast_days", "2");
    forecastUrl.searchParams.set("timezone", "auto");
    const forecastResponse = await fetchTimeout(fetchImpl, forecastUrl.toString(), {}, 10_000);
    if (!forecastResponse.ok) throw new ToolError("weather forecast unavailable");
    const data = await forecastResponse.json() as {
      current?: Record<string, unknown>;
      daily?: { temperature_2m_max?: number[]; temperature_2m_min?: number[] };
    };
    const current = data.current ?? {};
    const code = Number(current.weather_code ?? 0);
    const placeName = String(location.name ?? place);
    const country = String(location.country_code ?? "");
    const max = data.daily?.temperature_2m_max?.[1];
    const min = data.daily?.temperature_2m_min?.[1];
    const report: WeatherReport = {
      place: country ? `${placeName}, ${country}` : placeName,
      temperature_c: Number(current.temperature_2m ?? 0),
      windspeed_kmh: Number(current.wind_speed_10m ?? 0),
      weather: WEATHER_CODES[code] ?? `weather code ${code}`,
      humidity: current.relative_humidity_2m == null ? undefined : Number(current.relative_humidity_2m),
      forecast_next: max !== undefined && min !== undefined ? `Tomorrow: ${min}–${max}°C.` : "",
    };
    put(weatherCache, key, report, config.weatherTtlMs, now);
    return report;
  } catch (error) {
    if (error instanceof ToolError) throw error;
    throw new ToolError("weather unavailable");
  }
}
