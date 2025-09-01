import { useCallback } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { Product } from '../types';
import { RootState, AppDispatch } from '../store/store';
import {
  addToFavoritesAsync,
  removeFromFavoritesAsync,
  clearFavoritesAsync,
  loadFavoritesAsync,
  addToFavoritesSync,
  removeFromFavoritesSync,
  clearFavoritesSync,
} from '../store/slices/favoritesSlice';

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
}

export const useFavorites = (): UseFavoritesReturn => {
  const dispatch = useDispatch<AppDispatch>();
  
  // Get state from Redux store
  const { items: favorites, loading, error } = useSelector((state: RootState) => state.favorites);

  // Add product to favorites
  const addToFavorites = useCallback(async (product: Product) => {
    try {
      // Optimistic update for immediate UI response
      dispatch(addToFavoritesSync(product));
      
      // Async operation for persistence
      await dispatch(addToFavoritesAsync(product)).unwrap();
    } catch (err) {
      // Revert optimistic update on error
      dispatch(removeFromFavoritesSync(product.id));
      console.error('Error adding to favorites:', err);
      throw err;
    }
  }, [dispatch]);

  // Remove product from favorites
  const removeFromFavorites = useCallback(async (productId: string) => {
    try {
      // Optimistic update for immediate UI response
      dispatch(removeFromFavoritesSync(productId));
      
      // Async operation for persistence
      await dispatch(removeFromFavoritesAsync(productId)).unwrap();
    } catch (err) {
      // Revert optimistic update on error
      const product = favorites.find(fav => fav.id === productId);
      if (product) {
        dispatch(addToFavoritesSync(product));
      }
      console.error('Error removing from favorites:', err);
      throw err;
    }
  }, [dispatch, favorites]);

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
      // Optimistic update for immediate UI response
      dispatch(clearFavoritesSync());
      
      // Async operation for persistence
      await dispatch(clearFavoritesAsync()).unwrap();
    } catch (err) {
      // Revert optimistic update on error
      const previousFavorites = [...favorites];
      previousFavorites.forEach(product => {
        dispatch(addToFavoritesSync(product));
      });
      console.error('Error clearing favorites:', err);
      throw err;
    }
  }, [dispatch, favorites]);

  // Refresh favorites from storage
  const refreshFavorites = useCallback(async () => {
    try {
      await dispatch(loadFavoritesAsync()).unwrap();
    } catch (err) {
      console.error('Error refreshing favorites:', err);
      throw err;
    }
  }, [dispatch]);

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
  };
};
