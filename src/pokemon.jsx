const API_URL = 'https://pokeapi.co/api/v2/pokemon?limit=100';

async function getPokemonList() {
  const response = await fetch(API_URL);
  const data = await response.json();

  const detailPromises = data.results.map(async (pokemon) => {
    const detailResponse = await fetch(pokemon.url);

    const details = await detailResponse.json();

    return {
      id: details.id,
      name: details.name,
      image:
        details.sprites.other['official-artwork']?.front_default ||
        details.sprites.front_default,
    };
  });

  return Promise.all(detailPromises);
}

export default getPokemonList;