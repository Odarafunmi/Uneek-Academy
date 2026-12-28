import type { Config } from "./config";
import type { FetchLike, HistoryMessage } from "./types";

export class LLMError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "LLMError";
  }
}

export function openaiCompatibleUrl(baseUrl: string, endpoint: string): string {
  let base = baseUrl.trim().replace(/\/$/, "");
  if (!base) throw new LLMError("LLM base URL is not configured");
  if (base.endsWith("/chat/completions") || base.endsWith("/embeddings")) base = base.slice(0, base.lastIndexOf("/"));
  if (!base.endsWith("/v1") && !base.endsWith("/openai")) base += "/v1";
  return `${base}/${endpoint.replace(/^\//, "")}`;
}

interface LlmMessage {
  role: string;
  content: string;
}

async function responseText(response: Response): Promise<string> {
  const data = await response.json() as { choices?: Array<{ message?: { content?: unknown } }> };
  const text = data.choices?.[0]?.message?.content;
  if (typeof text !== "string" || !text.trim()) throw new LLMError("empty completion");
  return text.trim();
}

/** Try primary then fallback, with retries and no credential/response-body logging. */
export async function chatCompletion(
  messages: LlmMessage[],
  config: Config,
  options: { temperature?: number; jsonMode?: boolean; maxTokens?: number; fetch?: FetchLike } = {},
): Promise<string> {
  const fetchImpl = options.fetch ?? fetch;
  if (config.llmMock) return demoReply(messages, { jsonMode: options.jsonMode ?? false });
  if (!config.providers.length) throw new LLMError("No LLM provider is configured");
  for (const provider of config.providers) {
    const body: Record<string, unknown> = {
      model: provider.model,
      messages,
      temperature: options.temperature ?? config.llmTemperature,
      max_tokens: options.maxTokens ?? 1200,
    };
    if (options.jsonMode) body.response_format = { type: "json_object" };
    for (let attempt = 0; attempt <= config.llmRetries; attempt += 1) {
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), config.llmTimeoutMs);
      try {
        const response = await fetchImpl(openaiCompatibleUrl(provider.baseUrl, "chat/completions"), {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            ...(provider.apiKey ? { Authorization: `Bearer ${provider.apiKey}` } : {}),
          },
          body: JSON.stringify(body),
          signal: controller.signal,
        });
        if (response.status === 400 && options.jsonMode && body.response_format) {
          delete body.response_format;
          const retry = await fetchImpl(openaiCompatibleUrl(provider.baseUrl, "chat/completions"), {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              ...(provider.apiKey ? { Authorization: `Bearer ${provider.apiKey}` } : {}),
            },
            body: JSON.stringify(body),
            signal: controller.signal,
          });
          if (retry.ok) return await responseText(retry);
        } else if (response.ok) {
          return await responseText(response);
        }
      } catch {
        // Retry below. Do not include provider bodies or headers in errors/logs.
      } finally {
        clearTimeout(timer);
      }
      if (attempt < config.llmRetries) await new Promise((resolve) => setTimeout(resolve, 600 * (attempt + 1)));
    }
  }
  throw new LLMError(`LLM call failed for all ${config.providers.length} configured provider(s)`);
}

export function parseJsonReply(text: string): Record<string, unknown> | null {
  const trimmed = text.trim();
  const match = /\{[^{}]*\}/s.exec(trimmed);
  if (!match) return null;
  try {
    const value = JSON.parse(match[0]) as unknown;
    return value && typeof value === "object" && !Array.isArray(value) ? value as Record<string, unknown> : null;
  } catch {
    try {
      const value = JSON.parse(trimmed) as unknown;
      return value && typeof value === "object" && !Array.isArray(value) ? value as Record<string, unknown> : null;
    } catch {
      return null;
    }
  }
}

export const DEMO_FOOTER = "(Demo answer — no live AI provider was used.)";
export const DEMO_FOOTER_DOWN = "(The live AI is unavailable right now — this is a built-in demo answer. Try again in a moment.)";

const STOP = new Set(
  "a an the and or but if of to in on at for with is are was were be been do does did have has had i you we they he she it my your our their this that these those what how why when where who which can could should would will about from into over than then them his her its me us say said ask asking want need like get got make made please also very just any some more most out up down one two three four five six seven eight nine ten twenty thirty hundred first second third good bad new old every much many lot bit".split(" "),
);

function contentWords(text: string): Set<string> {
  const output = new Set<string>();
  for (let word of text.toLowerCase().match(/[a-z0-9']+/g) ?? []) {
    if (/^\d+$/.test(word) || word.length < 3 || STOP.has(word)) continue;
    for (const suffix of ["ings", "ing", "ies", "es", "s"]) {
      if (word.endsWith(suffix) && word.length - suffix.length >= 3) {
        word = suffix === "ies" ? word.slice(0, -3) + "y" : word.slice(0, -suffix.length);
        break;
      }
    }
    output.add(word);
  }
  return output;
}

function scoreSentence(words: Set<string>, sentence: string): number {
  let total = 0;
  for (const word of contentWords(sentence)) if (words.has(word)) total += word.length >= 4 ? 2 : 1;
  return total;
}

function sentences(text: string): string[] {
  return text.replace(/\s+/g, " ").split(/(?<=[.!?])\s+/).map((s) => s.trim()).filter((s) => s.length > 25);
}

function cannedAnswer(question: string): string | null {
  const q = question.toLowerCase();
  if (/^\s*(hi|hello|hey|good (morning|afternoon|evening)|yo)\b/.test(q)) return "Hey! Great to see you. Ask me anything — study questions, life advice, weather, the news — or switch to the Course tab for help with your lessons.";
  if (/how are you|how's it going|how do you do/.test(q)) return "I'm doing well, thanks for asking! More importantly — how are you today? Anything on your mind?";
  if (/\b(thanks|thank you|appreciate)\b/.test(q)) return "Anytime — that's what I'm here for! What else can I help with?";
  if (/what can you do|what do you do|help me with|your (job|purpose)/.test(q)) return "I'm your study companion. I can talk through almost anything — advice, ideas, explanations — look up live facts like weather and news, and in the Course tab I tutor from your course material in your chosen tutor's style. What sounds useful?";
  const percent = /(\d+(?:\.\d+)?)\s*%\s*of\s*(\d+(?:\.\d+)?)/.exec(q);
  if (percent) return `${percent[1]}% of ${percent[2]} is ${Number(percent[1]) / 100 * Number(percent[2])}.`;
  if (/compound interest/.test(q)) return "Compound interest is interest earned on both the money you save and the interest it has already earned — growth on growth. Example: 100 at 10% a year becomes 110 after year one, then 121 after year two, because year two earns interest on 110. The earlier you start, the more the compounding works for you. For decisions that matter, consult a qualified financial advisor.";
  if (/motivat|give up|discourag|procrastinat/.test(q)) return "Here's what works for most people: make the next step tiny — five minutes of the smallest task beats waiting for motivation. Keep a visible 'done' list so progress feels real, and pair study with something you enjoy right after. Motivation usually shows up after you start, not before. One small step today — you've got this.";
  if (/\bstud|exam|revise|revision|focus|concentrat|remember|memoris|memoriz/.test(q)) return "Active recall beats re-reading: close your notes and try to write what you remember, then check. Space your practice across days instead of one long cram, and teach the idea out loud as if to a friend — gaps become obvious fast. Short focused sessions with breaks work far better than marathons.";
  if (/time management|manage my time|organis|organiz|schedule|too much/.test(q)) return "Try time-blocking: each morning pick your three priorities and give each a slot on your calendar. Batch small tasks into one block, protect one distraction-free hour for deep work, and leave slack between blocks. At day's end note what slipped and why — adjust tomorrow's plan, not your self-worth.";
  if (/interview/.test(q)) return "Prepare three short stories about your wins — a project, a problem you solved, a time you learned fast — interviewers remember stories. Research the organization and bring two thoughtful questions. Practice answers out loud, pause before answering on the day, and be honest about what you don't know. A short thank-you note afterwards helps too.";
  if (/overwhelm|stress|anxious|anxiety|burnout|sad|lonely|depress|cope/.test(q)) return "I'm sorry you're feeling that way — it's a heavy feeling and worth taking seriously. Try the basics first: slow breathing (four in, six out), water, a short walk, and writing down the three things pressing on you most. If it keeps weighing on you, talking to a therapist, counselor, or other qualified professional really helps — that's what they're for. And while I'm happy to listen, I'm an AI companion, not a therapist.";
  if (/\b(headache|paracetamol|pain|sick|fever|medicine|medication|dose|health)\b/.test(q)) return "General information only — I can't examine you. For common aches: rest, water, and over-the-counter pain relief like paracetamol strictly at the label dose, never more. If it's severe, persistent, or unusual, please see a doctor or pharmacist — they can check what's actually going on.";
  if (/\b(legal|lawyer|sue|court|lawsuit|tenant|divorce)\b/.test(q)) return "General information only, not legal advice: keep written agreements and documented messages — they matter a lot in disputes. For anything real, talk to a qualified lawyer who can look at your specifics; details change everything.";
  if (/\b(invest|loan|debt|mortgage|crypto|stock|shares|retirement|pension)\b/.test(q)) return "General information only, not financial advice: pay down high-interest debt first, keep an emergency buffer before investing, and understand any product before you sign. For decisions that matter, a qualified financial advisor can look at your whole picture.";
  return null;
}

function honest() {
  return "I don't have reliable information on that — I'd rather say so than guess. Try rephrasing, and for live facts (news, prices, events) make sure the General tab's web search is reaching the internet.";
}

function relayWeb(user: string): string {
  const web = user.split("WEB INFO (may be outside the course):")[1] ?? "";
  const block = web.split(/\n\n(?:RECENT CHAT HISTORY|USER QUESTION|LEARNER QUESTION)/)[0];
  const items = [...block.matchAll(/\[\d+\] ([^\n]+)\n([^\n]+)/g)];
  if (!items.length) return block.split("\n").map((s) => s.trim()).filter(Boolean).slice(0, 2).join(" ") || "no readable details came back.";
  return items.slice(0, 3).map((match) => `${match[2].trim()} (${match[1].trim()}).`).join(" ");
}

/** Deterministic, explicitly labelled offline answers composed from supplied material. */
export function demoReply(messages: LlmMessage[], options: { jsonMode: boolean; reason?: "demo" | "unavailable" }): string {
  const footer = options.reason === "unavailable" ? DEMO_FOOTER_DOWN : DEMO_FOOTER;
  const system = messages.filter((m) => m.role === "system").map((m) => m.content).join(" ");
  const user = [...messages].reverse().find((m) => m.role === "user")?.content ?? "";
  let question = user.includes("USER QUESTION:") ? user.split("USER QUESTION:").pop() ?? "" : user;
  if (question.includes("LEARNER QUESTION:")) question = question.split("LEARNER QUESTION:").pop() ?? "";
  question = question.replace(/\s*\(Remember:[^)]*\)/s, "").trim().slice(0, 600);

  if (system.includes("routing classifier")) {
    const q = question.toLowerCase();
    if (q.includes("weather") || q.includes("temperature")) {
      const place = /\bin ([A-Za-z \-']{2,40})/.exec(question)?.[1]?.trim() ?? "Lagos";
      return JSON.stringify({ tool: "weather", arg: place });
    }
    if (/\b(latest|current|news|price|won|score|today|who is|202\d)\b/.test(q)) return JSON.stringify({ tool: "search", arg: question.slice(0, 120) });
    return JSON.stringify({ tool: "none" });
  }

  const isCourse = system.includes("AI tutor assistant");
  if (user.includes("LIVE WEATHER DATA")) {
    const block = (user.split("LIVE WEATHER DATA (Open-Meteo):")[1] ?? "").split(/\n\n(?:RECENT CHAT HISTORY|USER QUESTION)/)[0].trim();
    return `Here's the live weather right now — ${block}\n\nWant it for anywhere else?\n\n${footer}`;
  }

  let material = "";
  if (user.includes("COURSE MATERIAL")) {
    material = (user.split("COURSE MATERIAL (grounding):")[1] ?? "").split(/\n\n(?:WEB INFO|RECENT CHAT HISTORY|USER QUESTION|LEARNER QUESTION)/)[0].trim();
  }
  if (material) {
    const chunks = [...material.matchAll(/\[Lesson: ([^\]]+)\]\n([\s\S]*?)(?=\n\[Lesson: |$)/g)];
    const words = contentWords(question);
    const lines: string[] = [];
    const seen = new Set<string>();
    for (const match of chunks) {
      const lesson = match[1];
      if (seen.has(lesson)) continue;
      const text = match[2].replace(/^Course:[^.!?]*?(?=Summary:|Concepts:|hook:)/, "")
        .replace(/Summary: /g, "").replace(/Key points: /g, "").replace(/Concepts: /g, "Concepts covered: ");
      const best = sentences(text).sort((a, b) => scoreSentence(words, b) - scoreSentence(words, a))[0] ?? "";
      if (scoreSentence(words, best) >= 2) {
        seen.add(lesson);
        lines.push(`From ${lesson} — ${best}`);
      }
      if (lines.length === 2) break;
    }
    if (lines.length) {
      let output = lines.join("\n\n");
      if (user.includes("WEB INFO") && isCourse) output += `\n\nOutside the course: ${relayWeb(user)}`;
      return `${output}\n\n${footer}`;
    }
    if (isCourse) return `This question is outside the course material — I don't have reliable information on that from these lessons.\n\n${footer}`;
    return `${cannedAnswer(question) ?? honest()}\n\n${footer}`;
  }
  if (user.includes("WEB INFO")) {
    const head = isCourse ? "Outside the course: here's what I found online — " : "Here's what I found online — ";
    return `${head}${relayWeb(user)}\n\n${footer}`;
  }
  return `${cannedAnswer(question) ?? honest()}\n\n${footer}`;
}

export function messagesForLlm(history: HistoryMessage[], system: string, userContent: string): LlmMessage[] {
  return [
    { role: "system", content: system },
    ...history.slice(-12).map((message) => ({ role: message.role, content: message.content })),
    { role: "user", content: userContent },
  ];
}
