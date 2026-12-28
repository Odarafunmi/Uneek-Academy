import { resolveUser, rateLimitIdentity } from "./auth";
import type { RequestContext } from "./context";
import { enforceRateLimit } from "./rate-limit";
import { HttpError, jsonResponse } from "./http";
import { chatCompletion, demoReply, LLMError, messagesForLlm, parseJsonReply } from "./llm";
import { ACCURACY_RULES, buildUserContext, courseSystem, GENERAL_SYSTEM, HONEST_NO_ANSWER, historyText, ROUTER_SYSTEM } from "./prompts";
import { bestSimilarity, retrieve } from "./rag";
import { scheduleAutoSeed } from "./seed";
import { ensurePersonas, getPersona, recordChat } from "./storage";
import { gatherSources, renderWeather, search, ToolError, weather } from "./tools";
import type { Badge, CourseChatRequest, GeneralChatRequest, HistoryMessage, Source } from "./types";
import { courseRequest, generalRequest } from "./validation";

function isLlmError(error: unknown): error is LLMError {
  return error instanceof LLMError;
}

function sourceList(sources: Array<{ title: string; url: string }>): Source[] {
  return sources.filter((source) => source.url).map((source) => ({ title: source.title, url: source.url }));
}

async function identityAndLimit(context: RequestContext, bodyUserId: unknown): Promise<string> {
  const userId = await resolveUser(context.request, context.env, bodyUserId, context.fetch);
  await enforceRateLimit(context.env, rateLimitIdentity(context.request, userId), context.config.rateLimitPerMin, context.now());
  return userId;
}

export async function generalChat(context: RequestContext, payload: unknown): Promise<Response> {
  const req = generalRequest(payload);
  const userId = await identityAndLimit(context, req.user_id);
  scheduleAutoSeed(context);
  const messageId = context.newId();
  const history = req.history ?? [];
  let tool = "none";
  let arg = "";
  let demoUsed = context.config.llmMock;
  let routeRaw = "";
  const routerMessages = [{ role: "system", content: ROUTER_SYSTEM }, { role: "user", content: req.message }];

  try {
    routeRaw = await chatCompletion(routerMessages, context.config, {
      temperature: 0,
      jsonMode: true,
      maxTokens: 120,
      fetch: context.fetch,
    });
    const parsed = parseJsonReply(routeRaw) ?? {};
    const selected = String(parsed.tool ?? "none").toLowerCase();
    if (["weather", "search", "none"].includes(selected)) {
      tool = selected;
      arg = String(parsed.arg ?? "").slice(0, 200);
    } else {
      tool = "search";
      arg = req.message;
    }
  } catch (error) {
    if (!isLlmError(error)) throw error;
    demoUsed = true;
    routeRaw = demoReply(routerMessages, { jsonMode: true, reason: "unavailable" });
  }
  if (!parseJsonReply(routeRaw) && tool === "none") {
    tool = "search";
    arg = req.message;
  }

  let sources: Source[] = [];
  let webInfo = "";
  let badge: Badge | null = null;
  const warnings: string[] = [];
  if (tool === "weather") {
    try {
      const report = await weather(arg || "Lagos", context.env, context.config, context.fetch, context.now());
      webInfo = `LIVE WEATHER DATA (Open-Meteo):\n${renderWeather(report)}`;
      sources = [{ title: `Live weather — Open-Meteo (${report.place})`, url: "https://open-meteo.com" }];
      badge = "web";
    } catch (error) {
      if (!(error instanceof ToolError)) throw error;
      webInfo = "LIVE WEATHER UNAVAILABLE right now (the weather service could not be reached).";
      warnings.push("live_weather_unavailable");
    }
  } else if (tool === "search") {
    try {
      const results = await search(arg || req.message, context.env, context.config, context.fetch, undefined, context.now());
      const gathered = await gatherSources(results, context.env, context.config, context.fetch);
      webInfo = gathered.webInfo;
      sources = sourceList(gathered.sources);
      badge = "web";
      if (!webInfo) {
        webInfo = "SEARCH RETURNED NO READABLE RESULTS — say that live information is unavailable; do not guess.";
        warnings.push("live_search_no_results");
      }
    } catch (error) {
      if (!(error instanceof ToolError)) throw error;
      webInfo = "LIVE SEARCH UNAVAILABLE right now. Say that live information is unavailable; do not guess.";
      warnings.push("live_search_unavailable");
    }
  }

  let userBlock = req.message;
  if (webInfo) {
    userBlock = `${buildUserContext("", webInfo, historyText(history))}\n\nUSER QUESTION: ${req.message}`;
  } else if (history.length) {
    userBlock = `${buildUserContext("", "", historyText(history))}\n\nUSER QUESTION: ${req.message}`;
  }
  let answer: string;
  try {
    answer = await chatCompletion(messagesForLlm(history, GENERAL_SYSTEM, userBlock), context.config, {
      temperature: context.config.llmTemperature,
      fetch: context.fetch,
    });
  } catch (error) {
    if (!isLlmError(error)) throw error;
    demoUsed = true;
    answer = demoReply(messagesForLlm(history, GENERAL_SYSTEM, userBlock), { jsonMode: false, reason: "unavailable" });
  }

  await recordChat(context.env, {
    messageId, userId, mode: "general", question: req.message, answer, retrieved: [],
  }, {
    userId, mode: "general", role: "user", content: req.message,
  }, {
    userId, mode: "general", role: "assistant", content: answer, messageId,
  }, context.now());

  return jsonResponse({
    message_id: messageId,
    answer,
    sources,
    used_lessons: [],
    badges: badge ? [badge] : [],
    persona_label: "Nova — everyday AI assistant",
    offline_demo: demoUsed,
    ...(warnings.length ? { warnings } : {}),
  }, context.env, context.request);
}

export async function courseChat(context: RequestContext, payload: unknown): Promise<Response> {
  const req = courseRequest(payload);
  const userId = await identityAndLimit(context, req.user_id);
  scheduleAutoSeed(context);
  await ensurePersonas(context.env);
  const messageId = context.newId();
  const history = req.history ?? [];
  const persona = await getPersona(context.env, req.tutor_id ?? "assistant") ?? await getPersona(context.env, "assistant");
  if (!persona) throw new HttpError(404, "tutor not found");
  const tutorName = persona.name;

  let chunks: Awaited<ReturnType<typeof retrieve>> = [];
  let retrievalFailed = false;
  try {
    chunks = await retrieve(context.env, req.course_id, req.message, context.config, context.fetch);
  } catch (error) {
    // A model/index configuration conflict must be fixed explicitly, not hidden
    // behind a plausible-looking answer. Temporary retrieval failures get an
    // honest warning and may still use clearly labelled web results.
    if (error instanceof HttpError && error.status === 409) throw error;
    retrievalFailed = true;
  }
  const weak = !chunks.length || bestSimilarity(chunks) < context.config.minSimilarity;
  const material = chunks.filter((chunk) => chunk.text).map((chunk) => `[Lesson: ${chunk.lesson_title}]\n${chunk.text}`).join("\n\n");
  const usedLessons = [...new Set(chunks.map((chunk) => chunk.lesson_title).filter(Boolean))].slice(0, 3);

  let webInfo = "";
  let sources: Source[] = [];
  let searchFailed = false;
  if (weak) {
    try {
      const results = await search(req.message, context.env, context.config, context.fetch, undefined, context.now());
      const gathered = await gatherSources(results, context.env, context.config, context.fetch);
      webInfo = gathered.webInfo;
      sources = sourceList(gathered.sources);
    } catch (error) {
      if (!(error instanceof ToolError)) throw error;
      searchFailed = true;
    }
  }

  const badges: Badge[] = [];
  if (material) badges.push("course");
  if (webInfo) badges.push("web");
  const warnings: string[] = [];
  if (retrievalFailed) warnings.push("course_retrieval_unavailable");
  if (searchFailed) warnings.push("live_search_unavailable");
  let demoUsed = context.config.llmMock;
  let answer: string;
  if (!material && !webInfo) {
    // This answer is generated locally, so it must never be labelled Live AI.
    demoUsed = true;
    const notices = [retrievalFailed ? "Course retrieval is unavailable right now." : "", searchFailed ? "Live search is unavailable right now." : ""].filter(Boolean).join(" ");
    answer = `${notices ? `${notices} ` : ""}${HONEST_NO_ANSWER}`;
    warnings.push("no_grounding_available");
  } else {
    const system = courseSystem(tutorName, `${persona.system_prompt ?? ""}\n\nTeaching style/tone: ${persona.tone ?? ""}`);
    let userBlock = buildUserContext(material, webInfo, historyText(history));
    userBlock += `\n\nLEARNER QUESTION: ${req.message}`;
    if (material && !webInfo) userBlock += "\n\n(Remember: name the lesson(s) you used, e.g. 'From Lesson 3: ...'.)";
    else if (webInfo) userBlock += "\n\n(Remember: mark web-derived parts explicitly as 'Outside the course: ...'.)";
    try {
      answer = await chatCompletion(messagesForLlm(history, system, userBlock), context.config, {
        temperature: context.config.llmTemperature,
        fetch: context.fetch,
      });
    } catch (error) {
      if (!isLlmError(error)) throw error;
      demoUsed = true;
      answer = demoReply(messagesForLlm(history, system, userBlock), { jsonMode: false, reason: "unavailable" });
    }
    if (retrievalFailed) answer = `Course retrieval is unavailable right now. ${answer}`;
  }

  await recordChat(context.env, {
    messageId,
    userId,
    mode: "course",
    courseId: req.course_id,
    tutorId: req.tutor_id,
    question: req.message,
    answer,
    retrieved: chunks.map((chunk) => ({ lesson_title: chunk.lesson_title, similarity: chunk.similarity, text: chunk.text.slice(0, 400) })),
  }, {
    userId, mode: "course", courseId: req.course_id, tutorId: req.tutor_id, role: "user", content: req.message,
  }, {
    userId, mode: "course", courseId: req.course_id, tutorId: req.tutor_id, role: "assistant", content: answer, messageId,
  }, context.now());

  return jsonResponse({
    message_id: messageId,
    answer,
    sources,
    used_lessons: usedLessons,
    badges,
    persona_label: `AI assistant in the style of ${tutorName}`,
    offline_demo: demoUsed,
    ...(warnings.length ? { warnings } : {}),
  }, context.env, context.request);
}
