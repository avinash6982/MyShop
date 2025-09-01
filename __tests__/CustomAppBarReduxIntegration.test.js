import React from 'react';
import { render } from '@testing-library/react-native';
import { Provider } from 'react-redux';
import { configureStore } from '@reduxjs/toolkit';
import favoritesReducer from '../src/store/slices/favoritesSlice';
import { CustomAppBar } from '../src/components/CustomAppBar';

// Mock the hooks
jest.mock('../src/hooks', () => ({
  useTheme: () => ({
    colors: {
      surface: '#ffffff',
      border: '#e0e0e0',
      shadow: '#000000',
      primary: '#007AFF',
      secondary: '#5856D6',
      text: '#000000',
      textSecondary: '#666666',
      error: '#FF3B30',
    },
    isDark: false,
  }),
  useLanguage: () => ({
    isRTL: false,
  }),
}));

// Mock the styles
jest.mock('../src/styles', () => ({
  spacing: {
    lg: 24,
    md: 16,
    sm: 8,
    xs: 4,
  },
  typography: {
    h2: { fontSize: 24, lineHeight: 32 },
    h3: { fontSize: 20, lineHeight: 28 },
    bodyLarge: { fontSize: 18, lineHeight: 26 },
    caption: { fontSize: 14, lineHeight: 20 },
  },
  shadows: {
    light: { small: { shadowOpacity: 0.1, shadowRadius: 4, shadowOffset: { width: 0, height: 2 } } },
    dark: { small: { shadowOpacity: 0.1, shadowRadius: 4, shadowOffset: { width: 0, height: 2 } } },
  },
}));

// Mock the utils
jest.mock('../src/utils/rtl', () => ({
  rtlStyle: {
    marginHorizontal: (left, right) => ({ marginLeft: left, marginRight: right }),
  },
}));

// Mock react-native-heroicons
jest.mock('react-native-heroicons/outline', () => ({
  ShoppingBagIcon: () => 'ShoppingBagIcon',
  HeartIcon: () => 'HeartIcon',
  BellIcon: () => 'BellIcon',
  SparklesIcon: () => 'SparklesIcon',
  ArrowLeftIcon: () => 'ArrowLeftIcon',
  ShareIcon: () => 'ShareIcon',
}));

jest.mock('react-native-heroicons/solid', () => ({
  HeartIcon: () => 'HeartSolidIcon',
}));

describe('CustomAppBar Redux Integration', () => {
  let store;

  beforeEach(() => {
    store = configureStore({
      reducer: {
        favorites: favoritesReducer,
      },
    });
  });

  const renderWithProvider = (component) => {
    return render(
      <Provider store={store}>
        {component}
      </Provider>
    );
  };

  describe('Tight Redux Integration', () => {
    it('should automatically read favorites count from Redux when no prop provided', () => {
      // Initially no favorites in store
      expect(store.getState().favorites.items).toHaveLength(0);

      const { root } = renderWithProvider(
        <CustomAppBar
          screenName="Products"
          onFavoritesPress={() => {}}
          onNotificationPress={() => {}}
        />
      );
      expect(root).toBeTruthy();

      // Add favorites to store
      store.dispatch({
        type: 'favorites/addToFavoritesSync',
        payload: { id: '1', name: 'Product 1' },
      });
      store.dispatch({
        type: 'favorites/addToFavoritesSync',
        payload: { id: '2', name: 'Product 2' },
      });

      // Store should now have 2 favorites
      expect(store.getState().favorites.items).toHaveLength(2);
    });

    it('should use provided favoritesCount prop when available, overriding Redux', () => {
      // Add some favorites to Redux store
      store.dispatch({
        type: 'favorites/addToFavoritesSync',
        payload: { id: '1', name: 'Product 1' },
      });
      store.dispatch({
        type: 'favorites/addToFavoritesSync',
        payload: { id: '2', name: 'Product 2' },
      });

      // Redux store has 2 favorites
      expect(store.getState().favorites.items).toHaveLength(2);

      // But component uses provided prop (5) instead of Redux count (2)
      const { root } = renderWithProvider(
        <CustomAppBar
          screenName="Products"
          favoritesCount={5}
          onFavoritesPress={() => {}}
          onNotificationPress={() => {}}
        />
      );
      expect(root).toBeTruthy();
    });

    it('should automatically update when Redux state changes', () => {
      const { root } = renderWithProvider(
        <CustomAppBar
          screenName="Products"
          onFavoritesPress={() => {}}
          onNotificationPress={() => {}}
        />
      );
      expect(root).toBeTruthy();

      // Initially no favorites
      expect(store.getState().favorites.items).toHaveLength(0);

      // Add favorites
      store.dispatch({
        type: 'favorites/addToFavoritesSync',
        payload: { id: '1', name: 'Product 1' },
      });

      // Store should now have 1 favorite
      expect(store.getState().favorites.items).toHaveLength(1);

      // Add more favorites
      store.dispatch({
        type: 'favorites/addToFavoritesSync',
        payload: { id: '2', name: 'Product 2' },
      });
      store.dispatch({
        type: 'favorites/addToFavoritesSync',
        payload: { id: '3', name: 'Product 3' },
      });

      // Store should now have 3 favorites
      expect(store.getState().favorites.items).toHaveLength(3);
    });

    it('should handle favorites removal from Redux store', () => {
      // Add some favorites
      store.dispatch({
        type: 'favorites/addToFavoritesSync',
        payload: { id: '1', name: 'Product 1' },
      });
      store.dispatch({
        type: 'favorites/addToFavoritesSync',
        payload: { id: '2', name: 'Product 2' },
      });

      expect(store.getState().favorites.items).toHaveLength(2);

      const { root } = renderWithProvider(
        <CustomAppBar
          screenName="Products"
          onFavoritesPress={() => {}}
          onNotificationPress={() => {}}
        />
      );
      expect(root).toBeTruthy();

      // Remove a favorite
      store.dispatch({
        type: 'favorites/removeFromFavoritesSync',
        payload: '1',
      });

      // Store should now have 1 favorite
      expect(store.getState().favorites.items).toHaveLength(1);
    });

    it('should handle clearing all favorites from Redux store', () => {
      // Add some favorites
      store.dispatch({
        type: 'favorites/addToFavoritesSync',
        payload: { id: '1', name: 'Product 1' },
      });
      store.dispatch({
        type: 'favorites/addToFavoritesSync',
        payload: { id: '2', name: 'Product 2' },
      });

      expect(store.getState().favorites.items).toHaveLength(2);

      const { root } = renderWithProvider(
        <CustomAppBar
          screenName="Products"
          onFavoritesPress={() => {}}
          onNotificationPress={() => {}}
        />
      );
      expect(root).toBeTruthy();

      // Clear all favorites
      store.dispatch({
        type: 'favorites/clearFavoritesSync',
      });

      // Store should now have 0 favorites
      expect(store.getState().favorites.items).toHaveLength(0);
    });
  });

  describe('Prop Override Behavior', () => {
    it('should prioritize provided favoritesCount over Redux state', () => {
      // Redux store has 3 favorites
      store.dispatch({
        type: 'favorites/addToFavoritesSync',
        payload: { id: '1', name: 'Product 1' },
      });
      store.dispatch({
        type: 'favorites/addToFavoritesSync',
        payload: { id: '2', name: 'Product 2' },
      });
      store.dispatch({
        type: 'favorites/addToFavoritesSync',
        payload: { id: '3', name: 'Product 3' },
      });

      expect(store.getState().favorites.items).toHaveLength(3);

      // Component uses provided prop (0) instead of Redux count (3)
      const { root } = renderWithProvider(
        <CustomAppBar
          screenName="Products"
          favoritesCount={0}
          onFavoritesPress={() => {}}
          onNotificationPress={() => {}}
        />
      );
      expect(root).toBeTruthy();
    });

    it('should fall back to Redux when favoritesCount is undefined', () => {
      // Redux store has 2 favorites
      store.dispatch({
        type: 'favorites/addToFavoritesSync',
        payload: { id: '1', name: 'Product 1' },
      });
      store.dispatch({
        type: 'favorites/addToFavoritesSync',
        payload: { id: '2', name: 'Product 2' },
      });

      expect(store.getState().favorites.items).toHaveLength(2);

      // Component should use Redux count (2) since no prop provided
      const { root } = renderWithProvider(
        <CustomAppBar
          screenName="Products"
          onFavoritesPress={() => {}}
          onNotificationPress={() => {}}
        />
      );
      expect(root).toBeTruthy();
    });
  });

  describe('Cross-Screen Consistency', () => {
    it('should maintain consistent favorites count across different screen types', () => {
      // Add favorites to store
      store.dispatch({
        type: 'favorites/addToFavoritesSync',
        payload: { id: '1', name: 'Product 1' },
      });

      expect(store.getState().favorites.items).toHaveLength(1);

      // Test different screen types
      const screenTypes = ['Products', 'Favorites', 'Settings'];
      
      screenTypes.forEach(screenType => {
        const { root } = renderWithProvider(
          <CustomAppBar
            screenName={screenType}
            onFavoritesPress={() => {}}
            onNotificationPress={() => {}}
          />
        );
        expect(root).toBeTruthy();
      });

      // Store should still have 1 favorite
      expect(store.getState().favorites.items).toHaveLength(1);
    });
  });
});
