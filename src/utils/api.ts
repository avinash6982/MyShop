import { Product, Category } from '../types';

// Mock API endpoint from the requirements
export const API_URL = 'https://mocki.io/v1/c53fb45e-5085-487a-afac-0295f62fb86e';

// API response types
export interface ApiResponse<T> {
  data: T;
  success: boolean;
  error?: string;
}

// API error class
export class ApiError extends Error {
  constructor(
    message: string,
    public status?: number,
    public code?: string
  ) {
    super(message);
    this.name = 'ApiError';
  }
}

// Cache configuration
const CACHE_DURATION = 5 * 60 * 1000; // 5 minutes
const cache = new Map<string, { data: any; timestamp: number }>();

// Cache utilities
export const cacheUtils = {
  // Get cached data if still valid
  get<T>(key: string): T | null {
    const cached = cache.get(key);
    if (cached && Date.now() - cached.timestamp < CACHE_DURATION) {
      return cached.data;
    }
    return null;
  },

  // Set cache data with timestamp
  set<T>(key: string, data: T): void {
    cache.set(key, { data, timestamp: Date.now() });
  },

  // Clear expired cache entries
  cleanup(): void {
    const now = Date.now();
    for (const [key, value] of cache.entries()) {
      if (now - value.timestamp >= CACHE_DURATION) {
        cache.delete(key);
      }
    }
  },

  // Clear all cache
  clear(): void {
    cache.clear();
  },

  // Get cache size
  size(): number {
    return cache.size;
  }
};

// Fetch products from the mock API with caching
export const fetchProducts = async (): Promise<Product[]> => {
  const cacheKey = 'products';
  
  // Check cache first
  const cached = cacheUtils.get<Product[]>(cacheKey);
  if (cached) {
    return cached;
  }

  try {
    const response = await fetch(API_URL);
    
    if (!response.ok) {
      throw new ApiError(
        `HTTP error! status: ${response.status}`,
        response.status
      );
    }
    
    const data = await response.json();
    
    // Validate that the response is an array of products
    if (!Array.isArray(data)) {
      throw new ApiError('Invalid response format: expected array of products');
    }
    
    // Validate each product has required fields
    const products = data.map((item: any) => {
      if (!item.id || !item.name || typeof item.price !== 'number' || !item.image || !item.description) {
        throw new ApiError(`Invalid product data: missing required fields`);
      }
      return item as Product;
    });
    
    // Cache the successful response
    cacheUtils.set(cacheKey, products);
    
    return products;
  } catch (error) {
    if (error instanceof ApiError) {
      throw error;
    }
    
    // Handle network errors
    if (error instanceof TypeError && error.message.includes('fetch')) {
      throw new ApiError('Network error: unable to fetch products');
    }
    
    // Handle other errors
    throw new ApiError(`Unexpected error: ${error instanceof Error ? error.message : 'Unknown error'}`);
  }
};

// Retry mechanism for failed requests
export const fetchProductsWithRetry = async (
  maxRetries: number = 3,
  delay: number = 1000
): Promise<Product[]> => {
  let lastError: Error;
  
  for (let attempt = 1; attempt <= maxRetries; attempt++) {
    try {
      return await fetchProducts();
    } catch (error) {
      lastError = error instanceof Error ? error : new Error('Unknown error');
      
      if (attempt === maxRetries) {
        break;
      }
      
      // Wait before retrying
      await new Promise<void>(resolve => setTimeout(resolve, delay * attempt));
    }
  }
  
  throw lastError!;
};

// Mock data fallback (in case API is unavailable)
export const getMockProducts = (): Product[] => [
  {
    id: '1',
    name: 'Wireless Headphones',
    price: 59.99,
    image: 'https://picsum.photos/id/1010/300/200',
    description: 'Noise-cancelling over-ear wireless headphones with 20 hours of battery life.'
  },
  {
    id: '2',
    name: 'Smartwatch Pro',
    price: 199.99,
    image: 'https://picsum.photos/id/1011/300/200',
    description: 'Track your fitness, heart rate, and receive notifications on the go.'
  },
  {
    id: '3',
    name: 'Gaming Mouse',
    price: 39.99,
    image: 'https://picsum.photos/id/1012/300/200',
    description: 'Ergonomic gaming mouse with 6 customizable buttons and RGB lighting.'
  }
];

// Search products by name (client-side filtering)
export const searchProducts = (products: Product[], query: string): Product[] => {
  if (!query.trim()) {
    return products;
  }
  
  const searchTerm = query.toLowerCase().trim();
  return products.filter(product =>
    product.name.toLowerCase().includes(searchTerm) ||
    product.description.toLowerCase().includes(searchTerm)
  );
};

// Filter products by price range
export const filterProductsByPrice = (
  products: Product[],
  minPrice?: number,
  maxPrice?: number
): Product[] => {
  return products.filter(product => {
    if (minPrice !== undefined && product.price < minPrice) {
      return false;
    }
    if (maxPrice !== undefined && product.price > maxPrice) {
      return false;
    }
    return true;
  });
};

// Enhanced search with multiple criteria
export const advancedSearch = (
  products: Product[],
  criteria: {
    query?: string;
    minPrice?: number;
    maxPrice?: number;
    category?: string;
  }
): Product[] => {
  let filtered = products;

  // Apply search query
  if (criteria.query?.trim()) {
    filtered = searchProducts(filtered, criteria.query);
  }

  // Apply price filter
  if (criteria.minPrice !== undefined || criteria.maxPrice !== undefined) {
    filtered = filterProductsByPrice(filtered, criteria.minPrice, criteria.maxPrice);
  }

  // Apply category filter
  if (criteria.category && criteria.category !== 'all') {
    filtered = filtered.filter(product => 
      analyzeProductCategory(product) === criteria.category
    );
  }

  return filtered;
};

// Get categories with product counts based on actual product data analysis
export const getCategoriesWithCounts = (products: Product[]): Category[] => {
  const categoryMap = new Map<string, number>();
  
  // Analyze products and assign categories based on names and descriptions
  products.forEach(product => {
    const category = analyzeProductCategory(product);
    const count = categoryMap.get(category) || 0;
    categoryMap.set(category, count + 1);
  });

  // Define category metadata with appropriate icons and colors
  const categoryMetadata: Record<string, { name: string; iconName: string; color: string }> = {
    'all': { name: 'All', iconName: 'sparkles', color: '#007AFF' },
    'computers': { name: 'Computers', iconName: 'computer', color: '#34C759' },
    'gaming': { name: 'Gaming', iconName: 'gaming', color: '#AF52DE' },
    'audio': { name: 'Audio', iconName: 'speaker', color: '#FF3B30' },
    'smart-home': { name: 'Smart Home', iconName: 'homeIcon', color: '#FF2D92' },
    'cameras': { name: 'Cameras', iconName: 'camera', color: '#FF9500' },
    'wearables': { name: 'Wearables', iconName: 'health', color: '#FF6B35' },
    'accessories': { name: 'Accessories', iconName: 'sparkles', color: '#5856D6' },
    'mobile': { name: 'Mobile', iconName: 'phone', color: '#30D158' },
    'appliances': { name: 'Appliances', iconName: 'homeIcon', color: '#FF6B35' },
  };

  // Build categories array with counts
  const categories: Category[] = [];
  
  // Add "All" category first
  categories.push({
    id: 'all',
    name: categoryMetadata.all.name,
    iconName: categoryMetadata.all.iconName,
    color: categoryMetadata.all.color,
    count: products.length
  });

  // Add other categories
  for (const [categoryId, count] of categoryMap.entries()) {
    if (categoryId !== 'all' && categoryMetadata[categoryId]) {
      categories.push({
        id: categoryId,
        name: categoryMetadata[categoryId].name,
        iconName: categoryMetadata[categoryId].iconName,
        color: categoryMetadata[categoryId].color,
        count
      });
    }
  }

  return categories;
};

// Analyze product and assign category based on name and description
const analyzeProductCategory = (product: Product): string => {
  const name = product.name.toLowerCase();
  const description = product.description.toLowerCase();
  
  // Gaming products
  if (name.includes('gaming') || description.includes('gaming') || 
      name.includes('game') || description.includes('game') ||
      name.includes('rgb') || description.includes('rgb')) {
    return 'gaming';
  }
  
  // Audio products
  if (name.includes('headphone') || name.includes('earbud') || 
      name.includes('speaker') || name.includes('microphone') ||
      description.includes('audio') || description.includes('sound') ||
      description.includes('noise-cancelling') || description.includes('bass')) {
    return 'audio';
  }
  
  // Computer products
  if (name.includes('keyboard') || name.includes('monitor') || 
      name.includes('laptop') || name.includes('tablet') ||
      name.includes('webcam') || name.includes('ssd') ||
      description.includes('computer') || description.includes('usb') ||
      description.includes('hdmi') || description.includes('ethernet')) {
    return 'computers';
  }
  
  // Smart Home products
  if (name.includes('smart') || description.includes('smart') ||
      name.includes('wi-fi') || description.includes('wi-fi') ||
      name.includes('app control') || description.includes('app control') ||
      name.includes('hub') || description.includes('hub')) {
    return 'smart-home';
  }
  
  // Camera products
  if (name.includes('camera') || name.includes('drone') ||
      description.includes('4k') || description.includes('photo') ||
      description.includes('video') || description.includes('lens')) {
    return 'cameras';
  }
  
  // Wearable products
  if (name.includes('watch') || name.includes('tracker') ||
      description.includes('fitness') || description.includes('heart rate') ||
      description.includes('sleep tracking')) {
    return 'wearables';
  }
  
  // Mobile products
  if (name.includes('phone') || name.includes('mobile') ||
      description.includes('mobile') || description.includes('portable')) {
    return 'mobile';
  }
  
  // Appliance products
  if (name.includes('refrigerator') || name.includes('washing') ||
      name.includes('coffee') || name.includes('thermostat') ||
      description.includes('appliance') || description.includes('home')) {
    return 'appliances';
  }
  
  // Default to accessories for other items
  return 'accessories';
};

// Get product by ID with caching
export const getProductById = async (id: string): Promise<Product | null> => {
  const cacheKey = `product_${id}`;
  
  // Check cache first
  const cached = cacheUtils.get<Product>(cacheKey);
  if (cached) {
    return cached;
  }

  try {
    const products = await fetchProducts();
    const product = products.find(p => p.id === id);
    
    if (product) {
      // Cache individual product
      cacheUtils.set(cacheKey, product);
      return product;
    }
    
    return null;
  } catch (error) {
    console.error('Error fetching product by ID:', error);
    return null;
  }
};

// Refresh cache (useful for pull-to-refresh)
export const refreshCache = (): void => {
  cacheUtils.clear();
};

// Get cache statistics
export const getCacheStats = () => {
  return {
    size: cacheUtils.size(),
    keys: Array.from(cache.keys()),
    timestamp: Date.now()
  };
};
