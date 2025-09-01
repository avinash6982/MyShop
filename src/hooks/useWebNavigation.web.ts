import { useCallback } from 'react';
import { useNavigation } from '@react-navigation/native';

export const useWebNavigation = () => {
  const navigation = useNavigation<any>();

  const navigateToProduct = useCallback((productId: string) => {
    // Navigate using React Navigation only
    navigation.navigate('ProductDetails', { productId });
  }, [navigation]);

  const navigateToFavorites = useCallback(() => {
    navigation.navigate('MainTabs', { screen: 'Favorites' });
  }, [navigation]);

  const navigateToSettings = useCallback(() => {
    navigation.navigate('MainTabs', { screen: 'Settings' });
  }, [navigation]);

  const navigateToProducts = useCallback(() => {
    navigation.navigate('MainTabs', { screen: 'List' });
  }, [navigation]);

  const goBack = useCallback(() => {
    navigation.goBack();
  }, [navigation]);

  return {
    navigateToProduct,
    navigateToFavorites,
    navigateToSettings,
    navigateToProducts,
    goBack,
  };
};
