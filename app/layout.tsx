import '@fontsource/vt323/latin-400.css'
import './globals.css'
import { Console } from '@/components/Console'

export const metadata = {
  title: 'Bunker 13 · Wien',
  description: 'Day 37 at the shelter under Spengergasse. A fictional, temporary demo.',
}

type Props = { children: React.ReactNode }

export default function Layout({ children }: Props) {
  return (
    <html lang="en">
      <body>
        <Console>{children}</Console>
      </body>
    </html>
  )
}
