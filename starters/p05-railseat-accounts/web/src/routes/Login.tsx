// Route /login (task 9). The form is ready; signing in is yours.

import { useState } from 'react'
import type { FormEvent } from 'react'

export default function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    // TODO(task 9): call login(email, password) from useAuth(), then open My bookings
    //   (useNavigate). On a 401 show `Wrong email or password`.
    // TODO(task 9): after an expired session, this page shows `Please sign in again.`
    setError('TODO(task 9): sign in with POST /auth/login')
  }

  return (
    <>
      <h1>Sign in</h1>
      <form onSubmit={onSubmit}>
        <label htmlFor="email">Email</label>
        <input id="email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
        <label htmlFor="password">Password</label>
        <input id="password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} />
        <button type="submit">Sign in</button>
      </form>
      {error && <p role="alert">{error}</p>}
      {/* TODO(task 10): a `Forgot password?` link to /reset. */}
      {/* TODO(task 15): a `Sign in with Google` link to the API's /auth/google/login (BASE + path). */}
    </>
  )
}
