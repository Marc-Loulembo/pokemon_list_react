'use client';

import Image from "next/image";
import Link from "next/link";
import { useState, useEffect } from "react";
import { fetchPokemonWithRetry } from "../services/api";
import { formatPokemonData, capitalize } from "../lib/pokemon";

export default function PokemonEvolutionCard({ pokemonName }) {
  const [pokemon, setPokemon] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadPokemon() {
      try {
        const rawPokemon = await fetchPokemonWithRetry(pokemonName);
        const formatted = formatPokemonData(rawPokemon);
        setPokemon(formatted);
      } catch (error) {
        console.error(`Erreur lors du chargement de ${pokemonName}:`, error);
      } finally {
        setLoading(false);
      }
    }
    loadPokemon();
  }, [pokemonName]);

  if (loading || !pokemon) {
    return (
      <div className="flex flex-col items-center gap-2 rounded-xl border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-900">
        <div className="h-16 w-16 animate-pulse rounded-full bg-zinc-200 dark:bg-zinc-800" />
        <div className="h-4 w-20 animate-pulse rounded bg-zinc-200 dark:bg-zinc-800" />
      </div>
    );
  }

  return (
    <Link href={`/pokemon/${pokemon.id}`}>
      <div className="flex flex-col items-center gap-2 rounded-xl border border-zinc-200 bg-white p-4 transition hover:-translate-y-1 hover:border-[var(--color-marinter)] hover:shadow-lg dark:border-zinc-800 dark:bg-zinc-900 cursor-pointer">
        <div className="relative h-16 w-16">
          <Image
            src={pokemon.sprite}
            alt={`Illustration de ${pokemon.name}`}
            fill
            sizes="4rem"
            className="object-contain"
          />
        </div>
        <p className="text-xs font-semibold text-zinc-900 dark:text-white">
          {pokemon.name}
        </p>
        <p className="text-[10px] text-zinc-500 dark:text-zinc-400">
          #{pokemon.id}
        </p>
      </div>
    </Link>
  );
}

