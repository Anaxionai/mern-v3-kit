// Google Cloud Storage on fake-gcs-server, bucket reelpipe-uploads. Data calls: new Storage({ projectId, apiEndpoint: STORAGE_EMULATOR_HOST, authClient: new PassThroughClient() }). presignUpload: read GCS_SIGNING_KEY_FILE here, not in the constructor (the worker container has no key file), then a second Storage with those credentials, getSignedUrl v4 write. get returns null when the error's code is 404.
// Import the interface with `import type`, so this file and backend.ts do not load each other at run time.

import type { StorageBackend, UploadTarget } from "./backend.ts";

export class GcsBackend implements StorageBackend {
  // TODO(task 25): make the client once, as a field.

  async presignUpload(
    key: string,
    contentType: string,
    expiresS: number,
  ): Promise<UploadTarget> {
    throw new Error("TODO(task 25): write GcsBackend.presignUpload");
  }

  async get(key: string): Promise<Uint8Array | null> {
    throw new Error("TODO(task 25): write GcsBackend.get");
  }

  async put(
    key: string,
    data: Uint8Array | string,
    contentType: string,
  ): Promise<void> {
    throw new Error("TODO(task 25): write GcsBackend.put");
  }

  async list(prefix: string): Promise<string[]> {
    throw new Error("TODO(task 25): write GcsBackend.list");
  }
}
