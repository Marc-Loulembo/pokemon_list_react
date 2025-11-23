'use client';

import { useState, useEffect, useMemo } from "react";
import Link from "next/link";
import { useFavorites } from "../hooks/useFavorites";
import { fetchPokemonWithRetry } from "../services/api";
import { formatPokemonData } from "../lib/pokemon";
import PokemonGrid from "../components/pokemon-grid";
import Button from "../components/ui/button";
import Navigation from "../components/navigation";

export default function FavoritesPage() {
  const { favorites } = useFavorites();
  const [favoritePokemons, setFavoritePokemons] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function loadFavoritePokemons() {
      if (favorites.length === 0) {
        setFavoritePokemons([]);
        setLoading(false);
        return;
      }

      setLoading(true);
      setError(null);

      try {
        const pokemonPromises = favorites.map((id) =>
          fetchPokemonWithRetry(id).catch((err) => {
            console.error(`Erreur lors du chargement du Pokémon ${id}:`, err);
            return null;
          })
        );

        const results = await Promise.all(pokemonPromises);
        const validPokemons = results
          .filter((pokemon) => pokemon !== null)
          .map(formatPokemonData);

        setFavoritePokemons(validPokemons);
      } catch (err) {
        setError(err);
        console.error("Erreur lors du chargement des favoris:", err);
      } finally {
        setLoading(false);
      }
    }

    loadFavoritePokemons();
  }, [favorites]);

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
        <main className="flex min-h-screen w-full max-w-4xl flex-col gap-10 rounded-3xl bg-white px-8 py-14 shadow-lg dark:bg-zinc-900">
          <div className="flex flex-col items-center gap-4">
            <p className="text-sm text-zinc-500 dark:text-zinc-400">
              Chargement de vos favoris...
            </p>
          </div>
        </main>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
        <main className="flex min-h-screen w-full max-w-4xl flex-col gap-10 rounded-3xl bg-white px-8 py-14 shadow-lg dark:bg-zinc-900">
          <div className="flex flex-col items-center gap-4 text-center">
            <h1 className="text-2xl font-bold text-zinc-900 dark:text-white">
              Erreur
            </h1>
            <p className="text-sm text-zinc-500 dark:text-zinc-400">
              Une erreur est survenue lors du chargement de vos favoris.
            </p>
            <Link href="/">
              <Button variant="primary">Retour à l'accueil</Button>
            </Link>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex min-h-screen w-full max-w-4xl flex-col gap-10 rounded-3xl bg-white px-8 py-14 shadow-lg dark:bg-zinc-900">
        <div className="flex items-center justify-between">
          <div className="flex flex-col gap-4">
            <p className="text-sm font-semibold uppercase tracking-[0.4em] text-[var(--color-marinter)]">
              Mes Favoris
            </p>
            <h1 className="text-4xl font-bold text-zinc-900 dark:text-white">
              Pokémon favoris
            </h1>
            <p className="text-base text-zinc-600 dark:text-zinc-300">
              {favoritePokemons.length} Pokémon{favoritePokemons.length > 1 ? "s" : ""} favori{favoritePokemons.length > 1 ? "s" : ""}
            </p>
          </div>
          <Navigation />
        </div>

        {favoritePokemons.length === 0 ? (
          <div className="flex flex-col items-center gap-4 text-center py-12">
            <p className="text-lg font-semibold text-zinc-900 dark:text-white">
              Aucun favori pour le moment
            </p>
            <p className="text-sm text-zinc-500 dark:text-zinc-400">
              Ajoutez des Pokémon à vos favoris en cliquant sur l'icône cœur
            </p>
            <Link href="/">
              <Button variant="primary">Voir tous les Pokémon</Button>
            </Link>
          </div>
        ) : (
          <PokemonGrid pokemons={favoritePokemons} />
        )}
      </main>
    </div>
  );
}

