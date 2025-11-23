'use client';

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePokemonDetails } from "../hooks/usePokemonDetails";
import { fetchPokemonSpecies, fetchEvolutionChain } from "../services/api";
import { formatPokemonData, extractEvolutionChain } from "../lib/pokemon";
import Button from "../components/ui/button";
import PokemonStats from "../components/pokemon-stats";
import TypeBadge from "../components/ui/type-badge-color";
import PokemonEvolutionCard from "../components/pokemon-evolution-card";

export default function PokemonDetailPage({ pokemonId }) {
  const { pokemon: rawPokemon } = usePokemonDetails(pokemonId);
  const [pokemon, setPokemon] = useState(null);
  const [evolutionChain, setEvolutionChain] = useState([]);

  useEffect(() => {
    if (!rawPokemon) return;

    const formattedPokemon = formatPokemonData(rawPokemon);
    setPokemon(formattedPokemon);

    async function loadEvolutionChain() {
      try {
        const species = await fetchPokemonSpecies(pokemonId);
        if (species?.evolution_chain?.url) {
          const evolutionChainId = species.evolution_chain.url.split('/').filter(Boolean).pop();
          const evolutionData = await fetchEvolutionChain(evolutionChainId);
          setEvolutionChain(extractEvolutionChain(evolutionData.chain));
        }
      } catch (error) {
        console.error("Erreur lors de la récupération de la chaîne d'évolution:", error);
      }
    }

    loadEvolutionChain();
  }, [rawPokemon, pokemonId]);

  if (!pokemon) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
        <main className="flex min-h-screen w-full max-w-4xl flex-col gap-10 rounded-3xl bg-white px-8 py-14 shadow-lg dark:bg-zinc-900">
          <div className="flex flex-col items-center gap-4 text-center">
            <p className="text-sm text-zinc-500 dark:text-zinc-400">
              Chargement...
            </p>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex min-h-screen w-full max-w-4xl flex-col gap-10 rounded-3xl bg-white px-8 py-14 shadow-lg dark:bg-zinc-900">
        <div className="flex items-center gap-4">
          <Link href="/">
            <Button variant="outline">
              ← Retour
            </Button>
          </Link>
        </div>

        <div className="flex flex-col gap-8 sm:flex-row">
          <div className="flex flex-1 flex-col items-center gap-4 text-center">
            <div className="relative h-48 w-48 sm:h-64 sm:w-64">
              <Image
                src={pokemon.sprite}
                alt={`Illustration de ${pokemon.name}`}
                fill
                sizes="16rem"
                className="object-contain"
                priority
              />
            </div>
            <div className="flex flex-col gap-1">
              <p className="text-xs uppercase tracking-[0.4em] text-zinc-400">
                #{pokemon.id}
              </p>
              <h1 className="text-3xl font-bold text-zinc-900 dark:text-white">
                {pokemon.name}
              </h1>
              <div className="flex flex-wrap justify-center gap-2 mt-2">
                {pokemon.types.map((type) => (
                  <TypeBadge key={type} type={type} />
                ))}
              </div>
            </div>
            <dl className="flex w-full flex-wrap justify-center gap-6 text-sm text-zinc-600 dark:text-zinc-300">
              <div className="flex flex-col items-center">
                <dt className="text-xs uppercase tracking-[0.3em] text-zinc-400">
                  Taille
                </dt>
                <dd className="font-semibold">{pokemon.height} m</dd>
              </div>
              <div className="flex flex-col items-center">
                <dt className="text-xs uppercase tracking-[0.3em] text-zinc-400">
                  Poids
                </dt>
                <dd className="font-semibold">{pokemon.weight} kg</dd>
              </div>
            </dl>
          </div>

          <div className="flex-1 flex flex-col gap-6">
            <PokemonStats stats={pokemon.stats} title="Statistiques" />
            
            {pokemon.moves && pokemon.moves.length > 0 && (
              <div className="flex flex-col gap-3">
                <p className="text-xs font-semibold uppercase tracking-[0.3em] text-zinc-400">
                  Attaques principales
                </p>
                <ul className="flex flex-wrap gap-2">
                  {pokemon.moves.slice(0, 6).map((move, index) => (
                    <li
                      key={index}
                      className="rounded-full bg-zinc-100 px-3 py-1 text-xs font-medium text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300"
                    >
                      {move.replace(/-/g, " ")}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>

        {evolutionChain.length > 0 && (
          <div className="flex flex-col gap-4">
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-zinc-400">
              Chaîne d'évolution
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4">
              {evolutionChain.map((evolutionName, index) => (
                <div key={index} className="flex items-center gap-4">
                  <PokemonEvolutionCard pokemonName={evolutionName} />
                  {index < evolutionChain.length - 1 && (
                    <span className="text-xl text-zinc-400 dark:text-zinc-500">→</span>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}
      </main>
    </div>
  );
}