'use client'

import { useMemo, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import {
  formatPokemonName,
  formatPokemonNumber,
  TYPE_LABELS_FR,
  type PokemonSummary,
} from '@/lib/pokemon'
import { TypeBadge } from '@/components/TypeBadge'

interface PokemonSearchListProps {
  pokemon: PokemonSummary[]
}

export function PokemonSearchList({ pokemon }: PokemonSearchListProps) {
  const [query, setQuery] = useState('')

  const trimmedQuery = query.trim().toLowerCase()

  const filteredPokemon = useMemo(() => {
    if (!trimmedQuery) return pokemon

    const numericQuery = trimmedQuery.replace(/^#/, '')

    return pokemon.filter((entry) => {
      const formattedNumber = formatPokemonNumber(entry.id).toLowerCase()
      const matchesName = entry.name.toLowerCase().includes(trimmedQuery)
      const matchesNumber =
        formattedNumber.includes(trimmedQuery) ||
        String(entry.id) === numericQuery
      const matchesType = entry.types.some((type) => {
        const frenchLabel = TYPE_LABELS_FR[type]?.toLowerCase() ?? ''
        return (
          type.toLowerCase().includes(trimmedQuery) ||
          frenchLabel.includes(trimmedQuery)
        )
      })

      return matchesName || matchesNumber || matchesType
    })
  }, [pokemon, trimmedQuery])

  return (
    <>
      <div className="search-bar-container">
        <label htmlFor="pokemon-search" className="sr-only">
          Rechercher un Pokémon par nom, numéro ou type
        </label>
        <div className="search-input-wrapper">
          <input
            id="pokemon-search"
            type="search"
            className="search-input"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Rechercher par nom, #numéro ou type (ex: pikachu, 025, feu)..."
            autoComplete="off"
          />
          {query && (
            <button
              type="button"
              className="search-clear"
              onClick={() => setQuery('')}
              aria-label="Effacer la recherche"
            >
              Effacer
            </button>
          )}
        </div>
        <p className="search-count" aria-live="polite">
          {filteredPokemon.length} Pokémon{' '}
          {trimmedQuery ? `trouvé${filteredPokemon.length > 1 ? 's' : ''}` : 'au total'}
        </p>
      </div>

      {filteredPokemon.length === 0 ? (
        <div className="empty-state">
          <p>Aucun Pokémon ne correspond à « {query.trim()} ».</p>
          <button
            type="button"
            className="retry-button"
            onClick={() => setQuery('')}
          >
            Réinitialiser la recherche
          </button>
        </div>
      ) : (
        <section className="pokemon-grid">
          {filteredPokemon.map((entry) => (
            <Link
              key={entry.id}
              href={`/pokemon/${entry.id}`}
              className="pokemon-card-link"
            >
              <article className="pokemon-card">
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
                <div className="pokemon-types">
                  {entry.types.map((type) => (
                    <TypeBadge key={type} type={type} />
                  ))}
                </div>
              </article>
            </Link>
          ))}
        </section>
      )}
    </>
  )
}
