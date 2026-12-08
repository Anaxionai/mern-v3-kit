// Guards a page by role (task 13). The API is still the real guard: this only
// hides what a role may not use.

import type { ReactNode } from 'react'
import type { Role } from '../api/client'

export default function RequireAuth(props: { roles: Role[]; children: ReactNode }) {
  // TODO(task 13): read the user with useAuth(). Nobody signed in:
  //   <Navigate to="/login" replace />. A role not in props.roles: <Forbidden />.
  //   Otherwise render the children, as below.
  return <>{props.children}</>
}
