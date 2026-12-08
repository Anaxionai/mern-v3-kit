// The trains for one search. Route: "/results?from=NDLS&to=BCT&date=2026-12-01".
export default function Results() {
  // TODO(task 9): read from, to and date with useSearchParams(), and make the
  // <h1> say "NDLS to BCT on 2026-12-01" from those values. Add a <Link> named
  // "Choose seats" to /journeys/test-journey/seats (real journey ids come in
  // task 12).
  //
  // TODO(task 10): when the page opens, call api<TrainResult[]>() for
  // /trains/search with the URL's from, to and date, and log the answer with
  // console.log.
  //
  // TODO(task 11): check the URL's values with searchSchema. If they fail,
  // show the problem and a link back to Search instead of calling the API.
  //
  // TODO(task 12): replace the call from task 10 with a TrainList component
  // that calls useTrainSearch(). Show loading and error states and the text
  // "No trains on this date" for an empty list, and give each train a link
  // "Choose seats" to /journeys/<its journey_id>/seats.
  return <h1>Results</h1>
}
