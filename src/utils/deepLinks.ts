import { Platform } from 'react-native';

// Deep link utility functions
export const DeepLinkUtils = {
  // Check if the current platform supports deep links
  isSupported: () => {
    return Platform.OS !== 'web' || typeof window !== 'undefined';
  },

  // Get the current URL (web) or return null (native)
  getCurrentURL: (): string | null => {
    if (Platform.OS === 'web' && typeof window !== 'undefined') {
      return window.location.href;
    }
    return null;
  },

  // Navigate to a deep link URL
  navigateTo: (url: string) => {
    if (Platform.OS === 'web' && typeof window !== 'undefined') {
      window.location.href = url;
    }
  },

  // Parse deep link parameters
  parseDeepLink: (url: string) => {
    try {
      const urlObj = new URL(url);
      const pathSegments = urlObj.pathname.split('/').filter(Boolean);
      
      // Handle product details: /product/:id
      if (pathSegments[0] === 'product' && pathSegments[1]) {
        return {
          screen: 'ProductDetails',
          params: { productId: pathSegments[1] }
        };
      }
      
      // Handle tab navigation
      if (pathSegments[0] === 'favorites') {
        return {
          screen: 'MainTabs',
          params: { screen: 'Favorites' }
        };
      }
      
      if (pathSegments[0] === 'settings') {
        return {
          screen: 'MainTabs',
          params: { screen: 'Settings' }
        };
      }
      
      // Default to products list
      return {
        screen: 'MainTabs',
        params: { screen: 'List' }
      };
    } catch (error) {
      console.error('Error parsing deep link:', error);
      return null;
    }
  },

  // Create deep link URL for a product
  createProductLink: (productId: string): string => {
    if (Platform.OS === 'web') {
      return `${window.location.origin}/product/${productId}`;
    }
    return `myshoplite://product/${productId}`;
  },

  // Create deep link URL for favorites
  createFavoritesLink: (): string => {
    if (Platform.OS === 'web') {
      return `${window.location.origin}/favorites`;
    }
    return 'myshoplite://favorites';
  },

  // Create deep link URL for settings
  createSettingsLink: (): string => {
    if (Platform.OS === 'web') {
      return `${window.location.origin}/settings`;
    }
    return 'myshoplite://settings';
  }
};
