import { connection } from 'next/server'
import Link from 'next/link'
import { read } from '@/lib/db'

export default async function Briefing() {
  await connection()
  const injured = read().people.filter(p => p.status === 'Injured')
  return (
    <main>
      <h1>Injured residents ({injured.length})</h1>
      {injured.map(p => <p key={p.id}>{p.name}</p>)}
      <Link href="/roster">Open roster</Link>
    </main>
  )
}
