import { saveResident } from '../actions'
import { current } from '@/lib/db'
import { Entry } from '@/components/Session'
import { Registry } from '@/components/Registry'

export default async function RosterPage() {
  const shelter = await current()
  if (!shelter) return <Entry />
  const { people } = shelter
  return <Registry people={people} save={saveResident} />
}
