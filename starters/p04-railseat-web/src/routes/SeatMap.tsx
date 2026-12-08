// Every seat of one journey, coach by coach. Route: "/journeys/:journeyId/seats".
export default function SeatMap() {
  // TODO(task 9): read journeyId from the path with useParams(), and show it.
  //
  // TODO(task 12): call useSeats(journeyId). Show loading and error states.
  // Group the seats by coach, with one button per coach named like "Coach B1",
  // and keep the open coach in useState. Draw the open coach's seats as a CSS
  // grid of <button>s: 4 per row on a phone, 8 from 640 pixels, each at least
  // 44 pixels.
  // - Each seat's aria-label is "B1 seat 12, free" or "B1 seat 12, booked".
  //   Booked seats are disabled and grey.
  // - Clicking a free seat selects it: keep its seat_id (not its position) in
  //   useState, set aria-pressed on it, and show "Coach B1, seat 12 selected".
  //
  // TODO(task 13): under the map, a form with inputs labelled Name (required,
  // minLength 2) and Age (type="number", 1 to 120) and a button named Book that
  // calls useBookSeat(). Disable Book while the booking is pending.
  // - On success, call savePnr(), and show the train, coach and seat, and the
  //   PNR in <output aria-label="PNR">.
  // - On an ApiError with status 409, show "Sorry, someone else booked B1 seat
  //   12 first. Please pick another seat." (the real coach and number). On any
  //   other error, show "Booking failed. Please try again." Both go in an
  //   element with role="alert". When booking fails, clear the selection.
  return <h1>Seat map</h1>
}
