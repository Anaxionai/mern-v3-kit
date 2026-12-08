// TanStack Query hooks: every piece of server data the pages use.
// Each hook calls api() from ./client.ts. Write them with useQuery,
// useMutation and useQueryClient from '@tanstack/react-query'.
import type { UseMutationResult, UseQueryResult } from '@tanstack/react-query'
import type { ApiError, Booking, Seat, TrainResult } from './client'

// Trains from `from` to `to` on `date`: GET /trains/search.
export function useTrainSearch(from: string, to: string, date: string): UseQueryResult<TrainResult[]> {
  // TODO(task 12): useQuery with the key ['search', from, to, date] and a
  // queryFn that calls api(). Choose a staleTime and give your reason in a
  // comment next to it.
  throw new Error(`TODO(task 12): search the trains from ${from} to ${to} on ${date}`)
}

// Every seat of one journey: GET /journeys/:journeyId/seats.
export function useSeats(journeyId: string): UseQueryResult<Seat[]> {
  // TODO(task 12): useQuery with the key ['seats', journeyId], with journeyId
  // exactly as the URL gives it (an ObjectId as text). Choose a staleTime and
  // give your reason in a comment next to it.
  throw new Error(`TODO(task 12): load the seats of journey ${journeyId}`)
}

// What the Book button sends, and what onMutate hands to onError.
export type BookSeatInput = { seat_id: string; passenger: { name: string; age: number } }
export type BookSeatContext = { previous: Seat[] | undefined }

// Book one seat on this journey: POST /bookings, optimistically.
export function useBookSeat(
  journeyId: string,
): UseMutationResult<Booking, ApiError, BookSeatInput, BookSeatContext> {
  // TODO(task 13): useMutation. Its mutationFn posts
  // { journey_id, seat_id, passenger: { name, age } } to /bookings with api().
  // - onMutate: cancel the ['seats', journeyId] queries, save the seats from
  //   getQueryData, set the chosen seat's booked to true with setQueryData (a
  //   new array), and return { previous }.
  // - onError: put `previous` back with setQueryData.
  // - onSettled: invalidate ['seats', journeyId], so the map shows the
  //   server's truth.
  throw new Error(`TODO(task 13): book a seat on journey ${journeyId}`)
}

// One booking by its PNR: GET /bookings/:pnr.
export function useBooking(pnr: string): UseQueryResult<Booking> {
  // TODO(task 14): useQuery with the key ['booking', pnr].
  throw new Error(`TODO(task 14): load booking ${pnr}`)
}

// Cancel a booking by its PNR: DELETE /bookings/:pnr. The answer is the
// cancelled booking, with its journey_id.
export function useCancelBooking(): UseMutationResult<Booking, ApiError, string> {
  // TODO(task 14): useMutation whose mutationFn sends the DELETE. Start with no
  // onSuccess (step 1), find the stale-data bug, then, on success, invalidate
  // ['booking', pnr] and ['seats', journey_id].
  throw new Error('TODO(task 14): cancel a booking')
}
