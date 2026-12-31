import { connection } from 'next/server'
import { read } from '@/lib/db'
import Summary from '@/components/Summary'

export default async function Base() {
  await connection()
  const { people, stock } = read()
  return (
    <main>
      <h1>Bunker 13</h1>
      <Summary {...stock} count={people.length} />
    </main>
  )
}
