import Image from 'next/image'
import { getPokemonList } from '@/lib/pokemon'
import { formatPokemonName, formatPokemonNumber } from '@/lib/pokemon'

export const dynamic = 'force-dynamic'

export default async function HomePage() {
  const pokemon = await getPokemonList()

  return (
    <section className="pokemon-grid">
      {pokemon.map((entry) => (
        <article key={entry.id} className="pokemon-card">
          <span className="pokemon-number">
            {formatPokemonNumber(entry.id)}
          </span>
          {entry.image && (
            <Image
              src={entry.image}
              alt={formatPokemonName(entry.name)}
              width={120}
              height={120}
            />
          )}
          <h2>{formatPokemonName(entry.name)}</h2>
        </article>
      ))}
    </section>
  )
}
