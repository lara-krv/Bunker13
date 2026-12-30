'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'

const tabs = [
  ['/', 'Base'],
  ['/roster', 'Roster'],
  ['/stock', 'Stock'],
  ['/briefing', 'Medbay'],
]

export function Console({ children }: { children: React.ReactNode }) {
  const path = usePathname()
  const [still, setStill] = useState(false)
  useEffect(() => {
    setStill(
      localStorage.getItem('b13-still') === 'true' ||
        matchMedia('(prefers-reduced-motion: reduce)').matches
    )
  }, [])
  function toggle() {
    localStorage.setItem('b13-still', String(!still))
    setStill(!still)
  }
  return (
    <div className={still ? 'machine still' : 'machine'}>
      <div className="view" key={path}>
        {children}
      </div>
      <footer>
        <Link href="/" className="stamp">
          BUNKER 13<small>WIEN / 05</small>
        </Link>
        <nav aria-label="Shelter">
          {tabs.map(([url, label]) => (
            <Link
              href={url}
              key={url}
              aria-current={path === url ? 'page' : undefined}
            >
              {label}
            </Link>
          ))}
        </nav>
        <button className="motion" onClick={toggle} aria-pressed={!still}>
          Motion <b>{still ? 'off' : 'on'}</b>
        </button>
      </footer>
    </div>
  )
}
