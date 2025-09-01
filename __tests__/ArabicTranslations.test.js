import React from 'react';

// Mock AsyncStorage
jest.mock('@react-native-async-storage/async-storage', () => ({
  getItem: jest.fn(() => Promise.resolve(null)),
  setItem: jest.fn(() => Promise.resolve()),
}));

describe('Arabic Translations', () => {
  test('should have Arabic translation file with proper structure', () => {
    const ar = require('../src/i18n/locales/ar.json');
    
    // Test main app translations
    expect(ar.app.title).toBe('متجري');
    expect(ar.app.subtitle).toBe('وجهتك للتسوق');
    expect(ar.app.welcome).toBe('مرحباً بك في متجري');
  });

  test('should have Arabic theme translations', () => {
    const ar = require('../src/i18n/locales/ar.json');
    
    expect(ar.theme.lightMode).toBe('☀️ الوضع النهاري');
    expect(ar.theme.darkMode).toBe('🌙 الوضع الليلي');
  });

  test('should have Arabic navigation translations', () => {
    const ar = require('../src/i18n/locales/ar.json');
    
    expect(ar.navigation.products).toBe('المنتجات');
    expect(ar.navigation.favorites).toBe('المفضلة');
    expect(ar.navigation.details).toBe('التفاصيل');
    expect(ar.navigation.back).toBe('رجوع');
    expect(ar.navigation.home).toBe('الرئيسية');
    expect(ar.navigation.settings).toBe('الإعدادات');
  });

  test('should have Arabic product-related translations', () => {
    const ar = require('../src/i18n/locales/ar.json');
    
    expect(ar.products.title).toBe('المنتجات');
    expect(ar.products.loading).toBe('جاري تحميل المنتجات...');
    expect(ar.products.addToFavorites).toBe('أضف إلى المفضلة');
    expect(ar.products.removeFromFavorites).toBe('إزالة من المفضلة');
    expect(ar.products.price).toBe('السعر');
    expect(ar.products.description).toBe('الوصف');
    expect(ar.products.features).toBe('المميزات');
    expect(ar.products.addToCart).toBe('أضف إلى السلة');
  });

  test('should have Arabic favorites translations', () => {
    const ar = require('../src/i18n/locales/ar.json');
    
    expect(ar.favorites.title).toBe('المفضلة');
    expect(ar.favorites.empty).toBe('لا توجد منتجات مفضلة بعد');
    expect(ar.favorites.added).toBe('تمت الإضافة إلى المفضلة');
    expect(ar.favorites.removed).toBe('تمت الإزالة من المفضلة');
    expect(ar.favorites.clearAll).toBe('مسح الكل');
  });

  test('should have Arabic accessibility translations', () => {
    const ar = require('../src/i18n/locales/ar.json');
    
    expect(ar.accessibility.themeToggle).toBe('تبديل وضع المظهر');
    expect(ar.accessibility.languageToggle).toBe('تغيير اللغة');
    expect(ar.accessibility.productCard).toBe('المنتج: {{name}}، السعر: {{price}}');
    expect(ar.accessibility.favoriteButton).toBe('تبديل المفضلة');
  });

  test('should have Arabic error translations', () => {
    const ar = require('../src/i18n/locales/ar.json');
    
    expect(ar.errors.general).toBe('حدث خطأ ما');
    expect(ar.errors.network).toBe('خطأ في الشبكة');
    expect(ar.errors.loading).toBe('فشل في التحميل');
    expect(ar.errors.retry).toBe('حاول مرة أخرى');
  });

  test('should maintain consistent structure across all translation sections', () => {
    const ar = require('../src/i18n/locales/ar.json');
    
    // Check that all major sections exist
    expect(ar).toHaveProperty('app');
    expect(ar).toHaveProperty('theme');
    expect(ar).toHaveProperty('language');
    expect(ar).toHaveProperty('navigation');
    expect(ar).toHaveProperty('products');
    expect(ar).toHaveProperty('favorites');
    expect(ar).toHaveProperty('search');
    expect(ar).toHaveProperty('categories');
    expect(ar).toHaveProperty('loading');
    expect(ar).toHaveProperty('errors');
    expect(ar).toHaveProperty('accessibility');
    expect(ar).toHaveProperty('settings');
    expect(ar).toHaveProperty('product');
    expect(ar).toHaveProperty('common');
  });
});
