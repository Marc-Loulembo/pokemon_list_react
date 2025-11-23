import { fetchPokemonList, fetchPokemonWithRetry } from "../services/api";
import { formatPokemonData } from "../lib/pokemon";
import Pokedex from "./pokedex";

const TOTAL_POKEMON = 252;
const BATCH_SIZE = 10;

async function fetchPokemonInBatches(pokemonList, batchSize) {
  const results = [];
  
  for (let i = 0; i < pokemonList.length; i += batchSize) {
    const batch = pokemonList.slice(i, i + batchSize);
    const batchResults = await Promise.all(
      batch.map(({ name }) => fetchPokemonWithRetry(name))
    );
    results.push(...batchResults);
    if (i + batchSize < pokemonList.length) {
      await new Promise(resolve => setTimeout(resolve, 100));
    }
  }
  
  return results;
}

export default async function PokedexWrapper() {
  const data = await fetchPokemonList({ limit: TOTAL_POKEMON });

  const detailedPokemons = await fetchPokemonInBatches(
    data?.results ?? [], 
    BATCH_SIZE
  );

  const pokemons = detailedPokemons.slice(0, TOTAL_POKEMON).map(formatPokemonData);

  return <Pokedex initialPokemons={pokemons} />;
}

