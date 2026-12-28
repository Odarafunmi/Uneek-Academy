import { describe, expect, it } from "vitest";

import { jsonInit, makeHarness, responseJson } from "./helpers";

const completion = (text: string) => Response.json({ choices: [{ message: { content: text } }] });

function liveEnv() {
  return {
    LLM_MOCK: "0",
    LLM_CONFIGURED: "1",
    LLM_BASE_URL: "https://gemini.test/v1beta/openai",
    LLM_MODEL: "gemini-test",
    LLM_API_KEY: "gemini-secret",
    LLM_FALLBACK_BASE_URL: "https://groq.test/openai/v1",
    LLM_FALLBACK_MODEL: "groq-test",
    LLM_FALLBACK_API_KEY: "groq-secret",
    LLM_RETRIES: "0",
  };
}

describe("route-level provider and tool provenance", () => {
  it("labels a successful primary response as live, not demo", async () => {
    const h = makeHarness(liveEnv());
    const fetchMock = async (_input: RequestInfo | URL, init?: RequestInit) => {
      const body = JSON.parse(String(init?.body));
      const system = body.messages?.[0]?.content ?? "";
      return completion(system.includes("routing classifier") ? '{"tool":"none"}' : "A live primary answer");
    };
    const response = await h.call("/chat/general", jsonInit("POST", { message: "Give me study advice" }), { fetch: fetchMock });
    const body = await responseJson<{ answer: string; offline_demo: boolean }>(response);
    expect(response.status).toBe(200);
    expect(body).toMatchObject({ answer: "A live primary answer", offline_demo: false });
  });

  it("fails over from primary to fallback for both router and final answer", async () => {
    const h = makeHarness(liveEnv());
    const urls: string[] = [];
    const fetchMock = async (input: RequestInfo | URL, init?: RequestInit) => {
      const url = String(input);
      urls.push(url);
      if (url.includes("gemini.test")) return new Response("primary down", { status: 503 });
      const body = JSON.parse(String(init?.body));
      const system = body.messages?.[0]?.content ?? "";
      return completion(system.includes("routing classifier") ? '{"tool":"none"}' : "A live fallback answer");
    };
    const response = await h.call("/chat/general", jsonInit("POST", { message: "Give me study advice" }), { fetch: fetchMock });
    const body = await responseJson<{ answer: string; offline_demo: boolean }>(response);
    expect(body).toMatchObject({ answer: "A live fallback answer", offline_demo: false });
    expect(urls.filter((url) => url.includes("groq.test"))).toHaveLength(2);
  });

  it("routes weather to Open-Meteo and returns a web source badge", async () => {
    const h = makeHarness();
    const fetchMock = async (input: RequestInfo | URL) => {
      const url = String(input);
      if (url.includes("geocoding-api")) return Response.json({ results: [{ name: "Lagos", country_code: "NG", latitude: 6.5, longitude: 3.4 }] });
      if (url.includes("api.open-meteo")) return Response.json({ current: { temperature_2m: 30, relative_humidity_2m: 65, weather_code: 1, wind_speed_10m: 8 }, daily: { temperature_2m_max: [31, 32], temperature_2m_min: [23, 24] } });
      throw new Error(`unexpected fetch ${url}`);
    };
    const response = await h.call("/chat/general", jsonInit("POST", { message: "What is the weather in Lagos?" }), { fetch: fetchMock });
    const body = await responseJson<{ sources: Array<{ title: string }>; badges: string[]; answer: string; offline_demo: boolean }>(response);
    expect(response.status).toBe(200);
    expect(body.badges).toContain("web");
    expect(body.sources[0].title).toContain("weather");
    expect(body.answer).toContain("30°C");
    expect(body.offline_demo).toBe(true); // demo wording, despite real weather data
  });

  it("routes current questions to search and labels course web fallback", async () => {
    const h = makeHarness();
    const html = `<a class="result__a" href="https://example.com/current">Current story</a><a class="result__snippet">Verified current details</a>`;
    const fetchMock = async () => new Response(html, { status: 200 });
    const general = await h.call("/chat/general", jsonInit("POST", { message: "latest news today" }), { fetch: fetchMock });
    const generalBody = await responseJson<{ badges: string[]; sources: unknown[] }>(general);
    expect(generalBody.badges).toContain("web");
    expect(generalBody.sources).toHaveLength(1);

    const course = await h.call("/chat/course", jsonInit("POST", { message: "latest course-unrelated news", course_id: "empty", tutor_id: "assistant" }), { fetch: fetchMock });
    const courseBody = await responseJson<{ badges: string[]; answer: string }>(course);
    expect(courseBody.badges).toContain("web");
    expect(courseBody.answer.toLowerCase()).toContain("outside the course");
  });
});
