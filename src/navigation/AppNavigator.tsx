import React, { useEffect } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { LinkingOptions } from '@react-navigation/native';
import { StatusBar, Platform } from 'react-native';
import { useTheme } from '../hooks';
import { useLanguage } from '../hooks';
import { StackNavigator } from './StackNavigator';
import { RootStackParamList } from '../types/Navigation';

export const AppNavigator: React.FC = () => {
  const { colors: themeColors, isDark } = useTheme();
  const { isRTL } = useLanguage();

  // Deep linking configuration
  const linking: LinkingOptions<RootStackParamList> = {
    prefixes: [
      'myshoplite://', // Native deep link scheme
      'https://myshop.com', // Web deep link
    ],
    config: {
      screens: {
        MainTabs: {
          screens: {
            List: 'products',
            Favorites: 'favorites',
          },
        },
        ProductDetails: 'product/:id',
      },
    },
  };

  // Update StatusBar based on theme and platform
  useEffect(() => {
    // Set status bar style
    StatusBar.setBarStyle(isDark ? 'light-content' : 'dark-content', true);
    
    // Set background color for Android
    if (Platform.OS === 'android') {
      StatusBar.setBackgroundColor(themeColors.surface, true);
      StatusBar.setTranslucent(false);
    }
  }, [isDark, themeColors.surface]);

  return (
    <>
      <StatusBar
        barStyle={isDark ? 'light-content' : 'dark-content'}
        backgroundColor={themeColors.surface}
        translucent={false}
        key={isDark ? 'dark' : 'light'}
      />
      <NavigationContainer
        linking={linking}
        theme={{
          dark: isDark,
          colors: {
            primary: themeColors.primary,
            background: themeColors.background,
            card: themeColors.surface,
            text: themeColors.text,
            border: themeColors.border,
            notification: themeColors.primary,
          },
          fonts: {
            regular: {
              fontFamily: 'System',
              fontWeight: '400',
            },
            medium: {
              fontFamily: 'System',
              fontWeight: '500',
            },
            bold: {
              fontFamily: 'System',
              fontWeight: '700',
            },
            heavy: {
              fontFamily: 'System',
              fontWeight: '900',
            },
          },
        }}
      >
        <StackNavigator />
      </NavigationContainer>
    </>
  );
};
