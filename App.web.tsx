import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useTranslation } from 'react-i18next';
import { Provider } from 'react-redux';
import { store } from './src/store';
import { LanguageProvider, useLanguage } from './src/contexts/LanguageContext';
import { ThemeProvider } from './src/contexts/ThemeContext';
import { LanguageSwitch } from './src/components/LanguageSwitch.web';
import { Counter } from './src/components/Counter.web';
import { ListScreen } from './src/screens/ListScreen';
import './src/i18n';

// Web-compatible theme animation mock
const createThemeAnimation = (value: number) => ({
  value,
  get: () => value,
  set: (newValue: number) => { value = newValue; },
  addListener: () => {},
  removeListener: () => {},
  modify: () => {},
});

function AppContent() {
  const { t } = useTranslation();
  const { isRTL } = useLanguage();
  const [isDarkMode, setIsDarkMode] = useState(false); // Default to light mode on web
  
  const toggleTheme = () => {
    setIsDarkMode(!isDarkMode);
  };

  // Update document theme when theme changes
  useEffect(() => {
    // Theme change handled by component state
  }, [isDarkMode]);

  const containerStyle = {
    ...styles.container,
    backgroundColor: isDarkMode ? '#1a1a1a' : '#ffffff',
  };

  const textStyle = {
    ...styles.appTitle,
    color: isDarkMode ? '#ffffff' : '#1a1a1a',
  };

  const subtitleStyle = {
    ...styles.subtitle,
    color: isDarkMode ? '#cccccc' : '#666666',
  };

  const buttonStyle = {
    ...styles.themeToggle,
    backgroundColor: isDarkMode ? '#333333' : '#f0f0f0',
    shadowColor: isDarkMode ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.1)',
  };

  const buttonTextStyle = {
    ...styles.themeToggleText,
    color: isDarkMode ? '#ffffff' : '#1a1a1a',
  };

  return (
    <View style={containerStyle}>
      <View style={[
        styles.titleContainer,
        { writingDirection: isRTL ? 'rtl' : 'ltr' } as any
      ]}>
        <Text style={[textStyle, { textAlign: 'center' }]}>
          {t('app.title')}
        </Text>
        <Text style={[subtitleStyle, { textAlign: 'center' }]}>
          {t('app.subtitle')}
        </Text>
      </View>

      <TouchableOpacity 
        style={styles.themeToggleContainer}
        onPress={toggleTheme}
        accessible={true}
        accessibilityLabel={t('accessibility.themeToggle')}
        accessibilityRole="button"
        testID="theme-toggle-button"
      >
        <View style={buttonStyle}>
          <Text style={buttonTextStyle}>
            {isDarkMode ? t('theme.lightMode') : t('theme.darkMode')}
          </Text>
        </View>
      </TouchableOpacity>

      <LanguageSwitch 
        isDarkMode={isDarkMode} 
        themeAnimation={createThemeAnimation(isDarkMode ? 1 : 0)} 
      />
      
      <Counter 
        isDarkMode={isDarkMode} 
        themeAnimation={createThemeAnimation(isDarkMode ? 1 : 0)} 
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  titleContainer: {
    alignItems: 'center',
    paddingHorizontal: 20,
    marginBottom: 60,
  },
  appTitle: {
    fontSize: 48,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 16,
    letterSpacing: 1,
  },
  subtitle: {
    fontSize: 18,
    textAlign: 'center',
    fontWeight: '400',
    letterSpacing: 0.5,
  },
  themeToggleContainer: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  themeToggle: {
    paddingHorizontal: 24,
    paddingVertical: 14,
    borderRadius: 30,
    elevation: 8,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
  },
  themeToggleText: {
    fontSize: 16,
    fontWeight: '600',
    textAlign: 'center',
  },
});

function App() {
  return (
    <Provider store={store}>
      <LanguageProvider>
        <ThemeProvider>
          <ListScreen />
        </ThemeProvider>
      </LanguageProvider>
    </Provider>
  );
}

export default App;
