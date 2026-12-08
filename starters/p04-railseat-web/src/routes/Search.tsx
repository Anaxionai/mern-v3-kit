// The first page: where a passenger starts a search. Route: "/".
export default function Search() {
  // TODO(task 11): a form with controlled inputs labelled From, To and Date
  // (type="date"), each with a <label>, and a button named Search.
  // - On submit, call e.preventDefault() and searchSchema.safeParse(...).
  // - If it fails, show each message under its own field, linked from the
  //   input with aria-describedby.
  // - If it passes, navigate (useNavigate) to
  //   '/results?' + new URLSearchParams(result.data).
  return <h1>Search trains</h1>
}
