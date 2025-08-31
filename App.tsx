import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, StatusBar, useColorScheme, TouchableOpacity } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  interpolateColor,
  Easing,
} from 'react-native-reanimated';
import { useTranslation } from 'react-i18next';
import { Provider } from 'react-redux';
import { store } from './src/store';
import { LanguageProvider, useLanguage } from './src/contexts/LanguageContext';
import { LanguageSwitch } from './src/components/LanguageSwitch';
import { Counter } from './src/components';
import './src/i18n';

function AppContent() {
  const { t } = useTranslation();
  const { isRTL } = useLanguage();
  const deviceColorScheme = useColorScheme();
  const [isDarkMode, setIsDarkMode] = useState(deviceColorScheme === 'dark');
  
  // Animation value for smooth theme transition
  const themeAnimation = useSharedValue(isDarkMode ? 1 : 0);

  const toggleTheme = () => {
    const newTheme = !isDarkMode;
    
    // Simple, reliable fade transition
    themeAnimation.value = withTiming(newTheme ? 1 : 0, {
      duration: 300,
      easing: Easing.out(Easing.cubic),
    });
    
    // Update theme state immediately for responsive feel
    setIsDarkMode(newTheme);
  };

  // Animated styles
  const animatedContainerStyle = useAnimatedStyle(() => {
    const backgroundColor = interpolateColor(
      themeAnimation.value,
      [0, 1],
      ['#ffffff', '#1a1a1a']
    );
    
    return {
      backgroundColor,
    };
  });

  const animatedTextStyle = useAnimatedStyle(() => {
    const color = interpolateColor(
      themeAnimation.value,
      [0, 1],
      ['#1a1a1a', '#ffffff']
    );
    
    return {
      color,
    };
  });

  const animatedSubtitleStyle = useAnimatedStyle(() => {
    const color = interpolateColor(
      themeAnimation.value,
      [0, 1],
      ['#666666', '#cccccc']
    );
    
    return {
      color,
    };
  });

  const animatedButtonStyle = useAnimatedStyle(() => {
    const backgroundColor = interpolateColor(
      themeAnimation.value,
      [0, 1],
      ['#f0f0f0', '#333333']
    );
    
    const shadowColor = interpolateColor(
      themeAnimation.value,
      [0, 1],
      ['rgba(0,0,0,0.1)', 'rgba(255,255,255,0.1)']
    );
    
    return {
      backgroundColor,
      shadowColor,
    };
  });

  const animatedButtonTextStyle = useAnimatedStyle(() => {
    const color = interpolateColor(
      themeAnimation.value,
      [0, 1],
      ['#1a1a1a', '#ffffff']
    );
    
    return {
      color,
    };
  });

  // Update StatusBar when theme changes
  useEffect(() => {
    StatusBar.setBarStyle(isDarkMode ? 'light-content' : 'dark-content', true);
  }, [isDarkMode]);

  return (
    <Animated.View style={[styles.container, animatedContainerStyle]}>
      <StatusBar 
        barStyle={isDarkMode ? 'light-content' : 'dark-content'} 
        backgroundColor="transparent"
        translucent
      />
      
      <View style={[
        styles.titleContainer,
        { writingDirection: isRTL ? 'rtl' : 'ltr' } as any
      ]}>
        <Animated.Text style={[
          styles.appTitle, 
          animatedTextStyle,
          { textAlign: 'center' }
        ]}>
          {t('app.title')}
        </Animated.Text>
        <Animated.Text style={[
          styles.subtitle, 
          animatedSubtitleStyle,
          { textAlign: 'center' }
        ]}>
          {t('app.subtitle')}
        </Animated.Text>
      </View>

      <TouchableOpacity 
        style={styles.themeToggleContainer}
        onPress={toggleTheme}
        accessible={true}
        accessibilityLabel={t('accessibility.themeToggle')}
        accessibilityRole="button"
        testID="theme-toggle-button"
      >
        <Animated.View style={[styles.themeToggle, animatedButtonStyle]}>
          <Animated.Text style={[styles.themeToggleText, animatedButtonTextStyle]}>
            {isDarkMode ? t('theme.lightMode') : t('theme.darkMode')}
          </Animated.Text>
        </Animated.View>
      </TouchableOpacity>

      <LanguageSwitch 
        isDarkMode={isDarkMode} 
        themeAnimation={themeAnimation} 
      />
      
      <Counter 
        isDarkMode={isDarkMode} 
        themeAnimation={themeAnimation} 
      />
    </Animated.View>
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
        <AppContent />
      </LanguageProvider>
    </Provider>
  );
}

export default App;
