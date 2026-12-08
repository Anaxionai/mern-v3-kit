// Route /signup (task 7). The form is ready; sending it is yours.

import { useState } from 'react'
import type { FormEvent } from 'react'

export default function Signup() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [message, setMessage] = useState('')

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    // TODO(task 7): POST /auth/signup { email, password } with api() from
    //   ../api/client. On 201, say "Check your email". On an error, show its message.
    setMessage('TODO(task 7): send this form to POST /auth/signup')
  }

  return (
    <>
      <h1>Create an account</h1>
      <form onSubmit={onSubmit}>
        <label htmlFor="email">Email</label>
        <input id="email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
        <label htmlFor="password">Password</label>
        <input id="password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} />
        <button type="submit">Sign up</button>
      </form>
      {message && <p role="status">{message}</p>}
    </>
  )
}
