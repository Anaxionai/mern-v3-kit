// Storage behind one interface (task 23). The API and the worker call only these
// four methods through getBackend(), so they never know which cloud they use.

/** Where the browser uploads one file, and the headers it must send unchanged. */
export type UploadTarget = { url: string; headers: Record<string, string> };

/** What every storage adapter can do. Keys look like uploads/<video_id>. */
export interface StorageBackend {
  /** A URL that allows one PUT of key, with this content type, for expiresS seconds. */
  presignUpload(
    key: string,
    contentType: string,
    expiresS: number,
  ): Promise<UploadTarget>;
  /** The object's bytes, or null when there is no object with this key (on every cloud). */
  get(key: string): Promise<Uint8Array | null>;
  /** Save data at key, replacing any object already there. */
  put(
    key: string,
    data: Uint8Array | string,
    contentType: string,
  ): Promise<void>;
  /** Every key that starts with prefix, or [] when there is none. */
  list(prefix: string): Promise<string[]>;
}

/**
 * The adapter for one name: "s3" gives an S3Backend (./s3.ts); an unknown name throws.
 * TODO(task 23): write it. TODO(task 24): "azure" (./azureBlob.ts). TODO(task 25): "gcs" (./gcs.ts).
 */
export function backendFor(name: string): StorageBackend {
  throw new Error("TODO(task 23): write backendFor");
}

/**
 * One shared adapter for the whole process: backendFor(process.env.STORAGE ?? "s3"),
 * made on the first call.
 * TODO(task 23): write it.
 */
export function getBackend(): StorageBackend {
  throw new Error("TODO(task 23): write getBackend");
}
