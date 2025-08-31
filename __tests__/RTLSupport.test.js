import { isRTLLanguage, rtlStyle } from '../src/utils/rtl';
import { SUPPORTED_LANGUAGES } from '../src/contexts/LanguageContext';

// Mock I18nManager
jest.mock('react-native', () => ({
  I18nManager: {
    isRTL: false,
    forceRTL: jest.fn(),
  },
}));

// Mock AsyncStorage
jest.mock('@react-native-async-storage/async-storage', () => ({
  getItem: jest.fn(() => Promise.resolve(null)),
  setItem: jest.fn(() => Promise.resolve()),
}));

describe('RTL Support', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  test('should detect RTL languages correctly', () => {
    expect(isRTLLanguage('ar')).toBe(true);
    expect(isRTLLanguage('he')).toBe(true);
    expect(isRTLLanguage('fa')).toBe(true);
    expect(isRTLLanguage('ur')).toBe(true);
    
    expect(isRTLLanguage('en')).toBe(false);
    expect(isRTLLanguage('es')).toBe(false);
    expect(isRTLLanguage('fr')).toBe(false);
  });

  test('should have Arabic language configured as RTL', () => {
    const arabicLang = SUPPORTED_LANGUAGES.find(lang => lang.code === 'ar');
    expect(arabicLang).toBeDefined();
    expect(arabicLang.isRTL).toBe(true);
    expect(arabicLang.nativeName).toBe('العربية');
    expect(arabicLang.flag).toBe('🇸🇦');
  });

  test('should have other languages configured as LTR', () => {
    const englishLang = SUPPORTED_LANGUAGES.find(lang => lang.code === 'en');
    const spanishLang = SUPPORTED_LANGUAGES.find(lang => lang.code === 'es');
    const frenchLang = SUPPORTED_LANGUAGES.find(lang => lang.code === 'fr');
    
    expect(englishLang.isRTL).toBe(false);
    expect(spanishLang.isRTL).toBe(false);
    expect(frenchLang.isRTL).toBe(false);
  });

  test('should handle text alignment for RTL', () => {
    // Mock RTL state
    require('react-native').I18nManager.isRTL = true;
    
    expect(rtlStyle.textAlign('left')).toBe('right');
    expect(rtlStyle.textAlign('right')).toBe('left');
    expect(rtlStyle.textAlign('center')).toBe('center');
    
    // Reset to LTR
    require('react-native').I18nManager.isRTL = false;
    
    expect(rtlStyle.textAlign('left')).toBe('left');
    expect(rtlStyle.textAlign('right')).toBe('right');
    expect(rtlStyle.textAlign('center')).toBe('center');
  });

  test('should handle flex direction for RTL', () => {
    // Mock RTL state
    require('react-native').I18nManager.isRTL = true;
    
    expect(rtlStyle.flexDirection('row')).toBe('row-reverse');
    expect(rtlStyle.flexDirection('row-reverse')).toBe('row');
    expect(rtlStyle.flexDirection('column')).toBe('column');
    
    // Reset to LTR
    require('react-native').I18nManager.isRTL = false;
    
    expect(rtlStyle.flexDirection('row')).toBe('row');
    expect(rtlStyle.flexDirection('row-reverse')).toBe('row-reverse');
    expect(rtlStyle.flexDirection('column')).toBe('column');
  });

  test('should handle margin values for RTL', () => {
    // Mock RTL state
    require('react-native').I18nManager.isRTL = true;
    
    const margins = rtlStyle.marginHorizontal(10, 20);
    expect(margins.marginLeft).toBe(20);
    expect(margins.marginRight).toBe(10);
    
    // Reset to LTR
    require('react-native').I18nManager.isRTL = false;
    
    const marginsLTR = rtlStyle.marginHorizontal(10, 20);
    expect(marginsLTR.marginLeft).toBe(10);
    expect(marginsLTR.marginRight).toBe(20);
  });

  test('should handle padding values for RTL', () => {
    // Mock RTL state
    require('react-native').I18nManager.isRTL = true;
    
    const padding = rtlStyle.paddingHorizontal(15, 25);
    expect(padding.paddingLeft).toBe(25);
    expect(padding.paddingRight).toBe(15);
    
    // Reset to LTR
    require('react-native').I18nManager.isRTL = false;
    
    const paddingLTR = rtlStyle.paddingHorizontal(15, 25);
    expect(paddingLTR.paddingLeft).toBe(15);
    expect(paddingLTR.paddingRight).toBe(25);
  });

  test('should have all supported languages with proper structure', () => {
    expect(SUPPORTED_LANGUAGES.length).toBe(7);
    
    SUPPORTED_LANGUAGES.forEach(lang => {
      expect(lang).toHaveProperty('code');
      expect(lang).toHaveProperty('name');
      expect(lang).toHaveProperty('nativeName');
      expect(lang).toHaveProperty('flag');
      expect(lang).toHaveProperty('isRTL');
      expect(typeof lang.isRTL).toBe('boolean');
    });
  });
});
