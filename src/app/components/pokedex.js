'use client';

import { useState, useMemo } from "react";
import PokemonGrid from "./pokemon-grid";
import PokemonSearchSort from "./pokemon-search-sort";
import { usePokemonList } from "../hooks/usePokemonList";

export default function Pokedex() {
  const { pokemons, loading } = usePokemonList();
  
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('id');
  const [typeFilter, setTypeFilter] = useState('');

  const filteredAndSortedPokemons = useMemo(() => {
    let filtered = pokemons;

    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase().trim();
      filtered = filtered.filter((pokemon) =>
        pokemon.name.toLowerCase().includes(query) ||
        pokemon.id.includes(query)
      );
    }

    if (typeFilter) {
      filtered = filtered.filter((pokemon) =>
        pokemon.types && pokemon.types.some((type) => 
          type.toLowerCase() === typeFilter.toLowerCase()
        )
      );
    }

    const sorted = [...filtered].sort((a, b) => {
      switch (sortBy) {
        case 'name-asc':
          return a.name.localeCompare(b.name);
        case 'name-desc':
          return b.name.localeCompare(a.name);
        case 'id':
        default:
          return parseInt(a.id) - parseInt(b.id);
      }
    });

    return sorted;
  }, [pokemons, searchQuery, sortBy, typeFilter]);

  if (loading) {
    return (
      <div className="flex items-center justify-center py-12">
        <p className="text-sm text-zinc-500 dark:text-zinc-400">Chargement des Pokémon...</p>
      </div>
    );
  }

  return (
    <>
      <PokemonSearchSort
        onSearch={setSearchQuery}
        onSort={setSortBy}
        onTypeFilter={setTypeFilter}
        searchValue={searchQuery}
        sortValue={sortBy}
        typeFilterValue={typeFilter}
      />
      <PokemonGrid pokemons={filteredAndSortedPokemons} />
    </>
  );
}