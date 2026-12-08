// Every setting in one place, read from environment variables (task 12) and
// checked by one Zod schema. Later tasks add settings here.
//
// Nothing imports this file until you write it in task 12: until then db.ts and
// server.ts read process.env themselves.

/** The settings, with their types. The comments say the default and the task. */
export type Config = {
  PORT: number; // 3000 (task 12)
  MONGODB_URI: string; // the lab's replica set, as in db.ts (task 12)
  REDIS_URL: string; // "redis://localhost:6379" (task 12)
  PUBLIC_BASE_URL: string; // "http://localhost:3000", the start of short_url (task 12)
  CACHE_ENABLED: boolean; // true (task 20)
  CACHE_TTL_SECONDS: number; // 3600 (task 20)
  ADMIN_TOKEN: string; // "" (task 20): empty means PATCH is always refused
  RATE_LIMIT_BURST: number; // 5 (task 21)
  RATE_LIMIT_PER_MINUTE: number; // 10 (task 21)
  WEB_ORIGINS: string; // "http://localhost:5173,http://localhost:4200" (task 25)
};

// TODO(task 12): a Zod schema (z.object from "zod") for PORT, MONGODB_URI, REDIS_URL and
//   PUBLIC_BASE_URL, each with its default. Coerce PORT to a number, as in card 3.
// TODO(task 20): add CACHE_ENABLED (z.stringbool()), CACHE_TTL_SECONDS and ADMIN_TOKEN.
// TODO(task 21): add RATE_LIMIT_BURST and RATE_LIMIT_PER_MINUTE.
// TODO(task 25): add WEB_ORIGINS.

/**
 * Reads the settings from env (process.env unless a test passes its own object).
 * Returns schema.parse(env): a missing setting takes its default, and a bad one,
 * such as PORT "abc", throws.
 */
export function loadConfig(
  env: Record<string, string | undefined> = process.env,
): Config {
  throw new Error(
    `TODO(task 12): parse ${Object.keys(env).length} variables with your schema`,
  );
}

/** The settings of this process. */
export const config: Config = loadConfig();
