// The ReelPipe API: the Express app without a port, so tests can use it with
// supertest. server.ts starts it. Video bytes never pass through here: the
// browser uploads straight to the bucket with a presigned URL.

import cors from "cors";
import express, {
  type NextFunction,
  type Request,
  type Response,
} from "express";
import { z, ZodError } from "zod";

/**
 * The body of POST /uploads.
 * TODO(task 9): filename (text), content_type (must start with "video/") and
 *   size (a whole number of bytes, at most 100 MB).
 */
export const uploadIn = z.object({});

export const app = express();
// The web app's origins (5173, and 4200 for the Angular track), as in RailSeat.
app.use(
  cors({
    origin: (
      process.env.WEB_ORIGINS ?? "http://localhost:5173,http://localhost:4200"
    ).split(","),
  }),
);
app.use(express.json());

app.post("/uploads", async (req, res) => {
  // TODO(task 9): check the body with uploadIn, make video_id with
  //   randomUUID().replaceAll("-", ""), sign a PutObjectCommand for
  //   uploads/<video_id> (expiresIn 600, signableHeaders: new Set(["content-type"]))
  //   and answer 201 { video_id, upload: { url, headers: { "Content-Type": ... } } }.
  // TODO(task 23): getBackend().presignUpload(...) instead of the S3 calls.
  throw new Error("TODO(task 9): write POST /uploads");
});

app.post("/uploads/:videoId/complete", async (req, res) => {
  // TODO(task 11): HeadObjectCommand on uploads/<video_id> (404 { error } when its
  //   error's name is "NotFound"), then writeStatus "uploaded", sendJob, and 202 with the record.
  // TODO(task 21): with JOB_TRIGGER=event, only read and return the record.
  // TODO(task 23): getBackend().list("uploads/<video_id>") in place of HeadObject, getQueue().send.
  throw new Error("TODO(task 11): write POST /uploads/:videoId/complete");
});

app.get("/videos", async (req, res) => {
  // TODO(task 11): every status record, newest first (listStatuses).
  throw new Error("TODO(task 11): write GET /videos");
});

app.get("/videos/:videoId", async (req, res) => {
  // TODO(task 11): the record, or 404 { error }.
  throw new Error("TODO(task 11): write GET /videos/:videoId");
});

// The one error handler (as in RailSeat): Zod errors are 400, anything else a 500.
app.use((err: unknown, _req: Request, res: Response, _next: NextFunction) => {
  if (err instanceof ZodError) {
    res.status(400).json({
      error: "Invalid request",
      issues: err.issues.map((issue) => ({
        path: issue.path.join("."),
        message: issue.message,
      })),
    });
    return;
  }
  console.error(err);
  res.status(500).json({ error: "Internal error" });
});
