// Amazon S3 on Floci: every S3 call of the API and the worker moves here. Use the client options from aws.ts; get returns null for NoSuchKey.
// Import the interface with `import type`, so this file and backend.ts do not load each other at run time.

import type { StorageBackend, UploadTarget } from "./backend.ts";

export class S3Backend implements StorageBackend {
  // TODO(task 23): make the client once, as a field.

  async presignUpload(
    key: string,
    contentType: string,
    expiresS: number,
  ): Promise<UploadTarget> {
    throw new Error("TODO(task 23): write S3Backend.presignUpload");
  }

  async get(key: string): Promise<Uint8Array | null> {
    throw new Error("TODO(task 23): write S3Backend.get");
  }

  async put(
    key: string,
    data: Uint8Array | string,
    contentType: string,
  ): Promise<void> {
    throw new Error("TODO(task 23): write S3Backend.put");
  }

  async list(prefix: string): Promise<string[]> {
    throw new Error("TODO(task 23): write S3Backend.list");
  }
}
