import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { useColorScheme } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { colors, Theme } from '../styles/theme';

interface ThemeContextType {
  isDark: boolean;
  currentTheme: Theme;
  colors: typeof colors.light | typeof colors.dark;
  toggleTheme: () => void;
  setTheme: (theme: Theme) => void;
  isLoading: boolean;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

interface ThemeProviderProps {
  children: ReactNode;
}

export const ThemeProvider: React.FC<ThemeProviderProps> = ({ children }) => {
  const systemColorScheme = useColorScheme();
  const [isDark, setIsDark] = useState<boolean>(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    initializeTheme();
  }, []);

  const initializeTheme = async () => {
    try {
      setIsLoading(true);
      
      // Get saved theme preference from AsyncStorage
      const savedTheme = await AsyncStorage.getItem('user-theme');
      
      if (savedTheme === 'dark' || savedTheme === 'light') {
        // Use saved preference
        setIsDark(savedTheme === 'dark');
      } else {
        // Use system preference as default
        setIsDark(systemColorScheme === 'dark');
      }
    } catch (error) {
      console.warn('Error initializing theme:', error);
      // Fallback to system preference
      setIsDark(systemColorScheme === 'dark');
    } finally {
      setIsLoading(false);
    }
  };

  const toggleTheme = async () => {
    try {
      const newTheme = !isDark;
      setIsDark(newTheme);
      
      // Save to AsyncStorage
      await AsyncStorage.setItem('user-theme', newTheme ? 'dark' : 'light');
    } catch (error) {
      console.error('Error saving theme preference:', error);
    }
  };

  const setTheme = async (theme: Theme) => {
    try {
      const newIsDark = theme === 'dark';
      setIsDark(newIsDark);
      
      // Save to AsyncStorage
      await AsyncStorage.setItem('user-theme', theme);
    } catch (error) {
      console.error('Error saving theme preference:', error);
    }
  };

  const currentTheme: Theme = isDark ? 'dark' : 'light';
  const currentColors = isDark ? colors.dark : colors.light;

  const value: ThemeContextType = {
    isDark,
    currentTheme,
    colors: currentColors,
    toggleTheme,
    setTheme,
    isLoading,
  };

  return (
    <ThemeContext.Provider value={value}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = (): ThemeContextType => {
  const context = useContext(ThemeContext);
  if (context === undefined) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};
