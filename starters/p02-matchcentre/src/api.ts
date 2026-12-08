// Reading the replay server from the course kit (tools/cricket-replay).

import type { MatchMeta, MatchState } from './types'

/**
 * Where the replay server runs. If you start it with --port, put
 * VITE_FEED_URL=http://localhost:<port> in matchcentre/.env.local (Git leaves
 * it out) and restart `npm run dev`.
 */
export const FEED = import.meta.env.VITE_FEED_URL ?? 'http://localhost:8765'

/**
 * GET /live: the match so far, with the balls grouped by innings.
 * Pass `signal` on to fetch, so an effect's clean-up can cancel the request.
 * Throws an Error when the answer is not ok, such as a 404 or a 500.
 */
export async function fetchLive(signal?: AbortSignal): Promise<MatchState> {
  throw new Error('TODO(task 12): write fetchLive')
}

/**
 * GET /meta: the teams, the venue and the other match details.
 * Takes a signal and throws when the answer is not ok, like fetchLive.
 */
export async function fetchMeta(signal?: AbortSignal): Promise<MatchMeta> {
  throw new Error('TODO(task 12): write fetchMeta')
}
