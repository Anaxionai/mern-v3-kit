// Prometheus metrics for the API (task 25).
// Step 1 installs prom-client. Then remove the // in front of the import and of the
// metric lines, and mount both functions in app.ts:
//   app.use(recordRequest);                // before the routers
//   app.get("/metrics", metricsEndpoint);

import type { NextFunction, Request, Response } from "express";
// import { Counter, Histogram, Registry } from "prom-client"; // TODO(task 25)

// TODO(task 25): one registry and two metrics, registered in it:
// export const register = new Registry();
// const requests = new Counter({ name: "tiffintrack_http_requests_total", help: "...",
//   labelNames: ["method", "route", "status"], registers: [register] });
// const duration = new Histogram({ name: "tiffintrack_http_request_duration_seconds", help: "...",
//   labelNames: ["method", "route"], registers: [register] });

/**
 * Middleware: time each request and, on res.on("finish"), record method, route and (on the
 * counter) status. route is the template, req.baseUrl + req.route.path, such as
 * /orders/:id, or "unmatched" when no route matched: a raw path would make a new time
 * series for every order id. Skip /metrics, /healthz and /readyz.
 * TODO(task 25): write it.
 */
export function recordRequest(
  req: Request,
  res: Response,
  next: NextFunction,
): void {
  throw new Error("TODO(task 25): write recordRequest");
}

/**
 * GET /metrics: send await register.metrics() with the header Content-Type: register.contentType.
 * TODO(task 25): write it.
 */
export async function metricsEndpoint(
  req: Request,
  res: Response,
): Promise<void> {
  throw new Error("TODO(task 25): write metricsEndpoint");
}
