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

describe('CustomAppBar', () => {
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

  it('should render without crashing', () => {
    const { root } = renderWithProvider(
      <CustomAppBar
        screenName="Products"
        onFavoritesPress={() => {}}
        onNotificationPress={() => {}}
      />
    );
    expect(root).toBeTruthy();
  });

  it('should integrate with Redux store for favorites count', () => {
    // Initially no favorites
    expect(store.getState().favorites.items).toHaveLength(0);

    // Add some favorites to the store
    store.dispatch({
      type: 'favorites/addToFavoritesSync',
      payload: { id: '1', name: 'Product 1' },
    });
    store.dispatch({
      type: 'favorites/addToFavoritesSync',
      payload: { id: '2', name: 'Product 2' },
    });

    // Verify store has favorites
    expect(store.getState().favorites.items).toHaveLength(2);

    // Render component
    const { root } = renderWithProvider(
      <CustomAppBar
        screenName="Products"
        onFavoritesPress={() => {}}
        onNotificationPress={() => {}}
      />
    );
    expect(root).toBeTruthy();
  });

  it('should handle provided favoritesCount prop', () => {
    const { root } = renderWithProvider(
      <CustomAppBar
        screenName="Products"
        favoritesCount={5}
        onFavoritesPress={() => {}}
        onNotificationPress={() => {}}
      />
    );
    expect(root).toBeTruthy();
    
    // Store should still have 0 favorites, but prop overrides it
    expect(store.getState().favorites.items).toHaveLength(0);
  });

  it('should render different screen names correctly', () => {
    const { root: productsRoot } = renderWithProvider(
      <CustomAppBar
        screenName="Products"
        onFavoritesPress={() => {}}
        onNotificationPress={() => {}}
      />
    );
    expect(productsRoot).toBeTruthy();

    const { root: settingsRoot } = renderWithProvider(
      <CustomAppBar
        screenName="Settings"
        onFavoritesPress={() => {}}
        onNotificationPress={() => {}}
      />
    );
    expect(settingsRoot).toBeTruthy();
  });

  it('should render ProductDetails screen with back button', () => {
    const { root } = renderWithProvider(
      <CustomAppBar
        screenName="ProductDetails"
        showBackButton={true}
        onBackPress={() => {}}
        customTitle="Test Product"
        onFavoritesPress={() => {}}
        onNotificationPress={() => {}}
      />
    );
    expect(root).toBeTruthy();
  });
});
