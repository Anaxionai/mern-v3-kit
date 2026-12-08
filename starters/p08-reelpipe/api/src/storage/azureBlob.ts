// Azure Blob Storage on Azurite, container reelpipe-uploads, from AZURE_STORAGE_CONNECTION_STRING. presignUpload: generateSasUrl with BlobSASPermissions.parse("cw"), a 10-minute expiry, and headers Content-Type and x-ms-blob-type: BlockBlob. get returns null for a RestError with statusCode 404.
// Import the interface with `import type`, so this file and backend.ts do not load each other at run time.

import type { StorageBackend, UploadTarget } from "./backend.ts";

export class AzureBlobBackend implements StorageBackend {
  // TODO(task 24): make the client once, as a field.

  async presignUpload(
    key: string,
    contentType: string,
    expiresS: number,
  ): Promise<UploadTarget> {
    throw new Error("TODO(task 24): write AzureBlobBackend.presignUpload");
  }

  async get(key: string): Promise<Uint8Array | null> {
    throw new Error("TODO(task 24): write AzureBlobBackend.get");
  }

  async put(
    key: string,
    data: Uint8Array | string,
    contentType: string,
  ): Promise<void> {
    throw new Error("TODO(task 24): write AzureBlobBackend.put");
  }

  async list(prefix: string): Promise<string[]> {
    throw new Error("TODO(task 24): write AzureBlobBackend.list");
  }
}
