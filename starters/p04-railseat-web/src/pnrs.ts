// The PNRs booked in this browser, kept in localStorage under the key
// 'railseat.pnrs' as a JSON list, until P5 brings sign-in. Never keep a token
// or a password in localStorage.

// Every saved PNR, newest last. An empty list when there are none.
export function loadPnrs(): string[] {
  // TODO(task 13): JSON.parse(localStorage.getItem('railseat.pnrs') ?? '[]')
  throw new Error('TODO(task 13): load the saved PNRs')
}

// Add one PNR to the saved list.
export function savePnr(pnr: string): void {
  // TODO(task 13): load the list, add `pnr`, and save the list with
  // localStorage.setItem('railseat.pnrs', JSON.stringify(...)).
  throw new Error(`TODO(task 13): save ${pnr}`)
}
