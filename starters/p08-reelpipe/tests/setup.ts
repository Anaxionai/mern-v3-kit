// Runs before every test file (vitest.config.ts): load .env when it exists, so the
// tests use the same keys and emulator addresses as the API. Done for you (task 11, step 8).

import { existsSync } from "node:fs";

if (existsSync(".env")) process.loadEnvFile(".env");
