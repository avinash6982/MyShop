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
  toggleFavorite: (product: Product) => Promise<void>;
  getFavoritesCount: () => number;
  searchFavorites: (query: string) => Product[];
  isOffline: boolean;
}

export const useFavorites = (): UseFavoritesReturn => {
  const [favorites, setFavorites] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isOffline, setIsOffline] = useState(false);

  // Load favorites from storage
  const loadFavorites = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      setIsOffline(false);
      
      const data = await favoritesStorage.loadFavorites();
      setFavorites(data);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to load favorites';
      setError(errorMessage);
      console.error('Error loading favorites:', err);
      
      // Check if it's a storage error (offline)
      if (err instanceof Error && err.message.includes('storage')) {
        setIsOffline(true);
        setError('Storage unavailable - favorites may not persist');
      }
    } finally {
      setLoading(false);
    }
  }, []);

  // Add product to favorites
  const addToFavorites = useCallback(async (product: Product) => {
    try {
      setError(null);
      
      // Optimistic update for better UX
      setFavorites(prev => {
        const exists = prev.some(fav => fav.id === product.id);
        if (!exists) {
          return [...prev, product];
        }
        return prev;
      });
      
      await favoritesStorage.addToFavorites(product);
    } catch (err) {
      // Revert optimistic update on error
      setFavorites(prev => prev.filter(fav => fav.id !== product.id));
      
      const errorMessage = err instanceof Error ? err.message : 'Failed to add to favorites';
      setError(errorMessage);
      console.error('Error adding to favorites:', err);
      
      if (err instanceof Error && err.message.includes('storage')) {
        setIsOffline(true);
      }
    }
  }, []);

  // Remove product from favorites
  const removeFromFavorites = useCallback(async (productId: string) => {
    try {
      setError(null);
      
      // Optimistic update for better UX
      const removedProduct = favorites.find(fav => fav.id === productId);
      setFavorites(prev => prev.filter(fav => fav.id !== productId));
      
      await favoritesStorage.removeFromFavorites(productId);
    } catch (err) {
      // Revert optimistic update on error
      if (removedProduct) {
        setFavorites(prev => [...prev, removedProduct]);
      }
      
      const errorMessage = err instanceof Error ? err.message : 'Failed to remove from favorites';
      setError(errorMessage);
      console.error('Error removing from favorites:', err);
      
      if (err instanceof Error && err.message.includes('storage')) {
        setIsOffline(true);
      }
    }
  }, [favorites]);

  // Toggle favorite status
  const toggleFavorite = useCallback(async (product: Product) => {
    const isCurrentlyFavorited = favorites.some(fav => fav.id === product.id);
    
    if (isCurrentlyFavorited) {
      await removeFromFavorites(product.id);
    } else {
      await addToFavorites(product);
    }
  }, [favorites, addToFavorites, removeFromFavorites]);

  // Check if product is favorited
  const isFavorited = useCallback((productId: string): boolean => {
    return favorites.some(fav => fav.id === productId);
  }, [favorites]);

  // Clear all favorites
  const clearFavorites = useCallback(async () => {
    try {
      setError(null);
      
      // Optimistic update
      const previousFavorites = [...favorites];
      setFavorites([]);
      
      await favoritesStorage.clearFavorites();
    } catch (err) {
      // Revert optimistic update on error
      setFavorites(previousFavorites);
      
      const errorMessage = err instanceof Error ? err.message : 'Failed to clear favorites';
      setError(errorMessage);
      console.error('Error clearing favorites:', err);
      
      if (err instanceof Error && err.message.includes('storage')) {
        setIsOffline(true);
      }
    }
  }, [favorites]);

  // Refresh favorites from storage
  const refreshFavorites = useCallback(async () => {
    await loadFavorites();
  }, [loadFavorites]);

  // Get favorites count
  const getFavoritesCount = useCallback((): number => {
    return favorites.length;
  }, [favorites]);

  // Search within favorites
  const searchFavorites = useCallback((query: string): Product[] => {
    if (!query.trim()) {
      return favorites;
    }
    
    const searchTerm = query.toLowerCase().trim();
    return favorites.filter(favorite =>
      favorite.name.toLowerCase().includes(searchTerm) ||
      favorite.description.toLowerCase().includes(searchTerm)
    );
  }, [favorites]);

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
    toggleFavorite,
    getFavoritesCount,
    searchFavorites,
    isOffline,
  };
};
