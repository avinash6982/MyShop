module.exports = {
  preset: 'react-native',
  testMatch: [
    '**/__tests__/**/Simple*.test.js', 
    '**/__tests__/**/Theme*.test.js',
    '**/__tests__/**/i18n*.test.js',
    '**/__tests__/**/Language*.test.js',
    '**/__tests__/**/RTL*.test.js',
    '**/__tests__/**/Arabic*.test.js',
    '**/__tests__/**/Counter*.test.js'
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
