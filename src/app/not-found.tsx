import Link from 'next/link'

export default function NotFound() {
  return (
    <div className="empty-state">
      <p>Ce Pokémon est introuvable dans le Pokédex.</p>
      <Link href="/" className="back-link">
        ← Retour au Pokédex
      </Link>
    </div>
  )
}
