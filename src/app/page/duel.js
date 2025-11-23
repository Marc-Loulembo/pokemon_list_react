'use client';

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { fetchPokemonWithRetry } from "../services/api";
import { formatPokemonData } from "../lib/pokemon";
import Button from "../components/ui/button";
import Navigation from "../components/navigation";
import TypeBadge from "../components/ui/type-badge-color";

export default function DuelPage() {
  const [pokemon1, setPokemon1] = useState(null);
  const [pokemon2, setPokemon2] = useState(null);
  const [pokemon1Id, setPokemon1Id] = useState('');
  const [pokemon2Id, setPokemon2Id] = useState('');
  const [loading1, setLoading1] = useState(false);
  const [loading2, setLoading2] = useState(false);
  const [winner, setWinner] = useState(null);

  const loadPokemon1 = async () => {
    if (!pokemon1Id.trim()) return;
    setLoading1(true);
    try {
      const raw = await fetchPokemonWithRetry(pokemon1Id);
      setPokemon1(formatPokemonData(raw));
    } catch (error) {
      console.error('Erreur lors du chargement du Pokémon 1:', error);
      setPokemon1(null);
    } finally {
      setLoading1(false);
    }
  };

  const loadPokemon2 = async () => {
    if (!pokemon2Id.trim()) return;
    setLoading2(true);
    try {
      const raw = await fetchPokemonWithRetry(pokemon2Id);
      setPokemon2(formatPokemonData(raw));
    } catch (error) {
      console.error('Erreur lors du chargement du Pokémon 2:', error);
      setPokemon2(null);
    } finally {
      setLoading2(false);
    }
  };

  const calculateScore = (pokemon) => {
    if (!pokemon) return 0;
    return pokemon.stats.reduce((total, stat) => total + stat.value, 0);
  };

  const comparePokemons = () => {
    if (!pokemon1 || !pokemon2) return;

    const score1 = calculateScore(pokemon1);
    const score2 = calculateScore(pokemon2);

    if (score1 > score2) {
      setWinner({ pokemon: pokemon1, score: score1, opponentScore: score2 });
    } else if (score2 > score1) {
      setWinner({ pokemon: pokemon2, score: score2, opponentScore: score1 });
    } else {
      setWinner({ pokemon: null, score: score1, isDraw: true });
    }
  };

  useEffect(() => {
    if (pokemon1 && pokemon2) {
      comparePokemons();
    } else {
      setWinner(null);
    }
  }, [pokemon1, pokemon2]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex min-h-screen w-full max-w-6xl flex-col gap-10 rounded-3xl bg-white px-8 py-14 shadow-lg dark:bg-zinc-900">
        <div className="flex items-center justify-between">
          <div className="flex flex-col gap-4">
            <p className="text-sm font-semibold uppercase tracking-[0.4em] text-[var(--color-marinter)]">
              Mini-Jeu
            </p>
            <h1 className="text-4xl font-bold text-zinc-900 dark:text-white">
              Duel Pokémon
            </h1>
            <p className="text-base text-zinc-600 dark:text-zinc-300">
              Comparez deux Pokémon et découvrez le plus fort !
            </p>
          </div>
          <Navigation />
        </div>

        <div className="grid gap-8 md:grid-cols-2">
          {/* Pokémon 1 */}
          <div className="flex flex-col gap-4 rounded-xl border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-900">
            <div className="flex items-center gap-4">
              <input
                type="text"
                placeholder="ID ou nom du Pokémon 1"
                value={pokemon1Id}
                onChange={(e) => setPokemon1Id(e.target.value)}
                className="flex-1 rounded-full border border-zinc-200 bg-white px-4 py-2 text-sm text-zinc-900 placeholder:text-zinc-400 focus:border-[var(--color-marinter)] focus:outline-none dark:border-zinc-700 dark:bg-zinc-800 dark:text-white dark:placeholder:text-zinc-500"
              />
              <Button onClick={loadPokemon1} disabled={loading1 || !pokemon1Id.trim()}>
                {loading1 ? '...' : 'Charger'}
              </Button>
            </div>

            {pokemon1 && (
              <div className="flex flex-col items-center gap-4">
                <div className="relative h-32 w-32">
                  <Image
                    src={pokemon1.sprite}
                    alt={pokemon1.name}
                    fill
                    sizes="8rem"
                    className="object-contain"
                  />
                </div>
                <div className="text-center">
                  <h3 className="text-xl font-bold text-zinc-900 dark:text-white">
                    {pokemon1.name}
                  </h3>
                  <p className="text-xs text-zinc-500 dark:text-zinc-400">#{pokemon1.id}</p>
                </div>
                <div className="flex flex-wrap justify-center gap-2">
                  {pokemon1.types.map((type) => (
                    <TypeBadge key={type} type={type} />
                  ))}
                </div>
                <div className="w-full rounded-lg bg-zinc-100 p-4 dark:bg-zinc-800">
                  <p className="text-center text-sm font-semibold text-zinc-900 dark:text-white">
                    Score total: {calculateScore(pokemon1)}
                  </p>
                  <div className="mt-2 grid grid-cols-2 gap-2 text-xs">
                    {pokemon1.stats.map((stat) => (
                      <div key={stat.id} className="flex justify-between">
                        <span className="text-zinc-600 dark:text-zinc-400">{stat.label}:</span>
                        <span className="font-semibold text-zinc-900 dark:text-white">
                          {stat.value}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* VS */}
          <div className="flex items-center justify-center md:col-span-2">
            <div className="rounded-full bg-[var(--color-marinter)] px-8 py-4 text-2xl font-bold text-white">
              VS
            </div>
          </div>

          {/* Pokémon 2 */}
          <div className="flex flex-col gap-4 rounded-xl border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-900 md:col-start-2">
            <div className="flex items-center gap-4">
              <input
                type="text"
                placeholder="ID ou nom du Pokémon 2"
                value={pokemon2Id}
                onChange={(e) => setPokemon2Id(e.target.value)}
                className="flex-1 rounded-full border border-zinc-200 bg-white px-4 py-2 text-sm text-zinc-900 placeholder:text-zinc-400 focus:border-[var(--color-marinter)] focus:outline-none dark:border-zinc-700 dark:bg-zinc-800 dark:text-white dark:placeholder:text-zinc-500"
              />
              <Button onClick={loadPokemon2} disabled={loading2 || !pokemon2Id.trim()}>
                {loading2 ? '...' : 'Charger'}
              </Button>
            </div>

            {pokemon2 && (
              <div className="flex flex-col items-center gap-4">
                <div className="relative h-32 w-32">
                  <Image
                    src={pokemon2.sprite}
                    alt={pokemon2.name}
                    fill
                    sizes="8rem"
                    className="object-contain"
                  />
                </div>
                <div className="text-center">
                  <h3 className="text-xl font-bold text-zinc-900 dark:text-white">
                    {pokemon2.name}
                  </h3>
                  <p className="text-xs text-zinc-500 dark:text-zinc-400">#{pokemon2.id}</p>
                </div>
                <div className="flex flex-wrap justify-center gap-2">
                  {pokemon2.types.map((type) => (
                    <TypeBadge key={type} type={type} />
                  ))}
                </div>
                <div className="w-full rounded-lg bg-zinc-100 p-4 dark:bg-zinc-800">
                  <p className="text-center text-sm font-semibold text-zinc-900 dark:text-white">
                    Score total: {calculateScore(pokemon2)}
                  </p>
                  <div className="mt-2 grid grid-cols-2 gap-2 text-xs">
                    {pokemon2.stats.map((stat) => (
                      <div key={stat.id} className="flex justify-between">
                        <span className="text-zinc-600 dark:text-zinc-400">{stat.label}:</span>
                        <span className="font-semibold text-zinc-900 dark:text-white">
                          {stat.value}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Résultat */}
        {winner && (
          <div className="rounded-xl border-2 border-[var(--color-marinter)] bg-zinc-50 p-6 text-center dark:bg-zinc-800">
            {winner.isDraw ? (
              <div>
                <h2 className="text-2xl font-bold text-zinc-900 dark:text-white">Match nul !</h2>
                <p className="mt-2 text-zinc-600 dark:text-zinc-400">
                  Les deux Pokémon ont le même score total : {winner.score}
                </p>
              </div>
            ) : (
              <div>
                <h2 className="text-2xl font-bold text-[var(--color-marinter)]">
                  🏆 {winner.pokemon.name} gagne !
                </h2>
                <p className="mt-2 text-zinc-600 dark:text-zinc-400">
                  Score: {winner.score} vs {winner.opponentScore}
                </p>
              </div>
            )}
          </div>
        )}

        <div className="flex justify-center">
          <Link href="/">
            <Button variant="outline">Retour à la liste</Button>
          </Link>
        </div>
      </main>
    </div>
  );
}

