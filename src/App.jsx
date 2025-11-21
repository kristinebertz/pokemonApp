import { useState, useEffect } from 'react'
import './App.css'
import logo from './assets/logo.svg'
import PokemonApplication from './components/PokemonApplication'

function App() {

  const [showPokemons, setShowPokemons] = useState(false)

  return (
    <div>
      <img className="logo" src={logo} alt="Logo"/>
      <br />
      <br />
      <br />
      {!showPokemons && (<button onClick={() => setShowPokemons(true)}>Start Pokémon App</button>)}
      {showPokemons && <PokemonApplication/>}

    </div>
  )
}

export default App
