// Running ffmpeg from Node (task 12), as in the streams card.

/**
 * Spawn ffmpeg -hide_banner -y ...args (spawn from node:child_process). Resolve on
 * exit code 0; otherwise reject with an Error whose message is the last line of
 * stderr (ffmpeg's real reason). Also reject on the "error" event (no ffmpeg at all).
 * TODO(task 12): write it.
 */
export function runFfmpeg(args: string[]): Promise<void> {
  throw new Error(`TODO(task 12): write runFfmpeg (${args.length} args)`);
}
