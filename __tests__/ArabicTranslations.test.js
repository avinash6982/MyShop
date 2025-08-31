// Mock AsyncStorage
jest.mock('@react-native-async-storage/async-storage', () => ({
  getItem: jest.fn(() => Promise.resolve(null)),
  setItem: jest.fn(() => Promise.resolve()),
}));

describe('Arabic Translations', () => {
  test('should have Arabic translation file with proper structure', () => {
    const ar = require('../src/i18n/locales/ar.json');
    
    // Test main app translations
    expect(ar.app.title).toBe('ماي شوب');
    expect(ar.app.subtitle).toBe('وجهتك للتسوق');
    expect(ar.app.welcome).toBe('مرحباً بك في ماي شوب');
  });

  test('should have Arabic theme translations', () => {
    const ar = require('../src/i18n/locales/ar.json');
    
    expect(ar.theme.lightMode).toBe('☀️ الوضع الفاتح');
    expect(ar.theme.darkMode).toBe('🌙 الوضع الداكن');
  });

  test('should have Arabic language selection translations', () => {
    const ar = require('../src/i18n/locales/ar.json');
    
    expect(ar.language.current).toBe('اللغة');
    expect(ar.language.select).toBe('اختر اللغة');
    expect(ar.language.arabic).toBe('العربية');
    expect(ar.language.english).toBe('English');
  });

  test('should have Arabic navigation translations', () => {
    const ar = require('../src/i18n/locales/ar.json');
    
    expect(ar.navigation.products).toBe('المنتجات');
    expect(ar.navigation.favorites).toBe('المفضلة');
    expect(ar.navigation.details).toBe('التفاصيل');
    expect(ar.navigation.back).toBe('رجوع');
    expect(ar.navigation.home).toBe('الرئيسية');
  });

  test('should have Arabic product-related translations', () => {
    const ar = require('../src/i18n/locales/ar.json');
    
    expect(ar.products.title).toBe('المنتجات');
    expect(ar.products.loading).toBe('جاري تحميل المنتجات...');
    expect(ar.products.addToFavorites).toBe('إضافة إلى المفضلة');
    expect(ar.products.removeFromFavorites).toBe('إزالة من المفضلة');
    expect(ar.products.price).toBe('السعر');
    expect(ar.products.description).toBe('الوصف');
  });

  test('should have Arabic favorites translations', () => {
    const ar = require('../src/i18n/locales/ar.json');
    
    expect(ar.favorites.title).toBe('المفضلة');
    expect(ar.favorites.empty).toBe('لا توجد منتجات مفضلة بعد');
    expect(ar.favorites.added).toBe('تمت الإضافة إلى المفضلة');
    expect(ar.favorites.removed).toBe('تمت الإزالة من المفضلة');
  });

  test('should have Arabic accessibility translations', () => {
    const ar = require('../src/i18n/locales/ar.json');
    
    expect(ar.accessibility.themeToggle).toBe('تبديل وضع المظهر');
    expect(ar.accessibility.languageToggle).toBe('تغيير اللغة');
    expect(ar.accessibility.productCard).toBe('بطاقة المنتج');
    expect(ar.accessibility.favoriteButton).toBe('تبديل المفضلة');
  });

  test('should have Arabic error translations', () => {
    const ar = require('../src/i18n/locales/ar.json');
    
    expect(ar.errors.general).toBe('حدث خطأ ما');
    expect(ar.errors.network).toBe('خطأ في الشبكة');
    expect(ar.errors.loading).toBe('فشل في التحميل');
    expect(ar.errors.retry).toBe('إعادة المحاولة');
  });

  test('should maintain consistent structure across all translation sections', () => {
    const ar = require('../src/i18n/locales/ar.json');
    const en = require('../src/i18n/locales/en.json');
    
    // Compare structure - both should have same keys
    const arKeys = Object.keys(ar);
    const enKeys = Object.keys(en);
    
    expect(arKeys.sort()).toEqual(enKeys.sort());
    
    // Check nested structures
    expect(Object.keys(ar.app).sort()).toEqual(Object.keys(en.app).sort());
    expect(Object.keys(ar.theme).sort()).toEqual(Object.keys(en.theme).sort());
    expect(Object.keys(ar.language).sort()).toEqual(Object.keys(en.language).sort());
    expect(Object.keys(ar.navigation).sort()).toEqual(Object.keys(en.navigation).sort());
  });
});
