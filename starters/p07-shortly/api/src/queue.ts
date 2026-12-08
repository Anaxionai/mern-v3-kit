// The click queue (task 22): the API adds a job for each redirect, and the worker
// (worker.ts) counts it, so no redirect waits for a database write.

import { Queue } from "bullmq";
import { Redis } from "ioredis";
import { config } from "./config.ts";

/** One click: the code, the time in milliseconds, and (task 24) the visitor's id. */
export type ClickData = { code: string; ts: number; visitor?: string };

/**
 * The queue's own Redis client. enableOfflineQueue: false makes add() fail at once
 * while Redis is down, instead of holding the job in memory.
 * Exported, so the profile script (task 24) can close it.
 */
export const queueConnection = new Redis(config.REDIS_URL, {
  enableOfflineQueue: false,
});

/** The queue named "clicks". */
export const clicksQueue = new Queue<ClickData>("clicks", {
  connection: queueConnection,
});

/**
 * Adds a "countClick" job with attempts: 5, an exponential backoff (delay 1000 ms)
 * and removeOnComplete: 1000, so Redis keeps only the last 1,000 finished jobs.
 * Never awaited by the route: a .catch logs a warning, so a broker error never
 * breaks a redirect. Returns nothing.
 */
export function sendClick(data: ClickData): void {
  throw new Error(`TODO(task 22): queue a click for ${data.code}`);
}
