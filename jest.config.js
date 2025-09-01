module.exports = {
  preset: 'react-native',
  testMatch: [
    '**/__tests__/**/Simple*.test.js', 
    '**/__tests__/**/Theme*.test.js',
    '**/__tests__/**/i18n*.test.js',
    '**/__tests__/**/Language*.test.js',
    '**/__tests__/**/RTL*.test.js',
    '**/__tests__/**/Arabic*.test.js',
    '**/__tests__/**/Counter*.test.js',
    '**/__tests__/**/ProductCard*.test.js',
    '**/__tests__/**/SearchBar*.test.js',
    '**/__tests__/**/FavoritesSlice*.test.js',
    '**/__tests__/**/Navigation*.test.js',
    '**/__tests__/**/LoadingSpinner*.test.js',
    '**/__tests__/**/EmptyState*.test.js',
    '**/__tests__/**/Api*.test.js'
  ],
  collectCoverageFrom: [
    'App.tsx',
    '**/*.{ts,tsx,js}',
    '!**/*.d.ts',
    '!node_modules/**',
    '!__tests__/**',
    '!jest.config.js',
    '!metro.config.js',
    '!babel.config.js',
    '!web-test.html',
  ],
  coverageThreshold: {
    global: {
      branches: 50,
      functions: 50,
      lines: 50,
      statements: 50,
    },
  },
};
