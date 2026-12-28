import type { Config } from "./config";
import { HttpError } from "./http";
import { openaiCompatibleUrl } from "./llm";
import type { Env, FetchLike } from "./types";

function checkVector(vector: number[], dimensions: number): number[] {
  if (!Array.isArray(vector) || vector.length !== dimensions || vector.some((n) => typeof n !== "number" || !Number.isFinite(n))) {
    throw new HttpError(502, `embedding provider returned an invalid ${dimensions}-dimensional vector`);
  }
  const norm = Math.sqrt(vector.reduce((sum, n) => sum + n * n, 0));
  if (!norm) throw new HttpError(502, "embedding provider returned a zero vector");
  return vector.map((n) => n / norm);
}

function stem(token: string): string {
  for (const suffix of ["ings", "ing", "ies", "es", "s"]) {
    if (token.endsWith(suffix) && token.length - suffix.length >= 3) {
      return suffix === "ies" ? token.slice(0, -3) + "y" : token.slice(0, -suffix.length);
    }
  }
  return token;
}

function hash32(value: string, seed: number): number {
  let hash = (2166136261 ^ seed) >>> 0;
  for (let i = 0; i < value.length; i += 1) {
    hash ^= value.charCodeAt(i);
    hash = Math.imul(hash, 16777619) >>> 0;
  }
  return hash >>> 0;
}

/** Explicit test/local adapter only. Production never falls back to this silently. */
export function hashEmbed(text: string, dimensions: number): number[] {
  const vector = new Array<number>(dimensions).fill(0);
  const tokens = (text.toLowerCase().match(/[a-z0-9']+/g) ?? []).map(stem);
  for (let i = 0; i < tokens.length; i += 1) {
    const features = [tokens[i], `${tokens[i]}|${tokens[i + 1] ?? ""}`];
    for (const feature of features) {
      const hash = hash32(feature, 0);
      const index = hash % dimensions;
      vector[index] += (hash & 1) ? 1 : -1;
      // A second independent hash reduces avoidable collisions in small test vectors.
      const second = hash32(feature, 0x9e3779b9) % dimensions;
      vector[second] += (hash & 2) ? 0.5 : -0.5;
    }
  }
  return checkVector(vector, dimensions);
}

async function workersAiEmbed(env: Env, texts: string[], config: Config): Promise<number[][]> {
  if (!env.AI) throw new HttpError(503, "Workers AI binding AI is not configured");
  const output: number[][] = [];
  for (let start = 0; start < texts.length; start += config.embeddingBatchSize) {
    const batch = texts.slice(start, start + config.embeddingBatchSize);
    let response: { data: number[][] };
    try {
      response = await env.AI.run(config.embeddingModel, { text: batch, pooling: "mean" });
    } catch {
      throw new HttpError(502, "Workers AI embedding request failed; no fallback embedder was used");
    }
    const data = response?.data;
    if (!Array.isArray(data) || data.length !== batch.length) {
      throw new HttpError(502, "Workers AI returned an unexpected embedding response");
    }
    output.push(...data.map((vector) => checkVector(vector, config.embeddingDimensions)));
  }
  return output;
}

async function openAiEmbed(env: Env, texts: string[], config: Config, fetchImpl: FetchLike): Promise<number[][]> {
  const provider = config.providers[0];
  if (!provider) throw new HttpError(503, "OpenAI-compatible embeddings need a configured LLM provider");
  const url = openaiCompatibleUrl(provider.baseUrl, "embeddings");
  const output: number[][] = [];
  for (const text of texts) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), config.llmTimeoutMs);
    try {
      const response = await fetchImpl(url, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          ...(provider.apiKey ? { Authorization: `Bearer ${provider.apiKey}` } : {}),
        },
        body: JSON.stringify({ model: config.embeddingModel, input: text }),
        signal: controller.signal,
      });
      if (!response.ok) throw new Error("embedding HTTP error");
      const data = await response.json() as { data?: Array<{ embedding?: number[] }> };
      const vector = data.data?.[0]?.embedding;
      if (!vector) throw new Error("embedding response missing data");
      output.push(checkVector(vector, config.embeddingDimensions));
    } catch {
      throw new HttpError(502, "OpenAI-compatible embedding request failed; no fallback embedder was used");
    } finally {
      clearTimeout(timer);
    }
  }
  return output;
}

export async function embedTexts(
  env: Env,
  texts: string[],
  config: Config,
  fetchImpl: FetchLike = fetch,
): Promise<number[][]> {
  if (!texts.length) return [];
  if (texts.some((text) => !text.trim())) throw new HttpError(422, "cannot embed empty text");
  if (config.embeddingProvider === "hash") {
    return texts.map((text) => hashEmbed(text, config.embeddingDimensions));
  }
  if (config.embeddingProvider === "openai") return openAiEmbed(env, texts, config, fetchImpl);
  return workersAiEmbed(env, texts, config);
}
