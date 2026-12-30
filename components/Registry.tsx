'use client'

import { useActionState, useEffect, useState, useRef } from 'react'
import { jobs, states, capacity, type Action, type Person } from '@/lib/model'
import { Portrait } from './Portrait'

type Mode = 'add' | 'edit' | 'remove'
type Props = { people: Person[]; save: Action }

export function Registry({ people, save }: Props) {
  const directory = useRef<HTMLDivElement>(null)
  const [id, select] = useState(0)
  const [mode, change] = useState<Mode | null>(null)
  const [notice, show] = useState('')
  const person =
    id === -1 ? people.at(-1) : (people.find((p) => p.id === id) ?? people[0])
  const [reply, submit, pending] = useActionState(
    async (previous: { ok: boolean; message: string }, data: FormData) => {
      const result = await save(previous, data)
      if (result.ok && data.get('op') === 'add') select(-1)
      return result
    },
    { ok: false, message: '' }
  )
  useEffect(() => {
    if (reply.ok) {
      change(null)
      show(reply.message)
    } else show(reply.message)
  }, [reply])

  useEffect(() => {
    if (!mode)
      directory.current
        ?.querySelector('[aria-pressed=true]')
        ?.scrollIntoView({ block: 'nearest' })
  }, [mode, person?.id])

  function choose(mode: Mode | null) {
    show('')
    change(mode)
  }
  const editing = mode === 'edit' ? person : undefined
  return (
    <section className="registry">
      <div className="glass">
        <h1>
          Roster{' '}
          <span>
            {people.length}/{capacity}
          </span>
        </h1>
        {!mode ? (
          <div className="records">
            <div className="names" ref={directory}>
              {people.map((p) => (
                <button
                  key={p.id}
                  aria-pressed={p.id === person?.id}
                  onClick={() => {
                    select(p.id)
                    show('')
                  }}
                >
                  {p.name}
                </button>
              ))}
              {!person && <p>No entries.</p>}
            </div>
            {person && (
              <aside>
                <Portrait key={person.id} person={person} />
                <span>#{String(person.id).padStart(3, '0')}</span>
                <strong>{person.job}</strong>
                {person.status}
              </aside>
            )}
          </div>
        ) : (
          <form key={mode} action={submit} onChange={() => show('')}>
            <input type="hidden" name="op" value={mode} />
            <input type="hidden" name="id" value={person?.id ?? ''} />
            {mode === 'remove' ? (
              <p>Remove {person?.name} from the roster?</p>
            ) : (
              <>
                <label>
                  Name{' '}
                  <input
                    autoFocus
                    required
                    maxLength={28}
                    name="name"
                    defaultValue={editing?.name}
                  />
                </label>
                <label>
                  Job{' '}
                  <select name="job" defaultValue={editing?.job ?? 'Other'}>
                    {jobs.map((j) => (
                      <option key={j}>{j}</option>
                    ))}
                  </select>
                </label>
                <label>
                  Status{' '}
                  <select name="status" defaultValue={editing?.status}>
                    {states.map((s) => (
                      <option key={s}>{s}</option>
                    ))}
                  </select>
                </label>
              </>
            )}
            <div className="choices">
              <button disabled={pending}>
                {mode === 'remove' ? 'Confirm' : 'Save'}
              </button>
              <button
                disabled={pending}
                type="button"
                onClick={() => choose(null)}
              >
                Cancel
              </button>
            </div>
          </form>
        )}
        <div role="status">
          {pending
            ? 'Writing...'
            : notice ||
              (!mode &&
                (people.length === capacity
                  ? 'Bunker full.'
                  : people.length > 5
                    ? 'Scroll for more'
                    : ''))}
        </div>
      </div>
      <div className="keys">
        <button
          className="key"
          disabled={!!mode || people.length >= capacity}
          onClick={() => choose('add')}
        >
          Add
        </button>
        <button
          className="key"
          disabled={!!mode || !person}
          onClick={() => choose('edit')}
        >
          Edit
        </button>
        <button
          className="key"
          disabled={!!mode || !person}
          onClick={() => choose('remove')}
        >
          Remove
        </button>
      </div>
    </section>
  )
}
