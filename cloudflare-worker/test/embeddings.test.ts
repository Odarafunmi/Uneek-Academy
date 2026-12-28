import { describe, expect, it } from "vitest";
import { getConfig } from "../src/config";
import { embedTexts } from "../src/embeddings";
import { makeHarness } from "./helpers";

describe("embedding adapters", () => {
  it("defaults to Workers AI rather than silently selecting hash vectors", () => {
    expect(getConfig({}).embeddingProvider).toBe("workers-ai");
    expect(getConfig({ EMBEDDING_PROVIDER: "hash" }).embeddingProvider).toBe("hash");
  });

  it("uses the configured Workers AI model and mean pooling", async () => {
    const h = makeHarness({ EMBEDDING_PROVIDER: "workers-ai", EMBEDDING_DIMENSIONS: "384", EMBEDDING_MODEL: "@cf/baai/bge-small-en-v1.5" });
    let called = false;
    h.env.AI = {
      async run(model, input) {
        called = true;
        expect(model).toBe("@cf/baai/bge-small-en-v1.5");
        expect(input.pooling).toBe("mean");
        return { data: (input.text as string[]).map(() => Array.from({ length: 384 }, (_, i) => i === 0 ? 1 : 0)) };
      },
    };
    const vectors = await embedTexts(h.env, ["one", "two"], getConfig(h.env));
    expect(called).toBe(true);
    expect(vectors).toHaveLength(2);
    expect(vectors[0]).toHaveLength(384);
  });

  it("does not silently substitute hash vectors when Workers AI fails", async () => {
    const h = makeHarness({ EMBEDDING_PROVIDER: "workers-ai", EMBEDDING_DIMENSIONS: "384" });
    h.env.AI = { async run() { throw new Error("AI unavailable"); } };
    await expect(embedTexts(h.env, ["text"], getConfig(h.env))).rejects.toMatchObject({ status: 502 });
  });

  it("rejects dimensions that do not match the Vectorize index configuration", async () => {
    const h = makeHarness({ EMBEDDING_PROVIDER: "workers-ai", EMBEDDING_DIMENSIONS: "384" });
    h.env.AI = { async run() { return { data: [[1, 2, 3]] }; } };
    await expect(embedTexts(h.env, ["text"], getConfig(h.env))).rejects.toMatchObject({ status: 502 });
  });
});
