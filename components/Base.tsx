import { Reset } from './Session'
import Link from 'next/link'
import { capacity, type Stock } from '@/lib/model'

type Props = {
  count: number
  stock: Stock
  supply: { meals: number; drinks: number; days: number } | null
}

function days(n: number) {
  return n === 1 ? '1 day' : n + ' days'
}

export function Base({ count, stock, supply }: Props) {
  const low = supply && supply.days < 3
  return (
    <section className="base">
      <div
        className="scene"
        role="img"
        aria-label="An empty corridor by door 13. NO SIGNAL is scrawled beside the radio desk."
      >
        <i className="bulb" />
        <i className="monitor" />
        <i className="motes" />
        <i className="motes slow" />
        <Reset />
      </div>
      <div className="readouts">
        <h1 className={low ? 'alarm' : ''}>
          <small>DAY 37 / BASE</small>
          {supply ? (low ? 'Low rations' : 'Stock OK') : 'No residents'}
        </h1>
        <Link href="/roster">
          People{' '}
          <b>
            {count}/{capacity}
          </b>
        </Link>
        <Link href="/stock">
          Food <b data-large={stock.food > 99 || undefined}>{stock.food}</b>
          <small>{supply ? days(supply.meals) : 'Idle'}</small>
        </Link>
        <Link href="/stock">
          Water <b data-large={stock.water > 99 || undefined}>{stock.water} L</b>
          <small>{supply ? days(supply.drinks) : 'Idle'}</small>
        </Link>
      </div>
    </section>
  )
}
