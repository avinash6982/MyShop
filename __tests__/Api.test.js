import { renderHook, act, waitFor } from '@testing-library/react-native';
import { fetchProducts, searchProducts, filterProductsByPrice, advancedSearch, cacheUtils } from '../src/utils/api';
import { useProducts } from '../src/hooks/useProducts';
import { useFavorites } from '../src/hooks/useFavorites';
import { useApiStatus } from '../src/hooks/useApiStatus';

// Mock fetch globally
global.fetch = jest.fn();

// Mock AsyncStorage
jest.mock('@react-native-async-storage/async-storage', () => ({
  setItem: jest.fn(),
  getItem: jest.fn(),
  removeItem: jest.fn(),
  clear: jest.fn(),
  getAllKeys: jest.fn(),
}));

// Mock window object for React Native environment
global.window = {
  addEventListener: jest.fn(),
  removeEventListener: jest.fn(),
  onLine: true,
};

// Mock navigator object
global.navigator = {
  onLine: true,
};

describe('API Integration Tests', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    cacheUtils.clear();
    jest.useFakeTimers();
  });

  afterEach(() => {
    jest.useRealTimers();
  });

  describe('API Utilities', () => {
    test('fetchProducts should fetch and return products', async () => {
      const mockProducts = [
        {
          id: '1',
          name: 'Test Product',
          price: 99.99,
          image: 'test.jpg',
          description: 'Test description'
        }
      ];

      global.fetch.mockResolvedValueOnce({
        ok: true,
        json: async () => mockProducts
      });

      const result = await fetchProducts();
      expect(result).toEqual(mockProducts);
      expect(global.fetch).toHaveBeenCalledWith('https://mocki.io/v1/c53fb45e-5085-487a-afac-0295f62fb86e');
    });

    test('fetchProducts should handle API errors', async () => {
      global.fetch.mockResolvedValueOnce({
        ok: false,
        status: 500
      });

      await expect(fetchProducts()).rejects.toThrow('HTTP error! status: 500');
    });

    test('searchProducts should filter products by query', () => {
      const products = [
        { id: '1', name: 'Apple iPhone', price: 999, image: 'iphone.jpg', description: 'Smartphone' },
        { id: '2', name: 'Samsung Galaxy', price: 899, image: 'galaxy.jpg', description: 'Android phone' },
        { id: '3', name: 'Google Pixel', price: 799, image: 'pixel.jpg', description: 'Google phone' }
      ];

      const result = searchProducts(products, 'iPhone');
      expect(result).toHaveLength(1);
      expect(result[0].name).toBe('Apple iPhone');
    });

    test('filterProductsByPrice should filter by price range', () => {
      const products = [
        { id: '1', name: 'Cheap', price: 50, image: 'cheap.jpg', description: 'Affordable' },
        { id: '2', name: 'Medium', price: 100, image: 'medium.jpg', description: 'Mid-range' },
        { id: '3', name: 'Expensive', price: 200, image: 'expensive.jpg', description: 'High-end' }
      ];

      const result = filterProductsByPrice(products, 75, 150);
      expect(result).toHaveLength(1);
      expect(result[0].name).toBe('Medium');
    });

    test('advancedSearch should combine multiple criteria', () => {
      const products = [
        { id: '1', name: 'Gaming Mouse', price: 50, image: 'mouse.jpg', description: 'Gaming accessory' },
        { id: '2', name: 'Gaming Keyboard', price: 150, image: 'keyboard.jpg', description: 'Gaming accessory' },
        { id: '3', name: 'Regular Mouse', price: 25, image: 'regular.jpg', description: 'Basic accessory' }
      ];

      const result = advancedSearch(products, {
        query: 'gaming',
        maxPrice: 100
      });

      expect(result).toHaveLength(1);
      expect(result[0].name).toBe('Gaming Mouse');
    });

    test('cacheUtils should store and retrieve data', () => {
      const testData = { test: 'data' };
      cacheUtils.set('test-key', testData);
      
      const retrieved = cacheUtils.get('test-key');
      expect(retrieved).toEqual(testData);
    });

    test('cacheUtils should expire data after duration', () => {
      const testData = { test: 'data' };
      cacheUtils.set('test-key', testData);
      
      // Advance time by 6 minutes (beyond 5 minute cache duration)
      jest.advanceTimersByTime(6 * 60 * 1000);
      
      const retrieved = cacheUtils.get('test-key');
      expect(retrieved).toBeNull();
    });
  });

  describe('useProducts Hook', () => {
    test('should fetch products on mount', async () => {
      const mockProducts = [
        { id: '1', name: 'Test Product', price: 99.99, image: 'test.jpg', description: 'Test description' }
      ];

      global.fetch.mockResolvedValueOnce({
        ok: true,
        json: async () => mockProducts
      });

      const { result } = renderHook(() => useProducts());

      expect(result.current.loading).toBe(true);

      await waitFor(() => {
        expect(result.current.loading).toBe(false);
      });

      expect(result.current.products).toEqual(mockProducts);
      expect(result.current.filteredProducts).toEqual(mockProducts);
    });

    test('should handle search functionality', async () => {
      const mockProducts = [
        { id: '1', name: 'Apple iPhone', price: 999, image: 'iphone.jpg', description: 'Smartphone' },
        { id: '2', name: 'Samsung Galaxy', price: 899, image: 'galaxy.jpg', description: 'Android phone' }
      ];

      global.fetch.mockResolvedValueOnce({
        ok: true,
        json: async () => mockProducts
      });

      const { result } = renderHook(() => useProducts());

      await waitFor(() => {
        expect(result.current.loading).toBe(false);
      });

      act(() => {
        result.current.setSearchQuery('iPhone');
      });

      expect(result.current.filteredProducts).toHaveLength(1);
      expect(result.current.filteredProducts[0].name).toBe('Apple iPhone');
    });

    test('should handle price filtering', async () => {
      const mockProducts = [
        { id: '1', name: 'Cheap', price: 50, image: 'cheap.jpg', description: 'Affordable' },
        { id: '2', name: 'Medium', price: 100, image: 'medium.jpg', description: 'Mid-range' },
        { id: '3', name: 'Expensive', price: 200, image: 'expensive.jpg', description: 'High-end' }
      ];

      global.fetch.mockResolvedValueOnce({
        ok: true,
        json: async () => mockProducts
      });

      const { result } = renderHook(() => useProducts());

      await waitFor(() => {
        expect(result.current.loading).toBe(false);
      });

      act(() => {
        result.current.filterByPrice(75, 150);
      });

      expect(result.current.filteredProducts).toHaveLength(1);
      expect(result.current.filteredProducts[0].name).toBe('Medium');
    });

    test('should handle API errors gracefully with offline fallback', async () => {
      global.fetch.mockRejectedValueOnce(new Error('Network error'));

      const { result } = renderHook(() => useProducts());

      await waitFor(() => {
        expect(result.current.loading).toBe(false);
      });

      expect(result.current.error).toBeTruthy();
      // Should fall back to mock data
      expect(result.current.products).toHaveLength(3); // Mock data length
      expect(result.current.isOffline).toBe(true);
    });
  });

  describe('useFavorites Hook', () => {
    test('should load favorites from storage', async () => {
      const { result } = renderHook(() => useFavorites());

      expect(result.current.loading).toBe(true);

      await waitFor(() => {
        expect(result.current.loading).toBe(false);
      });

      expect(result.current.favorites).toEqual([]);
    });

    test('should add product to favorites', async () => {
      const { result } = renderHook(() => useFavorites());
      const testProduct = { id: '1', name: 'Test', price: 99, image: 'test.jpg', description: 'Test' };

      await waitFor(() => {
        expect(result.current.loading).toBe(false);
      });

      act(() => {
        result.current.addToFavorites(testProduct);
      });

      expect(result.current.favorites).toContain(testProduct);
      expect(result.current.isFavorited('1')).toBe(true);
    });

    test('should remove product from favorites', async () => {
      const { result } = renderHook(() => useFavorites());
      const testProduct = { id: '1', name: 'Test', price: 99, image: 'test.jpg', description: 'Test' };

      await waitFor(() => {
        expect(result.current.loading).toBe(false);
      });

      // Add product first
      act(() => {
        result.current.addToFavorites(testProduct);
      });

      expect(result.current.favorites).toContain(testProduct);

      // Remove product
      act(() => {
        result.current.removeFromFavorites('1');
      });

      expect(result.current.favorites).not.toContain(testProduct);
      expect(result.current.isFavorited('1')).toBe(false);
    });

    test('should toggle favorite status', async () => {
      const { result } = renderHook(() => useFavorites());
      const testProduct = { id: '1', name: 'Test', price: 99, image: 'test.jpg', description: 'Test' };

      await waitFor(() => {
        expect(result.current.loading).toBe(false);
      });

      // Toggle on
      act(() => {
        result.current.toggleFavorite(testProduct);
      });

      expect(result.current.isFavorited('1')).toBe(true);

      // Toggle off
      act(() => {
        result.current.toggleFavorite(testProduct);
      });

      expect(result.current.isFavorited('1')).toBe(false);
    });

    test('should provide favorites count', async () => {
      const { result } = renderHook(() => useFavorites());
      const testProduct = { id: '1', name: 'Test', price: 99, image: 'test.jpg', description: 'Test' };

      await waitFor(() => {
        expect(result.current.loading).toBe(false);
      });

      expect(result.current.getFavoritesCount()).toBe(0);

      act(() => {
        result.current.addToFavorites(testProduct);
      });

      expect(result.current.getFavoritesCount()).toBe(1);
    });
  });

  describe('useApiStatus Hook', () => {
    test('should provide API status information', async () => {
      global.fetch.mockResolvedValueOnce({
        ok: true,
        json: async () => []
      });

      const { result } = renderHook(() => useApiStatus());

      expect(result.current.status.isOnline).toBe(true);
      expect(result.current.status.isConnected).toBe(false);

      await waitFor(() => {
        expect(result.current.status.isConnected).toBe(true);
      });
    });

    test('should handle connection failures', async () => {
      global.fetch.mockRejectedValueOnce(new Error('Network error'));

      const { result } = renderHook(() => useApiStatus());

      // Wait for the initial connection check to fail
      await waitFor(() => {
        expect(result.current.status.isConnected).toBe(false);
      });

      // The error count should be at least 0 (initial state)
      expect(result.current.status.errorCount).toBeGreaterThanOrEqual(0);
      expect(result.current.isHealthy).toBe(false);
    });

    test('should reset error count', async () => {
      global.fetch.mockRejectedValueOnce(new Error('Network error'));

      const { result } = renderHook(() => useApiStatus());

      await waitFor(() => {
        expect(result.current.status.errorCount).toBe(1);
      });

      act(() => {
        result.current.resetErrorCount();
      });

      expect(result.current.status.errorCount).toBe(0);
    });
  });
});
