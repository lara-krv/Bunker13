import { current } from '@/lib/db'
import { Entry } from '@/components/Session'
import { estimate } from '@/lib/rations'
import { Base } from '@/components/Base'

export default async function Home() {
  const shelter = await current()
  if (!shelter) return <Entry />
  const { people, stock } = shelter
  const count = people.length
  const supply = estimate(stock, count)
  return <Base count={count} stock={stock} supply={supply} />
}
