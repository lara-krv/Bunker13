'use client'

import { useActionState, useState } from 'react'
import { limit, type Action, type Stock } from '@/lib/model'
import { estimate } from '@/lib/rations'

type Props = { stock: Stock; count: number; save: Action }

export function Inventory({ stock, count, save }: Props) {
  const [reply, submit, pending] = useActionState(save, { ok: false, message: '' })
  const [values, set] = useState({
    food: String(stock.food),
    water: String(stock.water),
  })
  const [changed, dirty] = useState(false)
  const valid = Object.values(values).every((v) => /^\d{1,4}$/.test(v))
  const supply = estimate({ food: +values.food, water: +values.water }, count)
  const left = supply?.days
  function edit(key: keyof Stock, value: string) {
    set({ ...values, [key]: value })
    dirty(true)
  }

  return (
    <section className="pantry">
      <form action={submit} onSubmit={() => dirty(false)}>
        <div className="lcd">
          <h1>
            Stock <span>{count} people</span>
          </h1>
          {(['food', 'water'] as const).map((key) => {
            const n = Number(values[key])
            function step(delta: number) {
              edit(key, String(Math.max(0, Math.min(limit, (n || 0) + delta))))
            }
            return (
              <div key={key} className="quantity">
                <label htmlFor={key}>
                  {key}
                  {key === 'water' && ' (L)'}
                </label>
                <button
                  type="button"
                  disabled={pending || n <= 0}
                  aria-label={'Decrease ' + key}
                  onClick={() => step(-1)}
                >
                  −
                </button>
                <input
                  id={key}
                  type="number"
                  name={key}
                  value={values[key]}
                  onChange={(e) => edit(key, e.target.value)}
                  min="0"
                  max={limit}
                  required
                  readOnly={pending}
                />
                <button
                  type="button"
                  disabled={pending || n >= limit}
                  aria-label={'Increase ' + key}
                  onClick={() => step(1)}
                >
                  +
                </button>
              </div>
            )
          })}
          <output>
            {!valid
              ? 'Check amounts'
              : left == null
                ? 'No residents'
                : left + (left === 1 ? ' day left' : ' days left')}
          </output>
        </div>
        <div className="saveRow">
          <button className="key" disabled={pending || !valid}>
            Save
          </button>
          <span role="status">
            {pending
              ? 'Writing...'
              : changed
                ? 'Unsaved'
                : reply.message || 'Saved'}
          </span>
          <button
            type="button"
            className="key"
            disabled={pending}
            onClick={() => {
              set({ food: String(stock.food), water: String(stock.water) })
              dirty(false)
            }}
          >
            Undo
          </button>
        </div>
      </form>
      <div
        className="shelf"
        role="img"
        aria-label="A mantis on the last tin of peaches"
      >
        <i className="bulb" />
      </div>
    </section>
  )
}
