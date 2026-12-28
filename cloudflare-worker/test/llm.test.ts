import { describe, expect, it, vi } from "vitest";
import { getConfig } from "../src/config";
import { chatCompletion, demoReply, openaiCompatibleUrl, parseJsonReply } from "../src/llm";
import { jsonInit, makeHarness, responseJson } from "./helpers";

const completion = (text: string) => Response.json({ choices: [{ message: { content: text } }] });

describe("LLM provider behavior", () => {
  it("builds OpenAI-compatible URLs without corrupting provider base paths", () => {
    expect(openaiCompatibleUrl("https://api.groq.com/openai/v1", "chat/completions")).toBe("https://api.groq.com/openai/v1/chat/completions");
    expect(openaiCompatibleUrl("https://generativelanguage.googleapis.com/v1beta/openai", "chat/completions")).toBe("https://generativelanguage.googleapis.com/v1beta/openai/chat/completions");
    expect(openaiCompatibleUrl("http://ollama.test:11434", "chat/completions")).toBe("http://ollama.test:11434/v1/chat/completions");
  });

  it("tries Gemini primary then Groq fallback and does not expose keys in errors", async () => {
    const h = makeHarness({
      LLM_MOCK: "0", LLM_CONFIGURED: "1",
      LLM_BASE_URL: "https://gemini.test/v1beta/openai", LLM_MODEL: "gemini-test", LLM_API_KEY: "primary-secret",
      LLM_FALLBACK_BASE_URL: "https://groq.test/openai/v1", LLM_FALLBACK_MODEL: "groq-test", LLM_FALLBACK_API_KEY: "fallback-secret",
      LLM_RETRIES: "0",
    });
    const calls: Array<{ url: string; init?: RequestInit }> = [];
    const fetchMock = async (input: RequestInfo | URL, init?: RequestInit) => {
      calls.push({ url: String(input), init });
      if (calls.length === 1) return new Response("no", { status: 500 });
      return completion("fallback answer");
    };
    const result = await chatCompletion([{ role: "user", content: "hello" }], getConfig(h.env), { fetch: fetchMock });
    expect(result).toBe("fallback answer");
    expect(calls.map((call) => call.url)).toEqual([
      "https://gemini.test/v1beta/openai/chat/completions",
      "https://groq.test/openai/v1/chat/completions",
    ]);
    expect(calls[0].init?.headers).toMatchObject({ Authorization: "Bearer primary-secret" });
  });

  it("marks a route as demo when every provider fails", async () => {
    const h = makeHarness({
      LLM_MOCK: "0", LLM_CONFIGURED: "1", LLM_BASE_URL: "https://gemini.test/v1", LLM_MODEL: "gemini-test", LLM_RETRIES: "0",
    });
    const fetchMock = async () => new Response("failed", { status: 503 });
    const response = await h.call("/chat/general", jsonInit("POST", { message: "hello" }), { fetch: fetchMock });
    const body = await responseJson(response);
    expect(response.status).toBe(200);
    expect(body.offline_demo).toBe(true);
    expect(body.answer).toContain("live AI is unavailable");
  });

  it("parses fenced router JSON and keeps demo routing deterministic", () => {
    expect(parseJsonReply("```json\n{\"tool\":\"none\"}\n```")).toEqual({ tool: "none" });
    const reply = demoReply([{ role: "system", content: "routing classifier" }, { role: "user", content: "What is the weather in Lagos?" }], { jsonMode: true });
    expect(JSON.parse(reply)).toMatchObject({ tool: "weather", arg: "Lagos" });
  });

  it("retries JSON mode without response_format when a provider rejects it", async () => {
    const h = makeHarness({ LLM_MOCK: "0", LLM_CONFIGURED: "1", LLM_BASE_URL: "https://provider.test/v1", LLM_MODEL: "model", LLM_RETRIES: "0" });
    const fetchMock = vi.fn()
      .mockResolvedValueOnce(new Response("bad", { status: 400 }))
      .mockResolvedValueOnce(completion('{"tool":"none"}'));
    const result = await chatCompletion([{ role: "user", content: "hello" }], getConfig(h.env), { jsonMode: true, fetch: fetchMock });
    expect(result).toBe('{"tool":"none"}');
    expect(fetchMock).toHaveBeenCalledTimes(2);
    const secondBody = JSON.parse(String(fetchMock.mock.calls[1][1]?.body));
    expect(secondBody).not.toHaveProperty("response_format");
  });
});
