'use client'

import { useActionState } from 'react'
import { register } from '@/app/actions'

export default function Arrival() {
  const [message, submit, pending] = useActionState(register, '')
  return (
    <form action={submit}>
      <label>Name <input name="name" required maxLength={28} /></label>
      <label>Status
        <select name="status">
          <option>Healthy</option>
          <option>Resting</option>
          <option>Injured</option>
        </select>
      </label>
      <button disabled={pending}>Add resident</button>
      <output>{message}</output>
    </form>
  )
}
