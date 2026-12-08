// Route /verify?token=... (task 7): the link in the verification email opens it.

import { useState } from 'react'
import { useSearchParams } from 'react-router'

export default function Verify() {
  const [params] = useSearchParams()
  const token = params.get('token') ?? ''
  const [message, setMessage] = useState('')

  function verify() {
    // TODO(task 7): POST /auth/verify { token } with api(). On 204, say the email is
    //   verified and link to /login. On 400, show the error's message.
    setMessage('TODO(task 7): send the token to POST /auth/verify')
  }

  return (
    <>
      <h1>Verify your email</h1>
      <button type="button" onClick={verify} disabled={!token}>
        Verify email
      </button>
      {message && <p role="status">{message}</p>}
    </>
  )
}
