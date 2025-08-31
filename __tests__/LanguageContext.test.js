import { SUPPORTED_LANGUAGES } from '../src/contexts/LanguageContext';

// Mock AsyncStorage
jest.mock('@react-native-async-storage/async-storage', () => ({
  getItem: jest.fn(() => Promise.resolve(null)),
  setItem: jest.fn(() => Promise.resolve()),
}));

describe('LanguageContext', () => {
  test('should have supported languages defined', () => {
    expect(SUPPORTED_LANGUAGES).toBeDefined();
    expect(SUPPORTED_LANGUAGES.length).toBe(7);
    
    const languageCodes = SUPPORTED_LANGUAGES.map(lang => lang.code);
    expect(languageCodes).toContain('en');
    expect(languageCodes).toContain('ar');
    expect(languageCodes).toContain('es');
    expect(languageCodes).toContain('fr');
  });

  test('should have proper language structure', () => {
    const englishLang = SUPPORTED_LANGUAGES.find(lang => lang.code === 'en');
    expect(englishLang).toBeDefined();
    expect(englishLang.name).toBe('English');
    expect(englishLang.nativeName).toBe('English');
    expect(englishLang.flag).toBe('🇺🇸');
  });

  test('should have Spanish language info', () => {
    const spanishLang = SUPPORTED_LANGUAGES.find(lang => lang.code === 'es');
    expect(spanishLang).toBeDefined();
    expect(spanishLang.name).toBe('Spanish');
    expect(spanishLang.nativeName).toBe('Español');
    expect(spanishLang.flag).toBe('🇪🇸');
  });
});
