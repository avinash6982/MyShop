// Mock AsyncStorage
jest.mock('@react-native-async-storage/async-storage', () => ({
  getItem: jest.fn(() => Promise.resolve(null)),
  setItem: jest.fn(() => Promise.resolve()),
}));

describe('i18n Configuration', () => {
  test('should have basic translation structure', () => {
    const en = require('../src/i18n/locales/en.json');
    const es = require('../src/i18n/locales/es.json');
    const fr = require('../src/i18n/locales/fr.json');
    
    expect(en.app.title).toBe('MyShop');
    expect(es.app.title).toBe('MyShop');
    expect(fr.app.title).toBe('MyShop');
    
    expect(en.app.subtitle).toBe('Your Shopping Destination');
    expect(es.app.subtitle).toBe('Tu Destino de Compras');
    expect(fr.app.subtitle).toBe('Votre Destination Shopping');
  });

  test('should have theme translations', () => {
    const en = require('../src/i18n/locales/en.json');
    const es = require('../src/i18n/locales/es.json');
    
    expect(en.theme.lightMode).toBe('☀️ Light Mode');
    expect(es.theme.lightMode).toBe('☀️ Modo Claro');
  });

  test('should have language options', () => {
    const en = require('../src/i18n/locales/en.json');
    
    expect(en.language.english).toBe('English');
    expect(en.language.spanish).toBe('Español');
    expect(en.language.french).toBe('Français');
  });
});
