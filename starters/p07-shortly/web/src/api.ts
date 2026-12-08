// Calls to Shortly's API (task 25).
// The address comes from VITE_API_URL in web/.env (copy web/.env.example).
export const API_URL: string = import.meta.env.VITE_API_URL ?? 'http://localhost:8080'

// One India day of clicks: day is "YYYY-MM-DD".
export type DayClicks = { day: string; clicks: number }

// The answer of GET /links/:code/stats.
export type LinkStats = {
  code: string
  url: string
  clicks: number
  created_at: string
  expires_at: string | null
  per_day: DayClicks[]
}

// One row of GET /stats/top.
export type TopLink = { code: string; url: string; clicks: number }

// GET /links/:code/stats. Throws an Error when the answer is not OK (404 for an unknown code).
export async function fetchStats(code: string): Promise<LinkStats> {
  throw new Error(`TODO(task 25): fetch ${API_URL}/links/${code}/stats`)
}

// GET /stats/top?limit=... Throws an Error when the answer is not OK.
export async function fetchTop(limit = 10): Promise<TopLink[]> {
  throw new Error(`TODO(task 25): fetch ${API_URL}/stats/top?limit=${limit}`)
}
