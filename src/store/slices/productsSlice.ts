import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import { Product } from '../../types';
import { fetchProducts, searchProducts, filterProductsByPrice } from '../../utils/api';

interface ProductsState {
  items: Product[];
  filteredItems: Product[];
  loading: boolean;
  error: string | null;
  searchQuery: string;
  priceFilter: {
    min?: number;
    max?: number;
  };
}

const initialState: ProductsState = {
  items: [],
  filteredItems: [],
  loading: false,
  error: null,
  searchQuery: '',
  priceFilter: {},
};

// Async thunk for fetching products
export const fetchProductsAsync = createAsyncThunk(
  'products/fetchProducts',
  async (_, { rejectWithValue }) => {
    try {
      const products = await fetchProducts();
      return products;
    } catch (error) {
      return rejectWithValue(error instanceof Error ? error.message : 'Failed to fetch products');
    }
  }
);

const productsSlice = createSlice({
  name: 'products',
  initialState,
  reducers: {
    setSearchQuery: (state, action: PayloadAction<string>) => {
      state.searchQuery = action.payload;
      // Apply filters immediately
      let filtered = state.items;
      
      if (state.searchQuery.trim()) {
        filtered = searchProducts(filtered, state.searchQuery);
      }
      
      if (state.priceFilter.min !== undefined || state.priceFilter.max !== undefined) {
        filtered = filterProductsByPrice(filtered, state.priceFilter.min, state.priceFilter.max);
      }
      
      state.filteredItems = filtered;
    },
    
    setPriceFilter: (state, action: PayloadAction<{ min?: number; max?: number }>) => {
      state.priceFilter = action.payload;
      // Apply filters immediately
      let filtered = state.items;
      
      if (state.searchQuery.trim()) {
        filtered = searchProducts(filtered, state.searchQuery);
      }
      
      if (state.priceFilter.min !== undefined || state.priceFilter.max !== undefined) {
        filtered = filterProductsByPrice(filtered, state.priceFilter.min, state.priceFilter.max);
      }
      
      state.filteredItems = filtered;
    },
    
    clearFilters: (state) => {
      state.searchQuery = '';
      state.priceFilter = {};
      state.filteredItems = state.items;
    },
    
    clearError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchProductsAsync.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchProductsAsync.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload;
        state.filteredItems = action.payload;
      })
      .addCase(fetchProductsAsync.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      });
  },
});

export const { setSearchQuery, setPriceFilter, clearFilters, clearError } = productsSlice.actions;
export default productsSlice.reducer;
