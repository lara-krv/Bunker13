import Arrival from '@/components/Arrival'
import { connection } from 'next/server'
import { read } from '@/lib/db'

export default async function Roster() {
  await connection()
  const { people } = read()
  return (
    <main>
      <h1>Roster ({people.length})</h1>
      <Arrival />
      <ul>{people.map(p =>
        <li key={p.id}>{p.name} · {p.status}</li>
      )}</ul>
    </main>
  )
}
