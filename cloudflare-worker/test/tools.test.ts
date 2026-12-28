import { describe, expect, it } from "vitest";
import { getConfig } from "../src/config";
import { gatherSources, htmlToText, search, weather } from "../src/tools";
import { makeHarness } from "./helpers";

describe("keyless tools", () => {
  it("converts HTML to readable text", () => {
    expect(htmlToText("<style>x</style><h1>Hello</h1><p>A &amp; B</p><script>bad()</script>")).toBe("Hello\nA & B");
  });

  it("reads Open-Meteo geocoding and forecast responses", async () => {
    const h = makeHarness();
    const fetchMock = async (input: RequestInfo | URL) => {
      const url = String(input);
      if (url.includes("geocoding-api")) return Response.json({ results: [{ name: "Lagos", country_code: "NG", latitude: 6.5, longitude: 3.4 }] });
      return Response.json({ current: { temperature_2m: 31, relative_humidity_2m: 70, weather_code: 2, wind_speed_10m: 12 }, daily: { temperature_2m_max: [30, 32], temperature_2m_min: [24, 25] } });
    };
    const report = await weather("Lagos", h.env, getConfig(h.env), fetchMock);
    expect(report.place).toBe("Lagos, NG");
    expect(report.temperature_c).toBe(31);
    expect(report.forecast_next).toContain("Tomorrow");
  });

  it("parses DuckDuckGo results and gathers source snippets", async () => {
    const h = makeHarness();
    const html = `<div class="result"><a class="result__a" href="https://example.com/story">Example story</a><a class="result__snippet">A useful snippet</a></div>`;
    const fetchMock = async () => new Response(html, { status: 200, headers: { "Content-Type": "text/html" } });
    const results = await search("example", h.env, getConfig(h.env), fetchMock);
    expect(results[0]).toMatchObject({ title: "Example story", url: "https://example.com/story", snippet: "A useful snippet" });
    const gathered = await gatherSources(results, h.env, getConfig(h.env), fetchMock, 0);
    expect(gathered.webInfo).toContain("A useful snippet");
    expect(gathered.sources[0].url).toBe("https://example.com/story");
  });
});
