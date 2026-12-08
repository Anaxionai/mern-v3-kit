import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    include: ["tests/**/*.test.ts"],
    // tests/setup.ts runs before every test file (you switch it on in tasks 10 and 11).
    setupFiles: ["tests/setup.ts"],
    // The tests use Redis database 1, so they never wipe your running app's data in database 0.
    env: { REDIS_URL: "redis://localhost:6379/1" },
    // Every test file empties the same Redis database, so the files run one after another.
    fileParallelism: false,
    // The first run downloads MongoDB once (see STARTER.md), so set-up may be slow.
    hookTimeout: 120_000,
    testTimeout: 30_000,
  },
});
