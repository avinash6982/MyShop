import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import AsyncStorage from '@react-native-async-storage/async-storage';

// Import translation files from the locales index
import { en, ar, he, fa, ur, es, fr } from './locales';

// Language detection and storage
const LANGUAGE_DETECTOR = {
  type: 'languageDetector' as const,
  async: true,
  detect: async (callback: (lng: string) => void) => {
    try {
      console.log('Language detector: detecting language...');
      
      // Get saved language from AsyncStorage
      const savedLanguage = await AsyncStorage.getItem('user-language');
      console.log('Language detector: saved language from storage:', savedLanguage);
      
      if (savedLanguage) {
        console.log('Language detector: using saved language:', savedLanguage);
        callback(savedLanguage);
        return;
      }
      
      // Fallback to device language or default
      console.log('Language detector: no saved language, using default: en');
      callback('en');
    } catch (error) {
      console.warn('Language detector: error detecting language:', error);
      console.log('Language detector: falling back to default: en');
      callback('en');
    }
  },
  init: () => {
    console.log('Language detector: initialized');
  },
  cacheUserLanguage: async (lng: string) => {
    try {
      console.log('Language detector: caching language:', lng);
      await AsyncStorage.setItem('user-language', lng);
      console.log('Language detector: language cached successfully');
    } catch (error) {
      console.warn('Language detector: error caching language:', error);
    }
  },
};

console.log('Initializing i18n...');

i18n
  .use(LANGUAGE_DETECTOR)
  .use(initReactI18next)
  .init({
    compatibilityJSON: 'v4',
    fallbackLng: 'en',
    debug: __DEV__,
    
    resources: {
      en: { translation: en },
      ar: { translation: ar },
      he: { translation: he },
      fa: { translation: fa },
      ur: { translation: ur },
      es: { translation: es },
      fr: { translation: fr },
    },
    
    interpolation: {
      escapeValue: false, // React already does escaping
    },
    
    react: {
      useSuspense: false, // Avoid suspense for React Native
    },
  })
  .then(() => {
    console.log('i18n initialized successfully');
    console.log('Current language:', i18n.language);
    console.log('Available languages:', i18n.languages);
  })
  .catch((error) => {
    console.error('Error initializing i18n:', error);
  });

// Add event listeners for language changes
i18n.on('languageChanged', (lng) => {
  console.log('i18n: language changed to:', lng);
});

i18n.on('loaded', (loaded) => {
  console.log('i18n: resources loaded:', loaded);
});

i18n.on('failedLoading', (lng, ns, msg) => {
  console.warn('i18n: failed loading language:', lng, ns, msg);
});

export default i18n;
