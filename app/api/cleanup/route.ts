import { clean } from '@/lib/db'

export async function GET(request: Request) {
  const secret = process.env.CRON_SECRET
  if (!secret || request.headers.get('authorization') !== 'Bearer ' + secret)
    return new Response('Unauthorised', { status: 401 })
  return Response.json({ removed: await clean() }, { headers: { 'Cache-Control': 'no-store' } })
}
