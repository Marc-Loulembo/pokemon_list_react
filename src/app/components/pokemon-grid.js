'use client';

import { useState, useMemo, useEffect } from "react";
import PokemonCard from "./pokemon-card";
import Pagination from "./pagination";

const ITEMS_PER_PAGE = 9;

export default function PokemonGrid({ pokemons }) {
  const [currentPage, setCurrentPage] = useState(1);

  const paginatedPokemons = useMemo(() => {
    if (!pokemons?.length) return [];
    const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
    const endIndex = startIndex + ITEMS_PER_PAGE;
    return pokemons.slice(startIndex, endIndex);
  }, [pokemons, currentPage]);

  // Préchargement des images de la page suivante
  useEffect(() => {
    const totalPages = Math.ceil(pokemons.length / ITEMS_PER_PAGE);
    const nextPage = currentPage + 1;
    
    if (nextPage <= totalPages) {
      const nextPageStartIndex = (nextPage - 1) * ITEMS_PER_PAGE;
      const nextPageEndIndex = nextPageStartIndex + ITEMS_PER_PAGE;
      const nextPagePokemons = pokemons.slice(nextPageStartIndex, nextPageEndIndex);
      
      // Précharger les images de la page suivante
      nextPagePokemons.forEach((pokemon) => {
        if (pokemon?.sprite) {
          const link = document.createElement('link');
          link.rel = 'prefetch';
          link.as = 'image';
          link.href = pokemon.sprite;
          document.head.appendChild(link);
        }
      });
    }
  }, [currentPage, pokemons]);

  const handlePageChange = (page) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (!pokemons?.length) {
    return (
      <p className="text-sm text-zinc-500 dark:text-zinc-400">
        Aucun Pokémon à afficher pour le moment.
      </p>
    );
  }

  return (
    <>
      <ul className="grid w-full gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {paginatedPokemons.map((pokemon, index) => (
          <PokemonCard
            key={pokemon.id}
            pokemon={pokemon}
            index={index}
          />
        ))}
      </ul>

      <Pagination
        totalItems={pokemons.length}
        itemsPerPage={ITEMS_PER_PAGE}
        currentPage={currentPage}
        onPageChange={handlePageChange}
      />
    </>
  );
}

