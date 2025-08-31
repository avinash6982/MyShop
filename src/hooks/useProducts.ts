import { useState, useEffect, useCallback } from 'react';
import { Product } from '../types';
import { fetchProducts, searchProducts, filterProductsByPrice } from '../utils/api';

interface UseProductsReturn {
  products: Product[];
  filteredProducts: Product[];
  loading: boolean;
  error: string | null;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  refreshProducts: () => Promise<void>;
  filterByPrice: (minPrice?: number, maxPrice?: number) => void;
}

export const useProducts = (): UseProductsReturn => {
  const [products, setProducts] = useState<Product[]>([]);
  const [filteredProducts, setFilteredProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [priceFilter, setPriceFilter] = useState<{ min?: number; max?: number }>({});

  // Fetch products from API
  const fetchProductsData = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      
      const data = await fetchProducts();
      setProducts(data);
      setFilteredProducts(data);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to fetch products';
      setError(errorMessage);
      console.error('Error fetching products:', err);
    } finally {
      setLoading(false);
    }
  }, []);

  // Apply search and price filters
  const applyFilters = useCallback(() => {
    let filtered = products;

    // Apply search filter
    if (searchQuery.trim()) {
      filtered = searchProducts(filtered, searchQuery);
    }

    // Apply price filter
    if (priceFilter.min !== undefined || priceFilter.max !== undefined) {
      filtered = filterProductsByPrice(filtered, priceFilter.min, priceFilter.max);
    }

    setFilteredProducts(filtered);
  }, [products, searchQuery, priceFilter]);

  // Update filtered products when filters change
  useEffect(() => {
    applyFilters();
  }, [applyFilters]);

  // Initial fetch
  useEffect(() => {
    fetchProductsData();
  }, [fetchProductsData]);

  // Refresh products
  const refreshProducts = useCallback(async () => {
    await fetchProductsData();
  }, [fetchProductsData]);

  // Filter by price
  const filterByPrice = useCallback((minPrice?: number, maxPrice?: number) => {
    setPriceFilter({ min: minPrice, max: maxPrice });
  }, []);

  return {
    products,
    filteredProducts,
    loading,
    error,
    searchQuery,
    setSearchQuery,
    refreshProducts,
    filterByPrice,
  };
};
