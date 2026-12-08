// The ReelPipe worker: it takes jobs from the queue and makes a thumbnail and a
// 480p copy of each video with ffmpeg. It runs in Docker (compose.yaml), where
// ffmpeg is installed.

/** Failed receives before the job is marked failed and left to the dead-letter queue. */
export const MAX_ATTEMPTS = Number(process.env.MAX_ATTEMPTS ?? 3);
/** A wait before ffmpeg, for the stop and kill tests of task 22 only. */
export const SLOW_SECONDS = Number(process.env.SLOW_SECONDS ?? 0);

/**
 * One video: writeStatus "processing"; a temporary folder
 * (mkdtemp(join(tmpdir(), "reelpipe-"))); download the original with
 * pipeline(Body, createWriteStream(...)); runFfmpeg for thumb.jpg and for
 * 480p.mp4 (-crf 28, -movflags +faststart); upload both to outputs/<video_id>/;
 * writeStatus "ready" with outputs. Remove the folder in finally.
 * TODO(task 12): write it.
 * TODO(task 22): wait SLOW_SECONDS before ffmpeg.
 * TODO(task 23): getBackend().get and put instead of the S3 calls.
 */
export async function processVideo(
  videoId: string,
  key: string,
  attempt: number,
): Promise<void> {
  throw new Error(
    `TODO(task 12): process ${videoId} (${key}, attempt ${attempt}, ${SLOW_SECONDS} s)`,
  );
}

// TODO(task 12): the loop. ReceiveMessageCommand on QUEUE_URL (WaitTimeSeconds 20,
//   MaxNumberOfMessages 1, MessageSystemAttributeNames ["ApproximateReceiveCount"]);
//   for each message, processVideo, and only then DeleteMessageCommand. On an
//   error: writeStatus "failed" with the error text, delete it, keep looping.
// TODO(task 14): retries instead: before MAX_ATTEMPTS, ChangeMessageVisibility with
//   backoffSeconds(attempt); on the last attempt, "failed" and visibility 0. Skip a
//   job whose status is already "ready" (delete its message).
// TODO(task 22): SIGTERM: stop receiving (an AbortController's signal on the
//   receive), keep the message in flight, and give it back (visibility 0) and
//   process.exit(1) if it is still running after 25 seconds.
// TODO(task 23): getQueue() and its Job instead of the SQS calls.
console.log(
  `TODO(task 12): the worker loop (up to ${MAX_ATTEMPTS} attempts per job)`,
);
