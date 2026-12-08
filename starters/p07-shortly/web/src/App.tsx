// Shortly's analytics page (task 25). api.ts and days.ts hold the helpers.
// The labels and texts below come from the UI contract: tests find them by role,
// label and text, so keep them exactly.
//
// TODO(task 25): the heading "Top links" and a table with the headers "Code", "Target" and
//   "Clicks", fed by useQuery (TanStack Query) with fetchTop(), with loading and error text.
// TODO(task 25): an input labelled "Short code" and a button "Show clicks". Then one bar per
//   day from fillDays(per_day) (a div whose width follows the count, or Recharts from P2).
// TODO(task 25): under the bars, a visible caption that starts with "Clicks per day", such as
//   "Clicks per day for abc1234: 12 clicks over 3 days" (text on the page, not an aria-label).
function App() {
  return (
    <main>
      <p>TODO(task 25): build the analytics page.</p>
    </main>
  )
}

export default App
