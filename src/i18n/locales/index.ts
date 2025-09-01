// Export all locale files
export { default as en } from './en.json';
export { default as ar } from './ar.json';
export { default as es } from './es.json';
export { default as fr } from './fr.json';

// Export locale codes for easy access
export const localeCodes = ['en', 'ar', 'es', 'fr'] as const;
export type LocaleCode = typeof localeCodes[number];

// Export default locale
export const defaultLocale: LocaleCode = 'en';
