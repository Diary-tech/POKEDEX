'use client'

export default function Error({ reset }) {
  return (
    <div className="status error">
      <p>Impossible de charger la liste des Pokémon.</p>
      <button type="button" className="retry-button" onClick={() => reset()}>
        Réessayer
      </button>
    </div>
  )
}
