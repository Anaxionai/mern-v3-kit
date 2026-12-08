// fetch cannot report upload progress, but XMLHttpRequest can (task 10).

/**
 * PUT file to url with each header in headers, calling onProgress(e.loaded / e.total)
 * from xhr.upload.onprogress. Resolve on a 2xx load; reject on error or another status.
 * TODO(task 10): write it.
 */
export function putWithProgress(
  url: string,
  headers: Record<string, string>,
  file: File,
  onProgress: (fraction: number) => void,
): Promise<void> {
  void headers
  void onProgress
  throw new Error(`TODO(task 10): PUT ${file.name} to ${url}`)
}
