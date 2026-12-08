import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    // tests/setup.ts starts an in-memory MongoDB replica set for every test file.
    setupFiles: ["tests/setup.ts"],
    // The first run may download MongoDB (see STARTER.md), so set-up may be slow.
    hookTimeout: 120_000,
    testTimeout: 30_000,
    // From task 20 the tests also use the lab's Redis, database 1 (the stack and
    // npm run dev use database 0). These values win over your own .env.
    env: {
      REDIS_URL: "redis://localhost:6379/1",
      ADMIN_TOKEN: "test-admin-token",
    },
    // One test file at a time: they share that Redis database.
    fileParallelism: false,
  },
});
