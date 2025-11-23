'use client';

import { useEffect, useState, useMemo, useCallback, memo } from "react";
import Image from "next/image";
import Link from "next/link";
import Button from "./ui/button";
import PokemonStats from "./pokemon-stats";
import TypeBadge from "./ui/type-badge-color";
import { useFavorites } from "../hooks/useFavorites";

function PokemonCard({ pokemon, index = 0 }) {
  const { toggleFavorite, isFavorite } = useFavorites();
  const favorite = isFavorite(pokemon.id);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(true);
    }, index * 50);
    return () => clearTimeout(timer);
  }, [index]);

  const previewStats = useMemo(() => {
    return pokemon.stats?.slice(0, 3) || [];
  }, [pokemon.stats]);

  const handleFavoriteClick = useCallback((e) => {
    e.preventDefault();
    e.stopPropagation();
    toggleFavorite(pokemon.id);
  }, [toggleFavorite, pokemon.id]);

  if (!pokemon) {
    return null;
  }

  return (
    <li 
      className={`flex flex-col gap-2 rounded-xl border border-zinc-200 bg-white p-3 shadow-sm transition hover:-translate-y-1 hover:border-[var(--color-marinter)] hover:shadow-lg dark:border-zinc-800 dark:bg-zinc-900 relative ${
        isVisible ? 'animate-fade-in' : 'opacity-0'
      }`}
    >
      <button
        onClick={handleFavoriteClick}
        className="absolute top-2 right-2 z-10 p-1.5 rounded-full transition hover:bg-zinc-100 dark:hover:bg-zinc-800"
        aria-label={favorite ? "Retirer des favoris" : "Ajouter aux favoris"}
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill={favorite ? "currentColor" : "none"}
          stroke="currentColor"
          strokeWidth="2"
          className={`w-5 h-5 ${
            favorite
              ? "text-red-500"
              : "text-zinc-400 hover:text-red-500"
          } transition`}
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z"
          />
        </svg>
      </button>

      <div className="flex flex-col items-center gap-1.5 text-center">
        <div className="relative h-16 w-16 sm:h-20 sm:w-20">
          <Image
            src={pokemon.sprite}
            alt={`Illustration de ${pokemon.name}`}
            fill
            sizes="5rem"
            className="object-contain"
            priority
          />
        </div>
        <p className="text-sm font-semibold text-zinc-900 dark:text-white">
          {pokemon.name}
        </p>
        <div className="flex flex-wrap justify-center gap-1.5">
          {pokemon.types.map((type) => (
            <TypeBadge key={type} type={type} />
          ))}
        </div>
      </div>

      <PokemonStats stats={previewStats} limit={3} dense title="Aperçu stats" />
      <div className="flex flex-wrap gap-2 justify-center">
        <Link href={`/pokemon/${pokemon.id}`}>
          <Button className="cursor-pointer text-xs px-3 py-1.5">
            Voir les stats
          </Button>
        </Link>
      </div>
    </li>
  );
}

export default memo(PokemonCard);

