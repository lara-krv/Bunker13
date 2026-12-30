import { capacity, jobs, states, type Reply } from './model.ts'
import { seed, type Shelter } from './seed.ts'
import { isAmount } from './amount.ts'

export type Task = 'stock' | 'person' | 'care' | 'reset'
export const error = (message: string): Reply => ({ ok: false, message })
const saved = (message = 'Saved.'): Reply => ({ ok: true, message })

// Work on the session's locked snapshot. Only the server chooses the task.
export function change(s: Shelter, task: Task, form: FormData): Reply {
  if (task === 'reset') {
    if (form.get('confirm') !== 'yes') return error('Confirm reset.')
    Object.assign(s, seed())
    return saved('Day 37 restored.')
  }
  if (task === 'stock') {
    const food = String(form.get('food'))
    const water = String(form.get('water'))
    if (!isAmount(food) || !isAmount(water)) return error('Use whole numbers from 0 to 9999.')
    s.stock = { food: Number(food), water: Number(water) }
    return saved()
  }

  const raw = form.get('id')
  const id = typeof raw === 'string' && /^[1-9]\d{0,8}$/.test(raw) ? Number(raw) : 0
  const person = s.people.find(p => p.id === id)
  if (task === 'care') {
    const from = form.get('from')
    if (!person || person.status !== from || (from !== 'Resting' && from !== 'Injured'))
      return error('Record changed. Check the roster.')
    person.status = from === 'Injured' ? 'Resting' : 'Healthy'
    return saved(person.name + ' > ' + person.status)
  }

  const op = form.get('op')
  if (op === 'remove' && person) {
    s.people = s.people.filter(p => p !== person)
    return saved()
  }
  const name = form.get('name')
  const job = String(form.get('job'))
  const status = String(form.get('status'))
  if (typeof name !== 'string' || !name.trim() || name.trim().length > 28 ||
      /[\p{Cc}\p{Cf}]/u.test(name)) return error('Enter a name of 1 to 28 characters.')
  if (!jobs.includes(job) || !states.includes(status)) return error('Unknown job or status.')
  const fields = { name: name.trim(), job, status }
  if (op === 'add') {
    if (s.people.length >= capacity) return error('Bunker full.')
    s.people.push({ id: s.nextId++, ...fields })
  } else if (op === 'edit' && person) {
    Object.assign(person, fields)
  } else return error('Record missing.')
  return saved()
}
