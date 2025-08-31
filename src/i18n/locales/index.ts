// Export all locale files
export { default as en } from './en.json';
export { default as ar } from './ar.json';
export { default as es } from './es.json';
export { default as fa } from './fa.json';
export { default as fr } from './fr.json';
export { default as he } from './he.json';
export { default as ur } from './ur.json';

// Export locale codes for easy access
export const localeCodes = ['en', 'ar', 'es', 'fa', 'fr', 'he', 'ur'] as const;
export type LocaleCode = typeof localeCodes[number];

// Export default locale
export const defaultLocale: LocaleCode = 'en';
