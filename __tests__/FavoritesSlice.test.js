import favoritesReducer, {
  addToFavoritesSync,
  removeFromFavoritesSync,
  clearFavoritesSync,
  clearError,
  loadFavoritesAsync,
  addToFavoritesAsync,
  removeFromFavoritesAsync,
  clearFavoritesAsync,
} from '../src/store/slices/favoritesSlice';

// Mock the storage utility
jest.mock('../src/utils/storage', () => ({
  favoritesStorage: {
    loadFavorites: jest.fn(),
    addToFavorites: jest.fn(),
    removeFromFavorites: jest.fn(),
    clearFavorites: jest.fn(),
  },
}));

const mockProduct = {
  id: '1',
  name: 'Test Product',
  price: 99.99,
  image: 'https://example.com/image.jpg',
  description: 'Test product description',
};

const mockProduct2 = {
  id: '2',
  name: 'Test Product 2',
  price: 149.99,
  image: 'https://example.com/image2.jpg',
  description: 'Test product 2 description',
};

describe('FavoritesSlice', () => {
  const initialState = {
    items: [],
    loading: false,
    error: null,
  };

  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe('reducers', () => {
    it('should return initial state', () => {
      expect(favoritesReducer(undefined, { type: undefined })).toEqual(initialState);
    });

    it('should add product to favorites', () => {
      const newState = favoritesReducer(
        initialState,
        addToFavoritesSync(mockProduct)
      );

      expect(newState.items).toHaveLength(1);
      expect(newState.items[0]).toEqual(mockProduct);
    });

    it('should not add duplicate product to favorites', () => {
      const stateWithProduct = {
        ...initialState,
        items: [mockProduct],
      };

      const newState = favoritesReducer(
        stateWithProduct,
        addToFavoritesSync(mockProduct)
      );

      expect(newState.items).toHaveLength(1);
      expect(newState.items[0]).toEqual(mockProduct);
    });

    it('should remove product from favorites', () => {
      const stateWithProducts = {
        ...initialState,
        items: [mockProduct, mockProduct2],
      };

      const newState = favoritesReducer(
        stateWithProducts,
        removeFromFavoritesSync('1')
      );

      expect(newState.items).toHaveLength(1);
      expect(newState.items[0]).toEqual(mockProduct2);
    });

    it('should clear all favorites', () => {
      const stateWithProducts = {
        ...initialState,
        items: [mockProduct, mockProduct2],
      };

      const newState = favoritesReducer(
        stateWithProducts,
        clearFavoritesSync()
      );

      expect(newState.items).toHaveLength(0);
    });

    it('should clear error', () => {
      const stateWithError = {
        ...initialState,
        error: 'Some error occurred',
      };

      const newState = favoritesReducer(
        stateWithError,
        clearError()
      );

      expect(newState.error).toBeNull();
    });
  });

  describe('async thunks', () => {
    it('should handle loadFavoritesAsync.pending', () => {
      const newState = favoritesReducer(
        initialState,
        { type: loadFavoritesAsync.pending.type }
      );

      expect(newState.loading).toBe(true);
      expect(newState.error).toBeNull();
    });

    it('should handle loadFavoritesAsync.fulfilled', () => {
      const newState = favoritesReducer(
        { ...initialState, loading: true },
        {
          type: loadFavoritesAsync.fulfilled.type,
          payload: [mockProduct, mockProduct2],
        }
      );

      expect(newState.loading).toBe(false);
      expect(newState.items).toEqual([mockProduct, mockProduct2]);
      expect(newState.error).toBeNull();
    });

    it('should handle loadFavoritesAsync.rejected', () => {
      const newState = favoritesReducer(
        { ...initialState, loading: true },
        {
          type: loadFavoritesAsync.rejected.type,
          payload: 'Failed to load favorites',
        }
      );

      expect(newState.loading).toBe(false);
      expect(newState.error).toBe('Failed to load favorites');
    });

    it('should handle addToFavoritesAsync.fulfilled', () => {
      const newState = favoritesReducer(
        initialState,
        {
          type: addToFavoritesAsync.fulfilled.type,
          payload: mockProduct,
        }
      );

      // The async thunk doesn't modify items directly, it just clears errors
      expect(newState.items).toHaveLength(0);
      expect(newState.error).toBeNull();
    });

    it('should handle removeFromFavoritesAsync.fulfilled', () => {
      const stateWithProduct = {
        ...initialState,
        items: [mockProduct],
      };

      const newState = favoritesReducer(
        stateWithProduct,
        {
          type: removeFromFavoritesAsync.fulfilled.type,
          payload: '1',
        }
      );

      // The async thunk doesn't modify items directly, it just clears errors
      expect(newState.items).toHaveLength(1);
      expect(newState.error).toBeNull();
    });

    it('should handle clearFavoritesAsync.fulfilled', () => {
      const stateWithProducts = {
        ...initialState,
        items: [mockProduct, mockProduct2],
      };

      const newState = favoritesReducer(
        stateWithProducts,
        {
          type: clearFavoritesAsync.fulfilled.type,
          payload: true,
        }
      );

      // The async thunk doesn't modify items directly, it just clears errors
      expect(newState.items).toHaveLength(2);
      expect(newState.error).toBeNull();
    });
  });
});
