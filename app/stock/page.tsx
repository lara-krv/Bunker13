import { current } from '@/lib/db'
import { Entry } from '@/components/Session'
import { update } from '../actions'
import { Inventory } from '@/components/Inventory'

export default async function StockPage() {
  const shelter = await current()
  if (!shelter) return <Entry />
  const { people, stock } = shelter
  return <Inventory stock={stock} count={people.length} save={update} />
}
