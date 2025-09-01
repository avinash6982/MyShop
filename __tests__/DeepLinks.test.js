import { DeepLinkUtils } from '../src/utils/deepLinks';

// Mock Platform for testing
jest.mock('react-native', () => ({
  Platform: {
    OS: 'ios',
  },
}));

describe('Deep Link Utilities', () => {
  describe('parseDeepLink', () => {
    it('should parse product deep link correctly', () => {
      const url = 'https://myshop.com/product/123';
      const result = DeepLinkUtils.parseDeepLink(url);
      
      expect(result).toEqual({
        screen: 'ProductDetails',
        params: { productId: '123' }
      });
    });

    it('should parse favorites deep link correctly', () => {
      const url = 'https://myshop.com/favorites';
      const result = DeepLinkUtils.parseDeepLink(url);
      
      expect(result).toEqual({
        screen: 'MainTabs',
        params: { screen: 'Favorites' }
      });
    });

    it('should parse settings deep link correctly', () => {
      const url = 'https://myshop.com/settings';
      const result = DeepLinkUtils.parseDeepLink(url);
      
      expect(result).toEqual({
        screen: 'MainTabs',
        params: { screen: 'Settings' }
      });
    });

    it('should default to products list for unknown paths', () => {
      const url = 'https://myshop.com/unknown';
      const result = DeepLinkUtils.parseDeepLink(url);
      
      expect(result).toEqual({
        screen: 'MainTabs',
        params: { screen: 'List' }
      });
    });

    it('should handle invalid URLs gracefully', () => {
      const url = 'invalid-url';
      const result = DeepLinkUtils.parseDeepLink(url);
      
      expect(result).toBeNull();
    });
  });

  describe('createProductLink', () => {
    it('should create correct product link for native platform', () => {
      const productId = '123';
      const result = DeepLinkUtils.createProductLink(productId);
      
      expect(result).toBe('myshoplite://product/123');
    });
  });

  describe('createFavoritesLink', () => {
    it('should create correct favorites link for native platform', () => {
      const result = DeepLinkUtils.createFavoritesLink();
      
      expect(result).toBe('myshoplite://favorites');
    });
  });

  describe('createSettingsLink', () => {
    it('should create correct settings link for native platform', () => {
      const result = DeepLinkUtils.createSettingsLink();
      
      expect(result).toBe('myshoplite://settings');
    });
  });

  describe('isSupported', () => {
    it('should return true for native platforms', () => {
      const result = DeepLinkUtils.isSupported();
      expect(result).toBe(true);
    });
  });
});

// Test the web navigation hook
describe('Web Navigation Hook', () => {
  it('should handle navigation correctly', async () => {
    // This test would require more complex setup with actual navigation
    // For now, we'll just verify the utility functions work
    expect(DeepLinkUtils.isSupported()).toBe(true);
  });
});
