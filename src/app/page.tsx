import { getPokemonList } from '@/lib/pokemon'
import { PokemonSearchList } from '@/components/PokemonSearchList'

export const dynamic = 'force-dynamic'

export default async function HomePage() {
  const pokemon = await getPokemonList()

  return <PokemonSearchList pokemon={pokemon} />
}
