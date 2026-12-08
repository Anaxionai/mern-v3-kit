// The bookings made in this browser. Route: "/bookings".
export default function MyBookings() {
  // TODO(task 14): read the PNRs with loadPnrs() (src/pnrs.ts), and show a
  // card per PNR that calls useBooking(pnr): PNR, train, date, coach, seat and
  // the status text exactly as the API sends it, such as "confirmed".
  // - Every booking that is not "cancelled" gets a button named Cancel. It asks
  //   first with window.confirm, calls useCancelBooking(), and is disabled
  //   while the request runs.
  // - With no saved PNRs, show "No bookings yet" and a link to Search.
  // - When a PNR answers 404, say so on its card.
  return <h1>My bookings</h1>
}
