import { useEffect, useState } from 'react'
import './App.css'
import getPokemonList from './pokemon.jsx'

function App() {
  const [pokemon, setPokemon] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let isMounted = true

    async function loadPokemon() {

        const data = await getPokemonList()

        if (isMounted) {
          setPokemon(data)
          setLoading(false)
        }
    }


    loadPokemon()

    return () => {
      isMounted = false
    }
  }, [])

  return (
    <main className="pokedex">
      <header className="pokedex-header">
        <p className="pokedex-tag">Pokédex</p>
        <h1>Pokémon</h1>
      </header>

      {loading && <p className="status">Chargement...</p>}

      <section className="pokemon-grid">
        {pokemon.map((entry) => (
          <article key={entry.id} className="pokemon-card">
            <span className="pokemon-number">#{String(entry.id).padStart(3, '0')}</span>
            <img src={entry.image} alt={entry.name} />
            <h2>{entry.name.charAt(0).toUpperCase() + entry.name.slice(1)}</h2>
          </article>
        ))}
      </section>
    </main>
  )
}

export default App
