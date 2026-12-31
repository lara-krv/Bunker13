import './globals.css'
import Link from 'next/link'

type Props = { children: React.ReactNode }
export default function Layout({ children }: Props) {
  return (
    <html lang="en">
      <body>
        <nav>
          <Link href="/">Base</Link>
          <Link href="/stock">Stock</Link>
          <Link href="/roster">Roster</Link>
        </nav>
        {children}
      </body>
    </html>
  )
}
