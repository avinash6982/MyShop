import React, { useEffect } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { LinkingOptions } from '@react-navigation/native';
import { StatusBar, Platform, Linking } from 'react-native';
import { useTheme } from '../hooks';
import { useLanguage } from '../hooks';
import { StackNavigator } from './StackNavigator';
import { RootStackParamList } from '../types/Navigation';
import { WebDeepLinkHandler } from '../components/WebDeepLinkHandler';

export const AppNavigator: React.FC = () => {
  const { colors: themeColors, isDark } = useTheme();
  const { isRTL } = useLanguage();

  // Deep linking configuration
  const linking: LinkingOptions<RootStackParamList> = {
    prefixes: [
      'myshoplite://', // Native deep link scheme
      'https://myshop.com', // Web deep link
      'http://localhost:8081', // Development server
    ],
    config: {
      screens: {
        MainTabs: {
          screens: {
            List: 'products',
            Favorites: 'favorites',
            Settings: 'settings',
          },
        },
        ProductDetails: 'product/:id',
      },
    },
    // Handle initial URL when app is opened from deep link
    async getInitialURL() {
      // Check if app was opened from a deep link
      const url = await Linking.getInitialURL();
      console.log('Initial URL from deep link:', url);
      return url;
    },
    // Handle deep link subscriptions
    subscribe(listener) {
      const onReceiveURL = ({ url }: { url: string }) => {
        console.log('Received deep link URL:', url);
        listener(url);
      };

      // Listen for incoming links from deep linking
      const subscription = Linking.addEventListener('url', onReceiveURL);

      return () => {
        subscription?.remove();
      };
    },
  };

  // Update StatusBar based on theme and platform
  useEffect(() => {
    console.log(
      'Theme changed - isDark:',
      isDark,
      'surface color:',
      themeColors.surface,
    );
    console.log('Platform:', Platform.OS);

    // Debug theme values
    console.log(
      'AppNavigator render - isDark:',
      isDark,
      'surface:',
      themeColors.surface,
      'background:',
      themeColors.background,
    );
  }, [isDark, themeColors.surface]);

  return (
    <>
      <StatusBar
        animated={true}
        barStyle={isDark ? 'light-content' : 'dark-content'}
        backgroundColor={isDark ? '#4A4A4A' : themeColors.surface}
        translucent={false}
        showHideTransition="fade"
        key={`statusbar-${isDark ? 'dark' : 'light'}-${themeColors.surface}`}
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
        <WebDeepLinkHandler>
          <StackNavigator />
        </WebDeepLinkHandler>
      </NavigationContainer>
    </>
  );
};
