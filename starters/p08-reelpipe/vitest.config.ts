import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    include: ["tests/**/*.test.ts"],
    // tests/setup.ts loads .env, so the tests reach the lab's emulators.
    setupFiles: ["tests/setup.ts"],
    testTimeout: 30_000,
  },
});
