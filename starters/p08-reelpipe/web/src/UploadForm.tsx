// The upload form (task 10). The labels and names are the course's UI contract.
import type { ReactNode } from 'react'

/**
 * A file input labelled "Video file" (accept="video/*") and a button "Upload".
 * On submit: createUpload, then putWithProgress, showing
 * <progress value={progress} max={1} aria-label="Upload progress" /> while it runs
 * (its role is progressbar). When the PUT ends, show "Uploaded <video_id>" and enable
 * the button again; show an error in an element with role="alert".
 * TODO(task 10): write it.
 * TODO(task 11): call completeUpload after the PUT.
 * TODO(task 13): queryClient.invalidateQueries({ queryKey: ['videos'] }) when it is done.
 */
export function UploadForm(): ReactNode {
  throw new Error('TODO(task 10): write the upload form')
}
