// The API's one Redis connection (task 9). Import { redis } where you need it.
// It connects when this file is first imported, so app.ts imports it only from task 9.

import { Redis } from "ioredis";

export const REDIS_URL = process.env.REDIS_URL ?? "redis://localhost:6379";

export const redis = new Redis(REDIS_URL);
