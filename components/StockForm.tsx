'use client'

import { useActionState, useState } from 'react'
import { save } from '@/app/actions'
import { days } from '@/lib/days'

type Props = { food: number, water: number, count: number }

export default function StockForm(props: Props) {
  const [message, submit, pending] = useActionState(save, '')
  const [edited, setEdited] = useState(false)
  const [food, setFood] = useState(String(props.food))
  const [water, setWater] = useState(String(props.water))

  const valid = [food, water].every(v => /^\d{1,4}$/.test(v))
  const left = days(Number(food), Number(water), props.count)
  const estimate = valid ? 'Full days left: ' + left : 'Check amounts'

  let status = message
  if (edited) status = 'Unsaved'
  if (pending) status = 'Saving…'

  return (
    <form action={submit} onChange={() => setEdited(true)}
      onSubmit={() => setEdited(false)}>
      <label>Food (portions)
        <input name="food" value={food} readOnly={pending}
          onChange={e => setFood(e.target.value)} />
      </label>
      <label>Water (L)
        <input name="water" value={water} readOnly={pending}
          onChange={e => setWater(e.target.value)} />
      </label>
      <output>{estimate}</output>
      <button disabled={pending}>Save</button>
      <span role="status">{status}</span>
    </form>
  )
}
