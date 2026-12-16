import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import {
  formatPokemonName,
  formatPokemonNumber,
  getPokemonDetails,
  STAT_LABELS_FR,
  TYPE_COLORS,
} from '@/lib/pokemon'
import { TypeBadge } from '@/components/TypeBadge'

export const dynamic = 'force-dynamic'

interface PokemonDetailPageProps {
  params: Promise<{ id: string }>
}

export async function generateMetadata({
  params,
}: PokemonDetailPageProps): Promise<Metadata> {
  const { id } = await params
  const pokemon = await getPokemonDetails(id)

  if (!pokemon) {
    return { title: 'Pokémon introuvable | Pokédex' }
  }

  return {
    title: `${formatPokemonNumber(pokemon.id)} ${formatPokemonName(pokemon.name)} | Pokédex`,
    description:
      pokemon.description ??
      `Informations détaillées sur ${formatPokemonName(pokemon.name)}`,
  }
}

export default async function PokemonDetailPage({
  params,
}: PokemonDetailPageProps) {
  const { id } = await params
  const pokemon = await getPokemonDetails(id)

  if (!pokemon) {
    notFound()
  }

  const primaryColor = TYPE_COLORS[pokemon.types[0]] ?? '#3b82f6'
  const totalStats = pokemon.stats.reduce((sum, stat) => sum + stat.value, 0)

  return (
    <article className="pokemon-detail">
      <nav className="detail-nav" aria-label="Navigation Pokémon">
        <Link href="/" className="back-link">
          ← Retour au Pokédex
        </Link>
        <div className="detail-pager">
          {pokemon.id > 1 && (
            <Link href={`/pokemon/${pokemon.id - 1}`} className="pager-link">
              ← {formatPokemonNumber(pokemon.id - 1)}
            </Link>
          )}
          <Link href={`/pokemon/${pokemon.id + 1}`} className="pager-link">
            {formatPokemonNumber(pokemon.id + 1)} →
          </Link>
        </div>
      </nav>

      <div
        className="detail-card"
        style={{ borderTop: `6px solid ${primaryColor}` }}
      >
        <div className="detail-hero">
          <div className="detail-artwork">
            {pokemon.image && (
              <Image
                src={pokemon.image}
                alt={formatPokemonName(pokemon.name)}
                width={220}
                height={220}
                priority
              />
            )}
          </div>

          <div className="detail-summary">
            <span className="pokemon-number detail-number">
              {formatPokemonNumber(pokemon.id)}
            </span>
            <h2 className="detail-title">{formatPokemonName(pokemon.name)}</h2>
            {pokemon.genus && <p className="detail-genus">{pokemon.genus}</p>}

            <div className="pokemon-types detail-types">
              {pokemon.types.map((type) => (
                <TypeBadge key={type} type={type} />
              ))}
            </div>

            {pokemon.description && (
              <p className="detail-description">{pokemon.description}</p>
            )}
          </div>
        </div>

        <div className="detail-metrics">
          <div className="metric-box">
            <span className="metric-label">Taille</span>
            <strong className="metric-value">
              {(pokemon.height / 10).toFixed(1)} m
            </strong>
          </div>
          <div className="metric-box">
            <span className="metric-label">Poids</span>
            <strong className="metric-value">
              {(pokemon.weight / 10).toFixed(1)} kg
            </strong>
          </div>
          <div className="metric-box">
            <span className="metric-label">Expérience de base</span>
            <strong className="metric-value">
              {pokemon.baseExperience ?? '—'}
            </strong>
          </div>
          <div className="metric-box">
            <span className="metric-label">Talents</span>
            <strong className="metric-value abilities-list">
              {pokemon.abilities
                .map(
                  (ability) =>
                    `${formatPokemonName(ability.name)}${ability.isHidden ? ' (caché)' : ''}`,
                )
                .join(', ')}
            </strong>
          </div>
        </div>

        <section className="detail-stats" aria-labelledby="stats-heading">
          <div className="stats-header">
            <h3 id="stats-heading">Statistiques de base</h3>
            <span className="stats-total">Total : {totalStats}</span>
          </div>

          <ul className="stats-list">
            {pokemon.stats.map((stat) => {
              const percent = Math.min(100, Math.round((stat.value / 180) * 100))
              return (
                <li key={stat.name} className="stat-row">
                  <span className="stat-name">
                    {STAT_LABELS_FR[stat.name] ?? formatPokemonName(stat.name)}
                  </span>
                  <span className="stat-value">{stat.value}</span>
                  <div className="stat-bar-track" aria-hidden="true">
                    <div
                      className="stat-bar-fill"
                      style={{
                        width: `${percent}%`,
                        backgroundColor: primaryColor,
                      }}
                    />
                  </div>
                </li>
              )
            })}
          </ul>
        </section>
      </div>
    </article>
  )
}
