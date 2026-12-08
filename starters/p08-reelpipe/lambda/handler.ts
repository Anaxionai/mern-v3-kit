// The upload trigger (task 21): S3 calls this function for each new object under
// uploads/, and it queues the job, so the browser need not call complete.
// It stays AWS-only and uses the SDK directly (no storage interface).
// Built by npm run build:lambda to lambda/dist/handler.mjs (git ignores dist/).

/** The part of an S3 event that the function reads. */
export type S3Event = { Records: { s3: { object: { key: string } } }[] };

// TODO(task 21): an S3Client and an SQSClient here, outside the handler (with the
//   options from api/src/aws.ts), so a warm start reuses them. BUCKET and QUEUE_URL
//   from process.env.

/**
 * The video ids in an event: decode each key with decodeURIComponent(key.replaceAll("+", " ")),
 * keep only keys under uploads/, and return what follows uploads/.
 * TODO(task 21): write it.
 */
export function videoIds(event: S3Event): string[] {
  throw new Error("TODO(task 21): write videoIds");
}

/**
 * For each id: skip it when status/<id>.json exists (HeadObjectCommand), else
 * write status "uploaded" and send the job. Return { queued: [the ids sent] }.
 * TODO(task 21): write it.
 */
export async function handler(event: S3Event): Promise<{ queued: string[] }> {
  throw new Error("TODO(task 21): write handler");
}
