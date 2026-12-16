'use client'

interface ErrorProps {
  reset: () => void
}

export default function Error({ reset }: ErrorProps) {
  return (
    <div className="status error">
      <p>Impossible de charger la liste des Pokémon.</p>
      <button type="button" className="retry-button" onClick={() => reset()}>
        Réessayer
      </button>
    </div>
  )
}
