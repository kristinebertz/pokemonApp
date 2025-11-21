import { useEffect, useState } from "react"
import Pokemon from "./Pokemon"

const PokemonApplication = () => {

    let [pokemons, setPokemons] = useState([])
    let [selectedPokemon, setSelectedPokemon] = useState("")

    useEffect(() => {
        const getPokemons = async () => {
            let response = await fetch ("https://pokeapi.co/api/v2/pokemon?limit=151")
            let json = await response.json()
            setPokemons(json.results)
        }

    getPokemons()
    }, [])

    return(
        <>
        <select style={{ textTransform: "capitalize" }}
        name="pokemons" 
        id="pokemons"
        onChange={(event) => setSelectedPokemon(event.target.value)}
        >
            <option>Choose Pokémon</option>
            {pokemons.map((pokemon) => <option value={pokemon.name} key={pokemon.name}>{pokemon.name}</option>)}
        </select>

        {selectedPokemon && (
        <Pokemon selectedPokemon={selectedPokemon} />)}

        </>
    )
}

export default PokemonApplication