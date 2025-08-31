import { Product } from './Product';

export interface RootState {
  products: ProductsState;
  favorites: FavoritesState;
  theme: ThemeState;
  language: LanguageState;
}

export interface ProductsState {
  items: Product[];
  loading: boolean;
  error: string | null;
  searchQuery: string;
  filteredItems: Product[];
}

export interface FavoritesState {
  items: Product[];
  loading: boolean;
  error: string | null;
}

export interface ThemeState {
  isDark: boolean;
  loading: boolean;
}

export interface LanguageState {
  currentLanguage: string;
  isRTL: boolean;
  loading: boolean;
}

// Action types
export interface AddToFavoritesAction {
  product: Product;
}

export interface RemoveFromFavoritesAction {
  productId: string;
}

export interface SetProductsAction {
  products: Product[];
}

export interface SetSearchQueryAction {
  query: string;
}

export interface ToggleThemeAction {
  isDark?: boolean;
}

export interface SetLanguageAction {
  language: string;
}
