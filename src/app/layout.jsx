import './globals.css'

export const metadata = {
  title: 'Pokédex | Pokémon',
  description: 'Pokédex Next.js affichant les 100 premiers Pokémon via PokeAPI',
  icons: {
    icon: '/favicon.svg',
  },
}

export default function RootLayout({ children }) {
  return (
    <html lang="fr">
      <body>
        <main className="pokedex">
          <header className="pokedex-header">
            <p className="pokedex-tag">Pokédex</p>
            <h1>Pokémon</h1>
          </header>
          {children}
        </main>
      </body>
    </html>
  )
}
