const API_BASE_URL = 'https://pokeapi.co/api/v2'
const LIST_LIMIT = 100

export interface PokemonSummary {
  id: number
  name: string
  image: string | null
  types: string[]
}

export interface PokemonAbility {
  name: string
  isHidden: boolean
}

export interface PokemonStat {
  name: string
  value: number
}

export interface PokemonDetail extends PokemonSummary {
  height: number
  weight: number
  baseExperience: number | null
  abilities: PokemonAbility[]
  stats: PokemonStat[]
  description: string | null
  genus: string | null
}

interface PokeApiListResponse {
  results: Array<{ name: string; url: string }>
}

interface PokeApiPokemonResponse {
  id: number
  name: string
  height: number
  weight: number
  base_experience: number | null
  sprites: {
    front_default: string | null
    other: {
      'official-artwork'?: {
        front_default: string | null
      }
    }
  }
  types: Array<{
    type: { name: string }
  }>
  abilities: Array<{
    is_hidden: boolean
    ability: { name: string }
  }>
  stats: Array<{
    base_stat: number
    stat: { name: string }
  }>
}

interface PokeApiSpeciesResponse {
  flavor_text_entries: Array<{
    flavor_text: string
    language: { name: string }
  }>
  genera: Array<{
    genus: string
    language: { name: string }
  }>
}

export const TYPE_LABELS_FR: Record<string, string> = {
  normal: 'Normal',
  fire: 'Feu',
  water: 'Eau',
  electric: 'Électrik',
  grass: 'Plante',
  ice: 'Glace',
  fighting: 'Combat',
  poison: 'Poison',
  ground: 'Sol',
  flying: 'Vol',
  psychic: 'Psy',
  bug: 'Insecte',
  rock: 'Roche',
  ghost: 'Spectre',
  dragon: 'Dragon',
  dark: 'Ténèbres',
  steel: 'Acier',
  fairy: 'Fée',
}

export const TYPE_COLORS: Record<string, string> = {
  normal: '#9ca3af',
  fire: '#ef4444',
  water: '#3b82f6',
  electric: '#eab308',
  grass: '#22c55e',
  ice: '#06b6d4',
  fighting: '#dc2626',
  poison: '#a855f7',
  ground: '#d97706',
  flying: '#6366f1',
  psychic: '#ec4899',
  bug: '#84cc16',
  rock: '#78716c',
  ghost: '#7c3aed',
  dragon: '#4f46e5',
  dark: '#334155',
  steel: '#64748b',
  fairy: '#f472b6',
}

export const STAT_LABELS_FR: Record<string, string> = {
  hp: 'PV',
  attack: 'Attaque',
  defense: 'Défense',
  'special-attack': 'Attaque Spé.',
  'special-defense': 'Défense Spé.',
  speed: 'Vitesse',
}

export function formatPokemonName(name: string): string {
  return name
    .split('-')
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(' ')
}

export function formatPokemonNumber(id: number): string {
  return `#${String(id).padStart(3, '0')}`
}

function getArtworkUrl(sprites: PokeApiPokemonResponse['sprites']): string | null {
  return (
    sprites.other['official-artwork']?.front_default ||
    sprites.front_default ||
    null
  )
}

function pickLocalizedText<T extends { language: { name: string } }>(
  entries: T[],
  extractor: (entry: T) => string,
): string | null {
  const french = entries.find((entry) => entry.language.name === 'fr')
  const english = entries.find((entry) => entry.language.name === 'en')
  const match = french ?? english
  if (!match) return null

  return extractor(match).replace(/[\f\n\r]+/g, ' ').replace(/\s+/g, ' ').trim()
}

/**
 * Fetches the first 100 Pokémon with artwork and types from PokeAPI.
 */
export async function getPokemonList(): Promise<PokemonSummary[]> {
  const response = await fetch(`${API_BASE_URL}/pokemon?limit=${LIST_LIMIT}`, {
    next: { revalidate: 3600 },
  })

  if (!response.ok) {
    throw new Error(`Erreur PokeAPI (${response.status})`)
  }

  const data = (await response.json()) as PokeApiListResponse

  const detailPromises = data.results.map(async (pokemon) => {
    const detailResponse = await fetch(pokemon.url, {
      next: { revalidate: 3600 },
    })

    if (!detailResponse.ok) {
      throw new Error(`Erreur lors du chargement de ${pokemon.name}`)
    }

    const details = (await detailResponse.json()) as PokeApiPokemonResponse

    return {
      id: details.id,
      name: details.name,
      image: getArtworkUrl(details.sprites),
      types: details.types.map((entry) => entry.type.name),
    }
  })

  return Promise.all(detailPromises)
}

/**
 * Fetches full details for a single Pokémon by ID or name.
 * Returns null when PokeAPI responds with 404.
 */
export async function getPokemonDetails(
  idOrName: string,
): Promise<PokemonDetail | null> {
  const normalized = encodeURIComponent(idOrName.trim().toLowerCase())
  const response = await fetch(`${API_BASE_URL}/pokemon/${normalized}`, {
    next: { revalidate: 3600 },
  })

  if (response.status === 404) {
    return null
  }

  if (!response.ok) {
    throw new Error(`Erreur PokeAPI (${response.status})`)
  }

  const details = (await response.json()) as PokeApiPokemonResponse

  let description: string | null = null
  let genus: string | null = null

  try {
    const speciesResponse = await fetch(
      `${API_BASE_URL}/pokemon-species/${details.id}`,
      { next: { revalidate: 3600 } },
    )

    if (speciesResponse.ok) {
      const species = (await speciesResponse.json()) as PokeApiSpeciesResponse
      description = pickLocalizedText(
        species.flavor_text_entries,
        (entry) => entry.flavor_text,
      )
      genus = pickLocalizedText(species.genera, (entry) => entry.genus)
    }
  } catch {
    // Species metadata is optional; keep base Pokémon details available.
  }

  return {
    id: details.id,
    name: details.name,
    image: getArtworkUrl(details.sprites),
    types: details.types.map((entry) => entry.type.name),
    height: details.height,
    weight: details.weight,
    baseExperience: details.base_experience,
    abilities: details.abilities.map((entry) => ({
      name: entry.ability.name,
      isHidden: entry.is_hidden,
    })),
    stats: details.stats.map((entry) => ({
      name: entry.stat.name,
      value: entry.base_stat,
    })),
    description,
    genus,
  }
}
