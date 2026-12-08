// The web app's calls to the ReelPipe API. API is the one API address (VITE_API_URL in web/.env overrides it).
export const API = import.meta.env.VITE_API_URL ?? 'http://localhost:3000'

/** Where to PUT the file, and the headers to send with it unchanged. */
export type UploadTarget = { url: string; headers: Record<string, string> }
export type CreatedUpload = { video_id: string; upload: UploadTarget }

// TODO(task 13): type VideoStatus ('uploaded' | 'processing' | 'ready' | 'failed') and
//   a type Video that matches your status record (video_id, status, updated_at, and the
//   optional error and outputs).

/**
 * POST /uploads with the file's name, type and size ({ filename, content_type, size }),
 * and return the answer. Throw an Error with the API's { error } on a non-2xx answer.
 * TODO(task 10): write it.
 */
export async function createUpload(file: File): Promise<CreatedUpload> {
  throw new Error(`TODO(task 10): ask ${API} for an upload URL for ${file.name}`)
}

// TODO(task 11): completeUpload(videoId): POST /uploads/<videoId>/complete after the PUT.
// TODO(task 13): listVideos(): GET /videos.
