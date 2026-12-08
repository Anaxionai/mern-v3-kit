// The RailSeat API from P3. Start the lab's MongoDB, then the API in
// railseat/api/ with:
//   npm run dev
// VITE_API_URL (in a web/.env file) can point at another address; without it
// the app calls http://localhost:3000.
export const BASE: string = import.meta.env.VITE_API_URL ?? 'http://localhost:3000'

// An answer from the API that is not 2xx, with its HTTP status (400, 404, 409 ...).
export class ApiError extends Error {
  status: number

  constructor(status: number, message: string) {
    super(message)
    this.name = 'ApiError'
    this.status = status
  }
}

// The API's JSON, with the same field names as the types in your API's
// railseat/api/src/schemas.ts. If you changed a type there, change it here.
// Every id is a MongoDB ObjectId sent as text, so it is a string here.

// One journey in the search results (TrainResult).
export type TrainResult = {
  journey_id: string
  train_number: string
  train_name: string
  departs: string // "HH:MM" at the From station
  arrives: string // "HH:MM" at the To station
  free_seats: number
}

// One seat of a journey (SeatOut).
export type Seat = {
  seat_id: string
  coach: string // such as "B1"
  travel_class: string // such as "3A"
  number: number
  booked: boolean
}

// One booking (BookingOut).
export type Booking = {
  pnr: string
  status: string // "confirmed" or "cancelled" (P6 adds "pending_payment")
  journey_id: string
  travel_date: string // "2026-12-01"
  train_number: string
  train_name: string
  coach: string
  seat_number: number
  passenger_name: string
}

// The body of POST /bookings (bookingIn).
export type BookingIn = {
  journey_id: string
  seat_id: string
  passenger: { name: string; age: number }
}

// Call the API and return its JSON as type T, for example:
//   const trains = await api<TrainResult[]>('/trains/search?from=NDLS&to=BCT&date=2026-12-01')
export async function api<T>(path: string, init?: RequestInit): Promise<T> {
  // TODO(task 10): fetch BASE + path with init.
  // - When init has a body, send the header 'Content-Type: application/json'.
  // - If the response is not ok, throw new ApiError(res.status, ...) with the
  //   body's `error` text as the message (every error body is { error }). If
  //   the body is not JSON, use res.statusText.
  // - Otherwise return await res.json().
  throw new Error(`TODO(task 10): fetch ${BASE}${path} (${init?.method ?? 'GET'})`)
}
