import type { Config } from "./config";
import type { Env, ExecutionContextLike, FetchLike } from "./types";

export interface RequestContext {
  request: Request;
  env: Env;
  execution: ExecutionContextLike;
  config: Config;
  fetch: FetchLike;
  now: () => number;
  newId: () => string;
}
