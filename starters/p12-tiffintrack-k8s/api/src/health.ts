// Health endpoints for Kubernetes' probes (task 21). Mount the router in app.ts:
//   import { healthRouter } from "./health.ts";
//   app.use(healthRouter);

import { Router } from "express";

export const healthRouter = Router();

/**
 * GET /healthz: is this process alive? 200 { status: "ok" }, with no database call,
 * so a slow MongoDB never restarts the pod.
 * TODO(task 21): write it, with a lab switch: answer 500 while the file /tmp/unhealthy
 *   exists (existsSync from node:fs). Say in a comment that it is for the lab.
 */
healthRouter.get("/healthz", (req, res) => {
  throw new Error("TODO(task 21): write GET /healthz");
});

/**
 * GET /readyz: can this pod serve requests now? Ping MongoDB
 * (mongoose.connection.db.admin().ping()), raced with Promise.race against a 1-second
 * timer, so a dead database answers within a second: 200 { status: "ready" }, or
 * 503 { error } when the ping fails or times out.
 * TODO(task 21): write it.
 */
healthRouter.get("/readyz", async (req, res) => {
  throw new Error("TODO(task 21): write GET /readyz");
});
