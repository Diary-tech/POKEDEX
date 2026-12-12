import Image from 'next/image'
import { getPokemonList } from '../lib/pokemon'

export const dynamic = 'force-dynamic'

export default async function HomePage() {
  const pokemon = await getPokemonList()

  return (
    <section className="pokemon-grid">
      {pokemon.map((entry) => (
        <article key={entry.id} className="pokemon-card">
          <span className="pokemon-number">
            #{String(entry.id).padStart(3, '0')}
          </span>
          {entry.image && (
            <Image
              src={entry.image}
              alt={entry.name}
              width={120}
              height={120}
            />
          )}
          <h2>{entry.name.charAt(0).toUpperCase() + entry.name.slice(1)}</h2>
        </article>
      ))}
    </section>
  )
}
