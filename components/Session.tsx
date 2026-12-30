'use client'

import { useActionState } from 'react'
import { reset, start } from '@/app/actions'

export function Entry() {
  const [message, action, pending] = useActionState(start, '')
  return <section className="entrance">
    <form action={action}>
      <small>WIEN / DAY 37</small>
      <h1>BUNKER 13</h1>
      <p>One bunker per browser. Your demo expires after 24 hours. Use fictional names only.</p>
      <button className="key" disabled={pending}>{pending ? 'Connecting...' : 'Enter bunker'}</button>
      <p role="status">{message}</p>
    </form>
  </section>
}

export function Reset() {
  const [reply, action, pending] = useActionState(reset, { ok: false, message: '' })
  return <form className="restore" action={action} onSubmit={e => {
    if (!window.confirm('Restore all 12 residents and starting supplies? Your changes will be lost.'))
      e.preventDefault()
  }}>
    <span role="status">{reply.message}</span>
    <button name="confirm" value="yes" disabled={pending}>Reset bunker</button>
  </form>
}
