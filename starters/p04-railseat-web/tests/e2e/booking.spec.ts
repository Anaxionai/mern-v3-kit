import { test } from '@playwright/test'

// The end-to-end tests of the booking flow (task 16).
// They need the lab's MongoDB, your seeded API, and journeys from NDLS to BCT
// in the next few days (the seed from P3 makes 60 days of them).
// Run them with: npm run e2e
// Find elements only with getByRole, getByLabel and getByText, and never use
// waitForTimeout or a CSS class. Change `test.skip` to `test` when you write one.

const API = process.env.API_URL ?? 'http://localhost:3000'

// The date 3 days from today as YYYY-MM-DD, in local time.
function inThreeDays(): string {
  // TODO(task 16): compute the date. Never type a fixed date: it will pass.
  throw new Error('TODO(task 16): return the date 3 days from today')
}

test.skip('book and cancel', async () => {
  // TODO(task 16), with the `page` fixture:
  // - open /, fill From, To and Date with getByLabel, press Search, and expect
  //   the heading "NDLS to BCT on <date>"; click the first "Choose seats" link;
  // - click the first free seat (getByRole('button', { name: /, free$/ }).first()),
  //   fill Name and Age, press Book ({ name: 'Book', exact: true }), and expect
  //   getByLabel('PNR') to match /^[A-Z0-9]{10}$/;
  // - click My bookings, accept the confirm with
  //   page.once('dialog', (d) => d.accept()), press Cancel, expect "cancelled".
  throw new Error(`TODO(task 16): book NDLS to BCT on ${inThreeDays()}`)
})

test.skip('lost race', async () => {
  // TODO(task 16), with the `request` and `page` fixtures:
  // - call `${API}/trains/search` and `${API}/journeys/<id>/seats` to pick a
  //   free seat; open its seat map and press its Coach button;
  // - when the seat's button ("<coach> seat <number>, free") is visible, book
  //   that seat with request.post to `${API}/bookings`; then select it in the
  //   page, fill the form and press Book;
  // - expect the alert "Sorry, someone else booked <coach> seat <number> first.
  //   Please pick another seat.", the seat's button disabled, and no PNR.
  throw new Error(`TODO(task 16): lose a race against ${API}`)
})
