import { defineConfig } from "vitest/config";

// One Vitest project for every week. Run one week with: npx vitest run week-05
export default defineConfig({
  test: {
    include: ["week-*/**/*.test.ts"],
  },
});
