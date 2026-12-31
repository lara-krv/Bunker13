import { days } from '@/lib/days'

type Props = { food: number, water: number, count: number }

export default function Summary({ food, water, count }: Props) {
  const left = days(food, water, count)
  return (
    <section>
      <p>Day 37 · {count} residents</p>
      <p>{food} portions · {water} L of water</p>
      <strong>Full days left: {left}</strong>
      {left < 3 && <p>Low rations</p>}
    </section>
  )
}
