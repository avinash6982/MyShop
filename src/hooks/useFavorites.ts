import { useState, useEffect, useCallback } from 'react';
import { Product } from '../types';
import { favoritesStorage } from '../utils/storage';

interface UseFavoritesReturn {
  favorites: Product[];
  loading: boolean;
  error: string | null;
  addToFavorites: (product: Product) => Promise<void>;
  removeFromFavorites: (productId: string) => Promise<void>;
  isFavorited: (productId: string) => boolean;
  clearFavorites: () => Promise<void>;
  refreshFavorites: () => Promise<void>;
}

export const useFavorites = (): UseFavoritesReturn => {
  const [favorites, setFavorites] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Load favorites from storage
  const loadFavorites = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      
      const data = await favoritesStorage.loadFavorites();
      setFavorites(data);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to load favorites';
      setError(errorMessage);
      console.error('Error loading favorites:', err);
    } finally {
      setLoading(false);
    }
  }, []);

  // Add product to favorites
  const addToFavorites = useCallback(async (product: Product) => {
    try {
      setError(null);
      
      await favoritesStorage.addToFavorites(product);
      
      // Update local state
      setFavorites(prev => {
        const exists = prev.some(fav => fav.id === product.id);
        if (!exists) {
          return [...prev, product];
        }
        return prev;
      });
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to add to favorites';
      setError(errorMessage);
      console.error('Error adding to favorites:', err);
    }
  }, []);

  // Remove product from favorites
  const removeFromFavorites = useCallback(async (productId: string) => {
    try {
      setError(null);
      
      await favoritesStorage.removeFromFavorites(productId);
      
      // Update local state
      setFavorites(prev => prev.filter(fav => fav.id !== productId));
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to remove from favorites';
      setError(errorMessage);
      console.error('Error removing from favorites:', err);
    }
  }, []);

  // Check if product is favorited
  const isFavorited = useCallback((productId: string): boolean => {
    return favorites.some(fav => fav.id === productId);
  }, [favorites]);

  // Clear all favorites
  const clearFavorites = useCallback(async () => {
    try {
      setError(null);
      
      await favoritesStorage.clearFavorites();
      setFavorites([]);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to clear favorites';
      setError(errorMessage);
      console.error('Error clearing favorites:', err);
    }
  }, []);

  // Refresh favorites from storage
  const refreshFavorites = useCallback(async () => {
    await loadFavorites();
  }, [loadFavorites]);

  // Initial load
  useEffect(() => {
    loadFavorites();
  }, [loadFavorites]);

  return {
    favorites,
    loading,
    error,
    addToFavorites,
    removeFromFavorites,
    isFavorited,
    clearFavorites,
    refreshFavorites,
  };
};
