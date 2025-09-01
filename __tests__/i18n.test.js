import React from 'react';

// Mock AsyncStorage
jest.mock('@react-native-async-storage/async-storage', () => ({
  getItem: jest.fn(() => Promise.resolve(null)),
  setItem: jest.fn(() => Promise.resolve()),
}));

describe('i18n Configuration', () => {
  test('should have basic translation structure', () => {
    const en = require('../src/i18n/locales/en.json');
    const ar = require('../src/i18n/locales/ar.json');
    const es = require('../src/i18n/locales/es.json');
    const fr = require('../src/i18n/locales/fr.json');
    
    // Test app titles in different languages
    expect(en.app.title).toBe('MyShop');
    expect(ar.app.title).toBe('متجري');
    expect(es.app.title).toBe('MiTienda');
    expect(fr.app.title).toBe('MaBoutique');
    
    expect(en.app.subtitle).toBe('Your Shopping Destination');
    expect(ar.app.subtitle).toBe('وجهتك للتسوق');
    expect(es.app.subtitle).toBe('Tu Destino de Compras');
    expect(fr.app.subtitle).toBe('Votre Destination Shopping');
  });

  test('should have consistent navigation structure', () => {
    const en = require('../src/i18n/locales/en.json');
    const ar = require('../src/i18n/locales/ar.json');
    const es = require('../src/i18n/locales/es.json');
    const fr = require('../src/i18n/locales/fr.json');
    
    // Check navigation keys exist in all languages
    expect(en.navigation).toHaveProperty('products');
    expect(ar.navigation).toHaveProperty('products');
    expect(es.navigation).toHaveProperty('products');
    expect(fr.navigation).toHaveProperty('products');
    
    expect(en.navigation).toHaveProperty('favorites');
    expect(ar.navigation).toHaveProperty('favorites');
    expect(es.navigation).toHaveProperty('favorites');
    expect(fr.navigation).toHaveProperty('favorites');
    
    expect(en.navigation).toHaveProperty('settings');
    expect(ar.navigation).toHaveProperty('settings');
    expect(es.navigation).toHaveProperty('settings');
    expect(fr.navigation).toHaveProperty('settings');
  });

  test('should have consistent product structure', () => {
    const en = require('../src/i18n/locales/en.json');
    const ar = require('../src/i18n/locales/ar.json');
    const es = require('../src/i18n/locales/es.json');
    const fr = require('../src/i18n/locales/fr.json');
    
    // Check product keys exist in all languages
    expect(en.products).toHaveProperty('title');
    expect(ar.products).toHaveProperty('title');
    expect(es.products).toHaveProperty('title');
    expect(fr.products).toHaveProperty('title');
    
    expect(en.products).toHaveProperty('loading');
    expect(ar.products).toHaveProperty('loading');
    expect(es.products).toHaveProperty('loading');
    expect(fr.products).toHaveProperty('loading');
    
    expect(en.products).toHaveProperty('addToFavorites');
    expect(ar.products).toHaveProperty('addToFavorites');
    expect(es.products).toHaveProperty('addToFavorites');
    expect(fr.products).toHaveProperty('addToFavorites');
  });

  test('should have consistent error structure', () => {
    const en = require('../src/i18n/locales/en.json');
    const ar = require('../src/i18n/locales/ar.json');
    const es = require('../src/i18n/locales/es.json');
    const fr = require('../src/i18n/locales/fr.json');
    
    // Check error keys exist in all languages
    expect(en.errors).toHaveProperty('general');
    expect(ar.errors).toHaveProperty('general');
    expect(es.errors).toHaveProperty('general');
    expect(fr.errors).toHaveProperty('general');
    
    expect(en.errors).toHaveProperty('retry');
    expect(ar.errors).toHaveProperty('retry');
    expect(es.errors).toHaveProperty('retry');
    expect(fr.errors).toHaveProperty('retry');
  });

  test('should have consistent accessibility structure', () => {
    const en = require('../src/i18n/locales/en.json');
    const ar = require('../src/i18n/locales/ar.json');
    const es = require('../src/i18n/locales/es.json');
    const fr = require('../src/i18n/locales/fr.json');
    
    // Check accessibility keys exist in all languages
    expect(en.accessibility).toHaveProperty('themeToggle');
    expect(ar.accessibility).toHaveProperty('themeToggle');
    expect(es.accessibility).toHaveProperty('themeToggle');
    expect(fr.accessibility).toHaveProperty('themeToggle');
    
    expect(en.accessibility).toHaveProperty('productCard');
    expect(ar.accessibility).toHaveProperty('productCard');
    expect(es.accessibility).toHaveProperty('productCard');
    expect(fr.accessibility).toHaveProperty('productCard');
  });

  test('should have consistent settings structure', () => {
    const en = require('../src/i18n/locales/en.json');
    const ar = require('../src/i18n/locales/ar.json');
    const es = require('../src/i18n/locales/es.json');
    const fr = require('../src/i18n/locales/fr.json');
    
    // Check settings keys exist in all languages
    expect(en.settings).toHaveProperty('languageAndRegion');
    expect(ar.settings).toHaveProperty('languageAndRegion');
    expect(es.settings).toHaveProperty('languageAndRegion');
    expect(fr.settings).toHaveProperty('languageAndRegion');
    
    expect(en.settings).toHaveProperty('appearance');
    expect(ar.settings).toHaveProperty('appearance');
    expect(es.settings).toHaveProperty('appearance');
    expect(fr.settings).toHaveProperty('appearance');
  });
});
