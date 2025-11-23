import { useEffect, useState } from "react";

const BATCH_SIZE = 10;

async function fetchPokemonDetails(url) {
  try {
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`Erreur HTTP ${response.status}`);
    }
    return await response.json();
  } catch (error) {
    console.error("Erreur lors de la récupération des détails:", error);
    return null;
  }
}

async function fetchPokemonInBatches(pokemonList, batchSize) {
  const results = [];
  
  for (let i = 0; i < pokemonList.length; i += batchSize) {
    const batch = pokemonList.slice(i, i + batchSize);
    const batchResults = await Promise.all(
      batch.map(({ url }) => fetchPokemonDetails(url))
    );
    results.push(...batchResults.filter(Boolean));
    
    if (i + batchSize < pokemonList.length) {
      await new Promise(resolve => setTimeout(resolve, 100));
    }
  }
  
  return results;
}

function formatPokemonData(pokemon) {
  if (!pokemon) return null;

  return {
    id: String(pokemon.id),
    name: pokemon.name.charAt(0).toUpperCase() + pokemon.name.slice(1),
    sprite: pokemon.sprites?.other?.["official-artwork"]?.front_default || 
            pokemon.sprites?.front_default || 
            "/placeholder-pokemon.png",
    types: pokemon.types?.map(t => t.type.name) || [],
    stats: pokemon.stats?.map(s => ({
      name: s.stat.name,
      value: s.base_stat
    })) || []
  };
}

export function usePokemonList() {
  const [pokemons, setPokemons] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadPokemons() {
      try {
        setLoading(true);
        const response = await fetch("https://pokeapi.co/api/v2/pokemon?limit=151");
        
        if (!response.ok) {
          throw new Error(`Erreur HTTP ${response.status}: ${response.statusText}`);
        }
        
        const data = await response.json();
        const detailedPokemons = await fetchPokemonInBatches(data.results, BATCH_SIZE);
        const formattedPokemons = detailedPokemons.map(formatPokemonData).filter(Boolean);
        
        setPokemons(formattedPokemons);
      } catch (error) {
        console.error("Erreur lors de la récupération des Pokémon:", error);
        setPokemons([]);
      } finally {
        setLoading(false);
      }
    }

    loadPokemons();
  }, []);

  return { pokemons, loading };
}