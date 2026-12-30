'use client'

import { useActionState, useState } from 'react'
import type { Action, Person, Reply } from '@/lib/model'
import { Portrait } from './Portrait'
import './medbay.css'

type Props = {
  injured: Person[]
  resting: Person[]
  save: Action
  children: React.ReactNode
}

// Decorative loop only. No timing data or medical measurements are used.
function Trace() {
  return (
    <div className="trace" aria-hidden="true">
      <svg viewBox="0 0 300 36" preserveAspectRatio="none">
        {[0, 100, 200].map(x => (
          <path key={x} transform={'translate(' + x + ')'}
            d="M0 21H13l4-3h3l4 3h7l4 4 5-23 5 31 5-12h10l6-6h5l5 6H100" />
        ))}
      </svg>
    </div>
  )
}

export function Medbay({ injured, resting, save, children }: Props) {
  const [ward, setWard] = useState(injured.length || !resting.length ? 'Injured' : 'Resting')
  // null selects the first entry. After a write, require a deliberate new choice.
  const [id, select] = useState<number | null>(null)
  const patients = ward === 'Injured' ? injured : resting
  const person = id === null ? patients[0] : patients.find(p => p.id === id)
  const [notice, show] = useState('')
  const [, submit, pending] = useActionState(
    async (previous: Reply, form: FormData) => {
      const result = await save(previous, form)
      show(result.message)
      if (result.ok) select(0)
      return result
    },
    { ok: false, message: '' }
  )
  function switchWard(next: string) {
    setWard(next)
    select(null)
    show('')
  }

  return (
    <section className="registry medbay">
      <div className="glass">
        <header><h1>Medbay</h1>{children}</header>
        <div className="records">
          <div className="ward">
            <h2>{ward} <span>/ {String(patients.length).padStart(2, '0')}</span></h2>
            <div className="names" key={ward}>
              {patients.map(p => (
                <button key={p.id} disabled={pending} aria-pressed={p.id === person?.id}
                  onClick={() => { select(p.id); show('') }}>
                  {p.name}
                </button>
              ))}
              {!patients.length && <p>No residents here.</p>}
            </div>
            {person && <Trace />}
          </div>
          <aside>
            {person ? (
              <>
                <Portrait key={person.id} person={person} />
                <span>#{String(person.id).padStart(3, '0')}</span>
                <strong>{person.job}</strong>
              </>
            ) : <span>{patients.length ? 'Select a name' : 'Beds free'}</span>}
          </aside>
        </div>
        <div role="status">{pending ? 'Saving...' : notice ||
          (!injured.length && !resting.length ? 'All beds free.' :
            person ? 'Ready for review' : 'Choose a ward or a resident.')}</div>
      </div>
      <form className="keys" action={submit}>
        <input type="hidden" name="id" value={person?.id ?? ''} />
        <input type="hidden" name="from" value={ward} />
        <button type="button" className="key" disabled={pending}
          aria-pressed={ward === 'Injured'} onClick={() => switchWard('Injured')}>
          Injured ({injured.length})
        </button>
        <button type="button" className="key" disabled={pending}
          aria-pressed={ward === 'Resting'} onClick={() => switchWard('Resting')}>
          Resting ({resting.length})
        </button>
        <button className="key advance" disabled={pending || !person}>
          {ward === 'Injured' ? 'Move to rest' : 'Mark healthy'}
        </button>
      </form>
    </section>
  )
}
