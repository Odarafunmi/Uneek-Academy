import { getConfig } from "./config";
import type { RequestContext } from "./context";
import { generalChat, courseChat } from "./chat";
import { courses, deleteCourseRoute, feedback, ingest, patchPersona, personas, review, reviewPage } from "./admin";
import { corsHeaders, errorResponse, HttpError, jsonResponse, methodNotAllowed, readJson } from "./http";
import type { AppDependencies, Env, ExecutionContextLike } from "./types";

function defaultId(): string {
  return crypto.randomUUID().replace(/-/g, "").slice(0, 16);
}

function pathOf(request: Request): string {
  const path = new URL(request.url).pathname.replace(/\/$/, "") || "/";
  return path;
}

export async function handleRequest(
  request: Request,
  env: Env,
  execution: ExecutionContextLike,
  dependencies: AppDependencies = {},
): Promise<Response> {
  const config = getConfig(env);
  const context: RequestContext = {
    request,
    env,
    execution,
    config,
    fetch: dependencies.fetch ?? fetch,
    now: dependencies.now ?? Date.now,
    newId: dependencies.newId ?? defaultId,
  };
  const path = pathOf(request);
  const method = request.method.toUpperCase();
  try {
    if (method === "OPTIONS") return new Response(null, { status: 204, headers: corsHeaders(env, request) });
    if (path === "/health") {
      if (method !== "GET") return methodNotAllowed(env, request, "GET");
      return jsonResponse({
        ok: true,
        llm_configured: config.llmConfigured,
        llm_mock: config.llmMock || !config.llmConfigured,
        embedding_provider: config.embeddingProvider,
        embedding_model: config.embeddingModel,
        embedding_status: "configured_not_verified",
        search_provider: config.searchProvider,
        bindings_configured: {
          d1: Boolean(env.DB),
          vectorize: config.localVectors || Boolean(env.VECTORIZE),
          workers_ai: Boolean(env.AI),
        },
        vectorize_mode: config.localVectors ? "local-d1-emulation" : "cloudflare-vectorize",
        binding_health: "not_checked",
        auth_required: config.requireAuth,
        // Configuration is not evidence of a successful provider response.
        provider_status: config.llmConfigured ? "configured_not_verified" : "demo_or_unavailable",
      }, env, request);
    }
    if (path === "/chat/general") {
      if (method !== "POST") return methodNotAllowed(env, request, "POST");
      return await generalChat(context, await readJson(request, env));
    }
    if (path === "/chat/course") {
      if (method !== "POST") return methodNotAllowed(env, request, "POST");
      return await courseChat(context, await readJson(request, env));
    }
    if (path === "/ingest") {
      if (method !== "POST") return methodNotAllowed(env, request, "POST");
      return await ingest(context);
    }
    if (path === "/feedback") {
      if (method !== "POST") return methodNotAllowed(env, request, "POST");
      return await feedback(context);
    }
    if (path === "/admin/review") {
      if (method !== "GET") return methodNotAllowed(env, request, "GET");
      return await review(context);
    }
    if (path === "/admin/review/page") {
      if (method !== "GET") return methodNotAllowed(env, request, "GET");
      return await reviewPage(context);
    }
    if (path === "/admin/personas") {
      if (method !== "GET") return methodNotAllowed(env, request, "GET");
      return await personas(context);
    }
    if (path.startsWith("/admin/personas/")) {
      if (method !== "PATCH") return methodNotAllowed(env, request, "PATCH");
      const tutorId = decodeURIComponent(path.slice("/admin/personas/".length));
      return await patchPersona(context, tutorId);
    }
    if (path === "/admin/courses") {
      if (method !== "GET") return methodNotAllowed(env, request, "GET");
      return await courses(context);
    }
    if (path.startsWith("/admin/courses/")) {
      if (method !== "DELETE") return methodNotAllowed(env, request, "DELETE");
      return await deleteCourseRoute(context, decodeURIComponent(path.slice("/admin/courses/".length)));
    }
    if (path === "/") {
      return jsonResponse({ name: "Uneek Academy Nova Worker", health: "/health", docs: "cloudflare-worker/README.md" }, env, request);
    }

    throw new HttpError(404, "not found");
  } catch (error) {
    return errorResponse(error, env, request);
  }
}

export default {
  async fetch(request: Request, env: Env, execution: ExecutionContextLike): Promise<Response> {
    return handleRequest(request, env, execution);
  },
};
