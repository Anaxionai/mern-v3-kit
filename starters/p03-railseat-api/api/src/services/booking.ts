// Booking a seat, reading a booking and cancelling it.

import type { BookingInput, BookingOut } from "../schemas.ts";

/** A new PNR: 10 characters, each picked with crypto.randomInt from A to Z and 0 to 9. */
export function newPnr(): string {
  throw new Error("TODO(task 11): write newPnr");
}

/**
 * Book one seat for one passenger. Throw NotFound for an unknown journey or a seat
 * that is not on its train, and SeatTaken when the seat is booked already.
 * Then add the seat to the journey's bookedSeats and create a confirmed Booking
 * with a new PNR, the passenger, and copies of the train number, train name,
 * date, coach and seat number.
 */
export async function bookSeat(data: BookingInput): Promise<BookingOut> {
  // TODO(task 12): claim the seat with one conditional update,
  //   Journey.updateOne({ _id, bookedSeats: { $ne: seatId } }, { $addToSet: { bookedSeats: seatId } })
  //   (modifiedCount 0 means SeatTaken), turn error code 11000 into SeatTaken, and
  //   run the update and Booking.create([...], { session }) in
  //   mongoose.connection.transaction(...), so a failed insert undoes the update.
  throw new Error("TODO(task 11): write bookSeat");
}

/** The booking with this PNR, or NotFound. */
export async function getBooking(pnr: string): Promise<BookingOut> {
  throw new Error("TODO(task 11): write getBooking");
}

/**
 * Cancel in one transaction (mongoose.connection.transaction): NotFound if there is
 * no booking, AlreadyCancelled if it is cancelled. Set status "cancelled" (keep the
 * document) and $pull the seat from the journey's bookedSeats. Pass { session } to
 * every read and write.
 */
export async function cancelBooking(pnr: string): Promise<BookingOut> {
  throw new Error("TODO(task 11): write cancelBooking");
}
