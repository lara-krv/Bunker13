import type { Person } from '@/lib/model'

// Keep the original file photo for Mira. The other IDs use the portrait sheet.
// IDs stay the same when a resident is renamed or someone else leaves.
export function Portrait({ person }: { person: Person }) {
  const tile = person.id - 1
  if (tile < 0 || tile >= 12) {
    return <div className="initial" aria-hidden="true">{Array.from(person.name)[0]}</div>
  }
  if (person.id === 1) {
    return <div className="photo original" role="img" aria-label={`Portrait of ${person.name}`} />
  }
  const column = tile % 4
  // The source rows begin at y = 0, 384 and 768 on a 1179 px sheet.
  const row = Math.floor(tile / 4)
  return (
    <div
      className="photo"
      role="img"
      aria-label={`Portrait of ${person.name}`}
      style={{ backgroundPosition: `${column * 100 / 3}% ${row * 384 / (1179 - 384) * 100}%` }}
    />
  )
}
