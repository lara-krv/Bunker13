import { connection } from 'next/server'
import { read } from '@/lib/db'
import StockForm from '@/components/StockForm'

export default async function Stock() {
  await connection()
  const { people, stock } = read()
  return (
    <main>
      <h1>Stock</h1>
      <StockForm {...stock} count={people.length} />
    </main>
  )
}
