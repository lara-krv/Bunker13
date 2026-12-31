'use server'

import { revalidatePath } from 'next/cache'
import { db } from '@/lib/db'

export async function register(_: string, form: FormData) {
  const raw = form.get('name')
  const name = typeof raw === 'string' ? raw.trim() : ''
  const status = String(form.get('status'))
  if (!name || name.length > 28) return 'Check the name.'
  if (!['Healthy', 'Resting', 'Injured'].includes(status))
    return 'Choose a valid status.'

  const insert = db.prepare(`
    INSERT INTO people (name, status)
    SELECT ?, ? WHERE (SELECT COUNT(*) FROM people) < 20
  `)
  if (!insert.run(name, status).changes) return 'Bunker full.'
  revalidatePath('/', 'layout')
  return 'Added ' + name
}

export async function save(_: string, form: FormData) {
  const food = String(form.get('food') ?? '')
  const water = String(form.get('water') ?? '')
  const valid = /^\d{1,4}$/
  if (!valid.test(food) || !valid.test(water))
    return 'Use whole numbers from 0 to 9999.'
  db.prepare('UPDATE stock SET food=?, water=? WHERE id=1')
    .run(Number(food), Number(water))
  revalidatePath('/', 'layout')
  return 'Stock saved.'
}
