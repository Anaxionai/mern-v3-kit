// Route /reset (task 10): one page, two states.

import { useState } from 'react'
import type { FormEvent } from 'react'

export default function ResetPassword() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [message, setMessage] = useState('')

  // TODO(task 10): without ?token (useSearchParams) show only the email form;
  //   with a token show only the new-password form. Both are shown until then.

  function askForLink(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    // TODO(task 10): POST /auth/forgot { email } and show the reply's message.
    setMessage('TODO(task 10): send this form to POST /auth/forgot')
  }

  function setNewPassword(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    // TODO(task 10): 10 or more characters, then POST /auth/reset { token, password }.
    //   On 204 link to /login; on 400 show `This link is invalid or has expired.`
    setMessage('TODO(task 10): send the new password to POST /auth/reset')
  }

  return (
    <>
      <h1>Reset your password</h1>
      <form onSubmit={askForLink}>
        <label htmlFor="email">Email</label>
        <input id="email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
        <button type="submit">Send reset link</button>
      </form>
      <form onSubmit={setNewPassword}>
        <label htmlFor="password">New password</label>
        <input id="password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} />
        <button type="submit">Set password</button>
      </form>
      {message && <p role="status">{message}</p>}
    </>
  )
}
