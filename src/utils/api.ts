import { Product } from '../types';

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

// Fetch products from the mock API
export const fetchProducts = async (): Promise<Product[]> => {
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
      await new Promise(resolve => setTimeout(resolve, delay * attempt));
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
