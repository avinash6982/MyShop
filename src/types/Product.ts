export interface Product {
  id: string;
  name: string;
  price: number;
  image: string;
  description: string;
}

export interface ProductListResponse {
  products: Product[];
  loading: boolean;
  error: string | null;
}

export interface ProductFilters {
  search: string;
  category?: string;
  minPrice?: number;
  maxPrice?: number;
}
