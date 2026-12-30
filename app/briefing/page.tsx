import Link from 'next/link'
import { current } from '@/lib/db'
import { Entry } from '@/components/Session'
import { Medbay } from '@/components/Medbay'
import { advance } from '../actions'

export default async function Briefing() {
  const shelter = await current()
  if (!shelter) return <Entry />
  const { people } = shelter
  const injured = people.filter(p => p.status === 'Injured')
  const resting = people.filter(p => p.status === 'Resting')
  return (
    <Medbay injured={injured} resting={resting} save={advance}>
      <Link href="/roster">Open roster</Link>
    </Medbay>
  )
}
