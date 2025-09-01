import React, { useEffect } from 'react';
import { Platform } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { DeepLinkUtils } from '../utils/deepLinks';

interface WebDeepLinkHandlerProps {
  children: React.ReactNode;
}

export const WebDeepLinkHandler: React.FC<WebDeepLinkHandlerProps> = ({ children }) => {
  const navigation = useNavigation<any>();

  useEffect(() => {
    if (Platform.OS !== 'web') return;

    // Handle browser back/forward buttons
    const handlePopState = (event: PopStateEvent) => {
      const currentUrl = window.location.href;
      const parsedLink = DeepLinkUtils.parseDeepLink(currentUrl);
      
      if (parsedLink) {
        if (parsedLink.screen === 'ProductDetails') {
          navigation.navigate('ProductDetails', parsedLink.params);
        } else if (parsedLink.screen === 'MainTabs') {
          navigation.navigate('MainTabs', parsedLink.params);
        }
      }
    };

    // Handle initial URL when app loads
    const handleInitialURL = () => {
      const currentUrl = window.location.href;
      const parsedLink = DeepLinkUtils.parseDeepLink(currentUrl);
      
      if (parsedLink) {
        // Small delay to ensure navigation is ready
        setTimeout(() => {
          if (parsedLink.screen === 'ProductDetails') {
            navigation.navigate('ProductDetails', parsedLink.params);
          } else if (parsedLink.screen === 'MainTabs') {
            navigation.navigate('MainTabs', parsedLink.params);
          }
        }, 100);
      }
    };

    // Set up event listeners
    window.addEventListener('popstate', handlePopState);
    
    // Handle initial URL
    handleInitialURL();

    return () => {
      window.removeEventListener('popstate', handlePopState);
    };
  }, [navigation]);

  return <>{children}</>;
};
