// Each video's status is one JSON record at status/<video_id>.json in the bucket.
// There is no database.

export type VideoStatus = "uploaded" | "processing" | "ready" | "failed";

/** A status record. outputs, error and attempt are added when they apply. */
export type StatusRecord = {
  video_id: string;
  status: VideoStatus;
  updated_at: string;
  outputs?: { thumb: string; video: string };
  error?: string;
  attempt?: number;
};

/**
 * Save { video_id, status, updated_at (now, ISO), ...fields } as JSON at
 * status/<video_id>.json, and return the record.
 * TODO(task 11): write it with PutObjectCommand.
 * TODO(task 23): with getBackend().put(...) instead.
 */
export async function writeStatus(
  videoId: string,
  status: VideoStatus,
  fields: Partial<StatusRecord> = {},
): Promise<StatusRecord> {
  throw new Error("TODO(task 11): write writeStatus");
}

/**
 * The record, or null when there is none (the S3 error's name is "NoSuchKey").
 * TODO(task 11): write it. TODO(task 23): getBackend().get(...) gives null itself.
 */
export async function readStatus(
  videoId: string,
): Promise<StatusRecord | null> {
  throw new Error("TODO(task 11): write readStatus");
}

/**
 * Every record under status/, newest updated_at first.
 * TODO(task 11): write it with ListObjectsV2Command and readStatus.
 */
export async function listStatuses(): Promise<StatusRecord[]> {
  throw new Error("TODO(task 11): write listStatuses");
}
