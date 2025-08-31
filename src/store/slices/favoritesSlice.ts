import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import { Product } from '../../types';
import { favoritesStorage } from '../../utils/storage';

interface FavoritesState {
  items: Product[];
  loading: boolean;
  error: string | null;
}

const initialState: FavoritesState = {
  items: [],
  loading: false,
  error: null,
};

// Async thunk for loading favorites from storage
export const loadFavoritesAsync = createAsyncThunk(
  'favorites/loadFavorites',
  async (_, { rejectWithValue }) => {
    try {
      const favorites = await favoritesStorage.loadFavorites();
      return favorites;
    } catch (error) {
      return rejectWithValue(error instanceof Error ? error.message : 'Failed to load favorites');
    }
  }
);

// Async thunk for adding to favorites
export const addToFavoritesAsync = createAsyncThunk(
  'favorites/addToFavorites',
  async (product: Product, { rejectWithValue }) => {
    try {
      await favoritesStorage.addToFavorites(product);
      return product;
    } catch (error) {
      return rejectWithValue(error instanceof Error ? error.message : 'Failed to add to favorites');
    }
  }
);

// Async thunk for removing from favorites
export const removeFromFavoritesAsync = createAsyncThunk(
  'favorites/removeFromFavorites',
  async (productId: string, { rejectWithValue }) => {
    try {
      await favoritesStorage.removeFromFavorites(productId);
      return productId;
    } catch (error) {
      return rejectWithValue(error instanceof Error ? error.message : 'Failed to remove from favorites');
    }
  }
);

// Async thunk for clearing all favorites
export const clearFavoritesAsync = createAsyncThunk(
  'favorites/clearFavorites',
  async (_, { rejectWithValue }) => {
    try {
      await favoritesStorage.clearFavorites();
      return true;
    } catch (error) {
      return rejectWithValue(error instanceof Error ? error.message : 'Failed to clear favorites');
    }
  }
);

const favoritesSlice = createSlice({
  name: 'favorites',
  initialState,
  reducers: {
    clearError: (state) => {
      state.error = null;
    },
    
    // Synchronous actions for immediate UI updates
    addToFavoritesSync: (state, action: PayloadAction<Product>) => {
      const exists = state.items.some(item => item.id === action.payload.id);
      if (!exists) {
        state.items.push(action.payload);
      }
    },
    
    removeFromFavoritesSync: (state, action: PayloadAction<string>) => {
      state.items = state.items.filter(item => item.id !== action.payload);
    },
    
    clearFavoritesSync: (state) => {
      state.items = [];
    },
  },
  extraReducers: (builder) => {
    builder
      // Load favorites
      .addCase(loadFavoritesAsync.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(loadFavoritesAsync.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload;
      })
      .addCase(loadFavoritesAsync.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      
      // Add to favorites
      .addCase(addToFavoritesAsync.pending, (state) => {
        state.error = null;
      })
      .addCase(addToFavoritesAsync.fulfilled, (state, action) => {
        // Product already added via sync action
        state.error = null;
      })
      .addCase(addToFavoritesAsync.rejected, (state, action) => {
        state.error = action.payload as string;
      })
      
      // Remove from favorites
      .addCase(removeFromFavoritesAsync.pending, (state) => {
        state.error = null;
      })
      .addCase(removeFromFavoritesAsync.fulfilled, (state, action) => {
        // Product already removed via sync action
        state.error = null;
      })
      .addCase(removeFromFavoritesAsync.rejected, (state, action) => {
        state.error = action.payload as string;
      })
      
      // Clear favorites
      .addCase(clearFavoritesAsync.pending, (state) => {
        state.error = null;
      })
      .addCase(clearFavoritesAsync.fulfilled, (state) => {
        // Favorites already cleared via sync action
        state.error = null;
      })
      .addCase(clearFavoritesAsync.rejected, (state, action) => {
        state.error = action.payload as string;
      });
  },
});

export const {
  clearError,
  addToFavoritesSync,
  removeFromFavoritesSync,
  clearFavoritesSync,
} = favoritesSlice.actions;

export default favoritesSlice.reducer;
