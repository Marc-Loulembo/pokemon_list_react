import { useEffect, useState } from "react";

export function usePokemonDetails(id) {
    const [pokemon, setPokemon] = useState(null);

    useEffect(() => {
    if (!id) return;

    async function loadPokemon() {
        try {
        const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${id}`);
        
        if (!response.ok) {
            throw new Error(`Erreur HTTP ${response.status}: ${response.statusText}`);
        }
        
        const data = await response.json();
        setPokemon(data);
        } catch (error) {
        console.error("Erreur lors de la récupération du Pokémon:", error);
        setPokemon(null);
        }
    }

    loadPokemon();
    }, [id]);

    return { pokemon };
}