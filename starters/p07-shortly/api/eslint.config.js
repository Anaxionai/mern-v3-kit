// @ts-check
// ESLint's settings for the Shortly API, the same as RailSeat's.
import eslint from "@eslint/js";
import { defineConfig } from "eslint/config";
import tseslint from "typescript-eslint";

export default defineConfig(
  // k6/ (next to api/) is not linted here; profiles/*.cpuprofile is data.
  { ignores: ["coverage/"] },
  eslint.configs.recommended,
  tseslint.configs.recommended,
  {
    rules: {
      // The starter's stubs do not use their parameters yet, so unused
      // parameters are allowed. An unused import or variable is still an error.
      "@typescript-eslint/no-unused-vars": ["error", { args: "none" }],
    },
  },
);
