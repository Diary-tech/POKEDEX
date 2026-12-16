import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import Link from 'next/link'
import './globals.css'

export const metadata: Metadata = {
  title: 'Pokédex | Pokémon',
  description: 'Pokédex Next.js en TypeScript affichant les Pokémon via PokeAPI',
  icons: {
    icon: '/favicon.svg',
  },
}

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="fr">
      <body>
        <main className="pokedex">
          <header className="pokedex-header">
            <Link href="/" className="pokedex-home-link">
              <p className="pokedex-tag">Pokédex</p>
              <h1>Pokémon</h1>
            </Link>
          </header>
          {children}
        </main>
      </body>
    </html>
  )
}
