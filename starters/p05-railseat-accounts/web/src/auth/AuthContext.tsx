// The signed-in user for the whole app (task 9). Wrap <App /> in <AuthProvider>
// inside <BrowserRouter> in main.tsx (STARTER-WEB.md).

import { createContext, useContext } from 'react'
import type { ReactNode } from 'react'
import type { AuthUser } from '../api/client'

export type AuthState = {
  user: AuthUser | null
  login: (email: string, password: string) => Promise<void>
  logout: () => Promise<void>
}

const AuthContext = createContext<AuthState | null>(null)

export function AuthProvider({ children }: { children: ReactNode }) {
  // TODO(task 9): keep `user` in state. On start, call refreshSession() once and
  //   show `Loading` until it has finished (signed in or not). React's
  //   development mode runs a start-up effect twice: refreshSession() must return
  //   the same promise to both calls.
  // TODO(task 9): login() posts /auth/login, calls setToken() and sets the user.
  //   logout() posts /auth/logout, then setToken(null), clears the user and runs
  //   queryClient.clear() (useQueryClient()).
  const value: AuthState = {
    user: null,
    login: async (_email, _password) => {
      throw new Error('TODO(task 9): write login')
    },
    logout: async () => {
      throw new Error('TODO(task 9): write logout')
    },
  }
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth(): AuthState {
  const auth = useContext(AuthContext)
  if (!auth) throw new Error('useAuth needs <AuthProvider> around the app')
  return auth
}
