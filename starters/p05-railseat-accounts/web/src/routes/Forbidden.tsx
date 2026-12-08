// Ready: the page a role sees when it may not open a page (task 13).

import { Link } from 'react-router'

export default function Forbidden() {
  return (
    <>
      <h1>You do not have access to this page</h1>
      <Link to="/">Back to Search</Link>
    </>
  )
}
