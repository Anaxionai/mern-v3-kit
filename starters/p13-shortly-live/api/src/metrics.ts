// Shortly's metrics for Prometheus (task 7), with prom-client, as in P12.
// Install it first: npm install prom-client (in api/).
// app.ts uses metricsMiddleware for every request and serves metricsHandler at GET /metrics,
// before GET /:code (STARTER.md shows the lines).

import type { NextFunction, Request, Response } from "express";
import { Registry } from "prom-client";

/** Shortly's own registry: /metrics shows only what is registered here. */
export const registry = new Registry();

// TODO(task 7): a Counter shortly_http_requests_total with the labels method, route and status,
//   registered in registry (registers: [registry]).
// TODO(task 7): a Histogram shortly_http_request_duration_seconds (seconds, with the labels
//   method and route), registered in registry.
// TODO(task 7): a Counter shortly_cache_lookups_total with the label result (hit, miss or error),
//   exported, so cache.ts can call cacheLookups.inc({ result: "hit" }).

/**
 * Records every response once it is sent: res.on("finish", ...) adds 1 to the request
 * counter and observes the duration. The route label is the route's pattern, not the real
 * path, so every short code counts as one route: req.baseUrl + req.route.path when
 * req.route is set (/:code, /links/:code/stats), else "unmatched".
 * Calls next() straight away.
 */
export function metricsMiddleware(
  req: Request,
  res: Response,
  next: NextFunction,
): void {
  throw new Error(`TODO(task 7): measure ${req.method} ${req.path}`);
}

/** GET /metrics: answers registry.metrics() with the content type registry.contentType. */
export async function metricsHandler(
  req: Request,
  res: Response,
): Promise<void> {
  throw new Error("TODO(task 7): serve the metrics");
}
