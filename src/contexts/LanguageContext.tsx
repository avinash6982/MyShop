import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { useTranslation } from 'react-i18next';
import { I18nManager, Alert } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { isRTLLanguage, forceRTL, forceLTR } from '../utils/rtl';
import { restartApp, isRestartRequired } from '../utils/restart';

export type SupportedLanguage = 'en' | 'ar' | 'he' | 'fa' | 'ur' | 'es' | 'fr';

export interface LanguageInfo {
  code: SupportedLanguage;
  name: string;
  nativeName: string;
  flag: string;
  isRTL: boolean;
}

export const SUPPORTED_LANGUAGES: LanguageInfo[] = [
  { code: 'en', name: 'English', nativeName: 'English', flag: '🇺🇸', isRTL: false },
  { code: 'ar', name: 'Arabic', nativeName: 'العربية', flag: '🇸🇦', isRTL: true },
  { code: 'he', name: 'Hebrew', nativeName: 'עברית', flag: '🇮🇱', isRTL: true },
  { code: 'fa', name: 'Farsi', nativeName: 'فارسی', flag: '🇮🇷', isRTL: true },
  { code: 'ur', name: 'Urdu', nativeName: 'اردو', flag: '🇵🇰', isRTL: true },
  { code: 'es', name: 'Spanish', nativeName: 'Español', flag: '🇪🇸', isRTL: false },
  { code: 'fr', name: 'French', nativeName: 'Français', flag: '🇫🇷', isRTL: false },
];

interface LanguageContextType {
  currentLanguage: SupportedLanguage;
  availableLanguages: LanguageInfo[];
  changeLanguage: (language: SupportedLanguage) => Promise<void>;
  getCurrentLanguageInfo: () => LanguageInfo;
  isLoading: boolean;
  isRTL: boolean;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

interface LanguageProviderProps {
  children: ReactNode;
}

export const LanguageProvider: React.FC<LanguageProviderProps> = ({ children }) => {
  const { i18n } = useTranslation();
  const [currentLanguage, setCurrentLanguage] = useState<SupportedLanguage>('en');
  const [isLoading, setIsLoading] = useState(true);
  const [isRTL, setIsRTL] = useState(false);

  useEffect(() => {
    initializeLanguage();
  }, []);

  const initializeLanguage = async () => {
    try {
      setIsLoading(true);
      
      // Get saved language from AsyncStorage
      const savedLanguage = await AsyncStorage.getItem('user-language');
      
      if (savedLanguage && SUPPORTED_LANGUAGES.some(lang => lang.code === savedLanguage)) {
        const language = savedLanguage as SupportedLanguage;
        
        // Set RTL state based on language
        const languageIsRTL = isRTLLanguage(language);
        setIsRTL(languageIsRTL);
        
        // Apply RTL layout if needed
        if (languageIsRTL) {
          await forceRTL();
        } else {
          await forceLTR();
        }
        
        setCurrentLanguage(language);
        await i18n.changeLanguage(language);
      } else {
        // Default to English if no saved language
        setCurrentLanguage('en');
        setIsRTL(false);
        await forceLTR();
        await i18n.changeLanguage('en');
      }
    } catch (error) {
      console.warn('Error initializing language:', error);
      setCurrentLanguage('en');
      setIsRTL(false);
      await forceLTR();
      await i18n.changeLanguage('en');
    } finally {
      setIsLoading(false);
    }
  };

  const changeLanguage = async (language: SupportedLanguage) => {
    try {
      setIsLoading(true);
      
      // Update i18n
      await i18n.changeLanguage(language);
      
      // Handle RTL layout changes
      const newIsRTL = isRTLLanguage(language);
      
      // Check if restart is required for layout changes
      if (isRestartRequired(isRTL, newIsRTL)) {
        // Apply the new layout direction
        if (newIsRTL) {
          await forceRTL();
        } else {
          await forceLTR();
        }
        
        // Show restart alert
        Alert.alert(
          'Restart Required',
          'The app needs to restart to apply the layout changes. Please close and reopen the app.',
          [
            {
              text: 'Restart Now',
              onPress: () => {
                // Save the new language first
                AsyncStorage.setItem('user-language', language);
                setCurrentLanguage(language);
                setIsRTL(newIsRTL);
                
                // Then restart the app
                restartApp();
              },
            },
            {
              text: 'Later',
              onPress: () => {
                // Save the new language but don't restart
                AsyncStorage.setItem('user-language', language);
                setCurrentLanguage(language);
                setIsRTL(newIsRTL);
                setIsLoading(false);
              },
              style: 'cancel',
            },
          ],
          { cancelable: false }
        );
        
        return; // Exit early since we're handling restart
      }
      
      // No restart required, just update normally
      if (newIsRTL !== isRTL) {
        if (newIsRTL) {
          await forceRTL();
        } else {
          await forceLTR();
        }
        setIsRTL(newIsRTL);
      }
      
      // Save to AsyncStorage
      await AsyncStorage.setItem('user-language', language);
      
      // Update local state
      setCurrentLanguage(language);
    } catch (error) {
      console.error('Error changing language:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const getCurrentLanguageInfo = (): LanguageInfo => {
    return SUPPORTED_LANGUAGES.find(lang => lang.code === currentLanguage) || SUPPORTED_LANGUAGES[0];
  };

  const value: LanguageContextType = {
    currentLanguage,
    availableLanguages: SUPPORTED_LANGUAGES,
    changeLanguage,
    getCurrentLanguageInfo,
    isLoading,
    isRTL,
  };

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = (): LanguageContextType => {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};
