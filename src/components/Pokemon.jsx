import { useEffect, useState } from "react"

const Pokemon = ({ selectedPokemon }) => {

    const [pokemonData, setPokemonData] = useState("")

    useEffect(() => {
        const getData = async () => {
            let response = await fetch(`https://pokeapi.co/api/v2/pokemon/${selectedPokemon}`)
            let json = await response.json()
            setPokemonData(json)
        }
        getData(); 
    }, [selectedPokemon])

    return(
        <div className="pokemondata">
        <h3>{pokemonData.name}</h3>
        <p><img 
            src={pokemonData.sprites?.front_default}
            alt={pokemonData.name}
            className="pokemonImg" /></p>
        <p><strong>Type:</strong> {pokemonData.types?.map(t => t.type.name).join(", ")}</p>
        <p><strong>Height:</strong> {pokemonData.height} decimeter</p>
        <p><strong>Weight:</strong> {pokemonData.weight} hectogram</p>
        <p><strong>Abilities:</strong> {pokemonData.abilities?.map(a => a.ability.name).join(", ")}</p>
        </div>
    )
} 

export default Pokemon