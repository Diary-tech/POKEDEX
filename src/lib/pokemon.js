const API_URL = 'https://pokeapi.co/api/v2/pokemon?limit=100'

/**
 * Fetches the first 100 Pokémon and their official artwork sprites from PokeAPI.
 * @returns {Promise<Array<{ id: number, name: string, image: string | null }>>}
 */
export async function getPokemonList() {
  const response = await fetch(API_URL, {
    next: { revalidate: 3600 },
  })

  if (!response.ok) {
    throw new Error(`Erreur PokeAPI (${response.status})`)
  }

  const data = await response.json()

  const detailPromises = data.results.map(async (pokemon) => {
    const detailResponse = await fetch(pokemon.url, {
      next: { revalidate: 3600 },
    })

    if (!detailResponse.ok) {
      throw new Error(`Erreur lors du chargement de ${pokemon.name}`)
    }

    const details = await detailResponse.json()

    return {
      id: details.id,
      name: details.name,
      image:
        details.sprites.other['official-artwork']?.front_default ||
        details.sprites.front_default ||
        null,
    }
  })

  return Promise.all(detailPromises)
}
