import { cookies } from 'next/headers'
import { createHash, randomBytes } from 'node:crypto'
import { Pool, type PoolClient } from 'pg'
import { change, error, type Task } from './change'
import { seed, type Shelter } from './seed'
import type { Reply } from './model'

const secure = Boolean(process.env.VERCEL) || process.env.HTTPS_ONLY === 'true'
const key = (secure ? '__Host-' : '') + 'b13'
const digest = (token: string) => createHash('sha256').update(token).digest('hex')
const shared = globalThis as typeof globalThis & { bunkerPool?: Pool }

function pool() {
  const url = process.env.DATABASE_URL
  if (!url) throw new Error('DATABASE_URL missing')
  if (!shared.bunkerPool) {
    const db = new Pool({ connectionString: url, max: 3, idleTimeoutMillis: 10000,
      connectionTimeoutMillis: 12000 })
    db.on('error', () => console.error('Bunker database connection interrupted.'))
    shared.bunkerPool = db
  }
  return shared.bunkerPool
}

async function transaction<T>(work: (client: PoolClient) => Promise<T>) {
  const client = await pool().connect()
  try {
    await client.query('BEGIN')
    const result = await work(client)
    await client.query('COMMIT')
    return result
  } catch (e) {
    await client.query('ROLLBACK').catch(() => {})
    throw e
  } finally {
    client.release()
  }
}

async function visitor() {
  const token = (await cookies()).get(key)?.value
  return token && /^[a-f0-9]{64}$/.test(token) ? digest(token) : null
}

const read = 'SELECT shelter FROM bunker_visits WHERE visitor=$1 AND expires>now()'
export async function current(): Promise<Shelter | null> {
  const id = await visitor()
  if (!id) return null
  return (await pool().query(read, [id])).rows[0]?.shelter ?? null
}

export async function enter() {
  if (await current()) return ''
  const token = randomBytes(32).toString('hex')
  const created = await transaction(async client => {
    // Serialise starts across instances so simultaneous requests respect both caps.
    await client.query('SELECT pg_advisory_xact_lock(130037)')
    const { rowCount } = await client.query(`
      INSERT INTO bunker_visits(visitor, shelter)
      SELECT $1, $2::jsonb WHERE (
        SELECT count(*) < 500 AND count(*) FILTER (
          WHERE started > now() - interval '1 minute') < 30
        FROM bunker_visits WHERE expires > now())`, [digest(token), seed()])
    return rowCount === 1
  })
  if (!created) return 'Demo busy. Please try again later.'
  const jar = await cookies()
  jar.set(key, token, { httpOnly: true, secure, sameSite: 'lax', path: '/', maxAge: 86400 })
  return ''
}

export async function write(task: Task, form: FormData): Promise<Reply> {
  const id = await visitor()
  const expired = error('Session ended. Reload to enter again.')
  if (!id) return expired
  return transaction(async client => {
    // A row lock protects concurrent updates. Rejected forms also use the budget.
    const { rows } = await client.query(`
      UPDATE bunker_visits SET
        writes = CASE WHEN window_start <= now()-interval '1 minute' THEN 1 ELSE writes+1 END,
        window_start = CASE WHEN window_start <= now()-interval '1 minute'
                            THEN now() ELSE window_start END
      WHERE visitor=$1 AND expires>now()
        AND (writes<30 OR window_start<=now()-interval '1 minute')
      RETURNING shelter`, [id])
    if (!rows.length) {
      return (await client.query(read, [id])).rowCount
        ? error('Too many changes. Wait a minute.') : expired
    }
    const s: Shelter = rows[0].shelter
    const reply = change(s, task, form)
    if (reply.ok) await client.query(
      'UPDATE bunker_visits SET shelter=$2 WHERE visitor=$1', [id, s])
    return reply
  })
}

export async function clean() {
  return (await pool().query('DELETE FROM bunker_visits WHERE expires<=now()')).rowCount
}
