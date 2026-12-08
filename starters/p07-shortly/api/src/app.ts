// The Express app: middleware, the router and the one error handler.
// server.ts starts it; the tests use it with supertest, without a port.

import express from "express";
import type { NextFunction, Request, Response } from "express";
import { linksRouter } from "./routes/links.ts";

export const app = express();

// TODO(task 25): allow the analytics page with cors({ origin: config.WEB_ORIGINS.split(",") }),
//   before every route (cors and @types/cors are installed already).
app.use(express.json());
app.use(linksRouter);

// One error handler for the whole app. Express 5 sends it every error that a
// route throws, also from an async route. Every error body is { error }.
app.use((err: unknown, _req: Request, res: Response, _next: NextFunction) => {
  // TODO(task 8): answer 400 { error: "Invalid request", issues: [{ path, message }] }
  //   for a ZodError (from "zod"), where path is the field's name as dotted text.
  console.error(err);
  res.status(500).json({
    error: err instanceof Error ? err.message : "Internal server error",
  });
});
