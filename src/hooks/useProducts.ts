import { useState, useEffect, useCallback } from 'react';
import { Product } from '../types';
import { 
  fetchProducts, 
  searchProducts, 
  filterProductsByPrice, 
  advancedSearch,
  getProductById,
  refreshCache,
  getCacheStats,
  getMockProducts
} from '../utils/api';

interface UseProductsReturn {
  products: Product[];
  filteredProducts: Product[];
  loading: boolean;
  error: string | null;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  refreshProducts: () => Promise<void>;
  filterByPrice: (minPrice?: number, maxPrice?: number) => void;
  advancedFilter: (criteria: {
    query?: string;
    minPrice?: number;
    maxPrice?: number;
    category?: string;
  }) => void;
  getProduct: (id: string) => Promise<Product | null>;
  clearFilters: () => void;
  isOffline: boolean;
  cacheStats: { size: number; keys: string[]; timestamp: number };
}

export const useProducts = (): UseProductsReturn => {
  const [products, setProducts] = useState<Product[]>([]);
  const [filteredProducts, setFilteredProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [priceFilter, setPriceFilter] = useState<{ min?: number; max?: number }>({});
  const [advancedCriteria, setAdvancedCriteria] = useState<{
    query?: string;
    minPrice?: number;
    maxPrice?: number;
    category?: string;
  }>({});
  const [isOffline, setIsOffline] = useState(false);

  // Fetch products from API with offline fallback and random delay
  const fetchProductsData = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      setIsOffline(false);
      
      // Add random delay to simulate network latency (1-3 seconds)
      const randomDelay = Math.random() * 2000 + 1000;
      console.log(`Simulating network delay: ${Math.round(randomDelay)}ms`);
      
      await new Promise(resolve => setTimeout(resolve, randomDelay));
      
      const data = await fetchProducts();
      setProducts(data);
      setFilteredProducts(data);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to fetch products';
      setError(errorMessage);
      console.error('Error fetching products:', err);
      
      // Fallback to mock data if API fails
      try {
        console.log('Falling back to mock data...');
        const mockData = getMockProducts();
        setProducts(mockData);
        setFilteredProducts(mockData);
        setIsOffline(true);
        setError('Using offline data - some features may be limited');
      } catch (mockError) {
        console.error('Failed to load mock data:', mockError);
        setError('Unable to load products. Please check your connection and try again.');
      }
    } finally {
      setLoading(false);
    }
  }, []);

  // Apply search and price filters
  const applyFilters = useCallback(() => {
    let filtered = products;

    // Apply advanced search criteria
    if (Object.keys(advancedCriteria).some(key => advancedCriteria[key as keyof typeof advancedCriteria])) {
      filtered = advancedSearch(filtered, advancedCriteria);
    } else {
      // Apply basic search filter
      if (searchQuery.trim()) {
        filtered = searchProducts(filtered, searchQuery);
      }

      // Apply price filter
      if (priceFilter.min !== undefined || priceFilter.max !== undefined) {
        filtered = filterProductsByPrice(filtered, priceFilter.min, priceFilter.max);
      }
    }

    setFilteredProducts(filtered);
  }, [products, searchQuery, priceFilter, advancedCriteria]);

  // Update filtered products when filters change
  useEffect(() => {
    applyFilters();
  }, [applyFilters]);

  // Initial fetch
  useEffect(() => {
    fetchProductsData();
  }, [fetchProductsData]);

  // Refresh products and clear cache
  const refreshProducts = useCallback(async () => {
    // Clear cache to force fresh data
    refreshCache();
    await fetchProductsData();
  }, [fetchProductsData]);

  // Filter by price
  const filterByPrice = useCallback((minPrice?: number, maxPrice?: number) => {
    setPriceFilter({ min: minPrice, max: maxPrice });
  }, []);

  // Advanced filtering
  const advancedFilter = useCallback((criteria: {
    query?: string;
    minPrice?: number;
    maxPrice?: number;
    category?: string;
  }) => {
    setAdvancedCriteria(criteria);
  }, []);

  // Get individual product by ID
  const getProduct = useCallback(async (id: string): Promise<Product | null> => {
    try {
      return await getProductById(id);
    } catch (error) {
      console.error('Error fetching product by ID:', error);
      // Fallback to local search
      return products.find(p => p.id === id) || null;
    }
  }, [products]);

  // Clear all filters
  const clearFilters = useCallback(() => {
    setSearchQuery('');
    setPriceFilter({});
    setAdvancedCriteria({});
  }, []);

  // Get cache statistics
  const cacheStats = getCacheStats();

  return {
    products,
    filteredProducts,
    loading,
    error,
    searchQuery,
    setSearchQuery,
    refreshProducts,
    filterByPrice,
    advancedFilter,
    getProduct,
    clearFilters,
    isOffline,
    cacheStats,
  };
};
