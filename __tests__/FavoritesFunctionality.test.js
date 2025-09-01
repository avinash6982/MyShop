import React from 'react';
import { renderHook, act } from '@testing-library/react-native';
import { Provider } from 'react-redux';
import { configureStore } from '@reduxjs/toolkit';
import favoritesReducer from '../src/store/slices/favoritesSlice';
import { useFavorites } from '../src/hooks/useFavorites';

// Mock product data
const mockProduct = {
  id: '1',
  name: 'Test Product',
  description: 'Test Description',
  price: 99.99,
  image: 'https://example.com/image.jpg',
  category: 'electronics',
};

// Wrapper component for testing hooks
const wrapper = ({ children }) => {
  const store = configureStore({
    reducer: {
      favorites: favoritesReducer,
    },
  });
  return <Provider store={store}>{children}</Provider>;
};

describe('Favorites Functionality', () => {
  it('should add product to favorites', async () => {
    const { result } = renderHook(() => useFavorites(), { wrapper });

    // Initial state should be empty
    expect(result.current.favorites).toHaveLength(0);

    // Add product to favorites
    await act(async () => {
      await result.current.addToFavorites(mockProduct);
    });

    // Product should be added
    expect(result.current.favorites).toHaveLength(1);
    expect(result.current.favorites[0].id).toBe(mockProduct.id);
    expect(result.current.isFavorited(mockProduct.id)).toBe(true);
  });

  it('should remove product from favorites', async () => {
    const { result } = renderHook(() => useFavorites(), { wrapper });

    // First add the product
    await act(async () => {
      await result.current.addToFavorites(mockProduct);
    });

    // Verify it's added
    expect(result.current.favorites).toHaveLength(1);

    // Remove the product
    await act(async () => {
      await result.current.removeFromFavorites(mockProduct.id);
    });

    // Product should be removed
    expect(result.current.favorites).toHaveLength(0);
    expect(result.current.isFavorited(mockProduct.id)).toBe(false);
  });

  it('should clear all favorites', async () => {
    const { result } = renderHook(() => useFavorites(), { wrapper });

    // Add multiple products
    const product2 = { ...mockProduct, id: '2' };
    const product3 = { ...mockProduct, id: '3' };

    await act(async () => {
      await result.current.addToFavorites(mockProduct);
      await result.current.addToFavorites(product2);
      await result.current.addToFavorites(product3);
    });

    // Verify products are added
    expect(result.current.favorites).toHaveLength(3);

    // Clear all favorites
    await act(async () => {
      await result.current.clearFavorites();
    });

    // All favorites should be cleared
    expect(result.current.favorites).toHaveLength(0);
  });

  it('should toggle favorite status', async () => {
    const { result } = renderHook(() => useFavorites(), { wrapper });

    // Initial state
    expect(result.current.isFavorited(mockProduct.id)).toBe(false);

    // Toggle to add
    await act(async () => {
      await result.current.toggleFavorite(mockProduct);
    });

    // Should be favorited
    expect(result.current.isFavorited(mockProduct.id)).toBe(true);

    // Toggle to remove
    await act(async () => {
      await result.current.toggleFavorite(mockProduct);
    });

    // Should not be favorited
    expect(result.current.isFavorited(mockProduct.id)).toBe(false);
  });

  it('should get correct favorites count', async () => {
    const { result } = renderHook(() => useFavorites(), { wrapper });

    // Initial count should be 0
    expect(result.current.getFavoritesCount()).toBe(0);

    // Add a product
    await act(async () => {
      await result.current.addToFavorites(mockProduct);
    });

    // Count should be 1
    expect(result.current.getFavoritesCount()).toBe(1);
  });

  it('should search within favorites', async () => {
    const { result } = renderHook(() => useFavorites(), { wrapper });

    // Add a product
    await act(async () => {
      await result.current.addToFavorites(mockProduct);
    });

    // Search should find the product
    const searchResults = result.current.searchFavorites('Test');
    expect(searchResults).toHaveLength(1);
    expect(searchResults[0].id).toBe(mockProduct.id);

    // Search with non-matching term should return empty
    const noResults = result.current.searchFavorites('NonExistent');
    expect(noResults).toHaveLength(0);
  });
});
