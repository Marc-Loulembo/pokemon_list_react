'use client';

import { useState, useEffect, useCallback } from 'react';

const STORAGE_KEY = 'pokemon-favorites';

export function useFavorites() {
  const [favorites, setFavorites] = useState([]);
  const [mounted, setMounted] = useState(false);

  // Charger les favoris depuis localStorage au montage
  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        setFavorites(JSON.parse(stored));
      }
    } catch (error) {
      console.error('Erreur lors du chargement des favoris:', error);
    } finally {
      setMounted(true);
    }
  }, []);

  // Sauvegarder dans localStorage à chaque changement
  useEffect(() => {
    if (!mounted) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(favorites));
    } catch (error) {
      console.error('Erreur lors de la sauvegarde des favoris:', error);
    }
  }, [favorites, mounted]);

  const isFavorite = useCallback((pokemonId) => {
    return favorites.includes(String(pokemonId));
  }, [favorites]);

  const addFavorite = useCallback((pokemonId) => {
    setFavorites((prev) => {
      const id = String(pokemonId);
      if (!prev.includes(id)) {
        return [...prev, id];
      }
      return prev;
    });
  }, []);

  const removeFavorite = useCallback((pokemonId) => {
    setFavorites((prev) => prev.filter((id) => id !== String(pokemonId)));
  }, []);

  const toggleFavorite = useCallback((pokemonId) => {
    setFavorites((prev) => {
      const id = String(pokemonId);
      if (prev.includes(id)) {
        return prev.filter((favoriteId) => favoriteId !== id);
      } else {
        return [...prev, id];
      }
    });
  }, []);

  return {
    favorites,
    addFavorite,
    removeFavorite,
    toggleFavorite,
    isFavorite,
  };
}

