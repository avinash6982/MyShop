import { useCallback } from 'react';
import { Platform } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { DeepLinkUtils } from '../utils/deepLinks';

export const useWebNavigation = () => {
  const navigation = useNavigation<any>();

  const navigateToProduct = useCallback((productId: string) => {
    if (Platform.OS === 'web') {
      // Update URL for web deep linking
      const newUrl = DeepLinkUtils.createProductLink(productId);
      window.history.pushState({}, '', newUrl);
    }
    
    // Navigate using React Navigation
    navigation.navigate('ProductDetails', { productId });
  }, [navigation]);

  const navigateToFavorites = useCallback(() => {
    if (Platform.OS === 'web') {
      const newUrl = DeepLinkUtils.createFavoritesLink();
      window.history.pushState({}, '', newUrl);
    }
    
    navigation.navigate('MainTabs', { screen: 'Favorites' });
  }, [navigation]);

  const navigateToSettings = useCallback(() => {
    if (Platform.OS === 'web') {
      const newUrl = DeepLinkUtils.createSettingsLink();
      window.history.pushState({}, '', newUrl);
    }
    
    navigation.navigate('MainTabs', { screen: 'Settings' });
  }, [navigation]);

  const navigateToProducts = useCallback(() => {
    if (Platform.OS === 'web') {
      const newUrl = `${window.location.origin}/products`;
      window.history.pushState({}, '', newUrl);
    }
    
    navigation.navigate('MainTabs', { screen: 'List' });
  }, [navigation]);

  const goBack = useCallback(() => {
    if (Platform.OS === 'web') {
      window.history.back();
    } else {
      navigation.goBack();
    }
  }, [navigation]);

  return {
    navigateToProduct,
    navigateToFavorites,
    navigateToSettings,
    navigateToProducts,
    goBack,
  };
};
