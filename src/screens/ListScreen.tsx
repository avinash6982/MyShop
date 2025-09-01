import React, { useCallback, useMemo, useState } from 'react';
import { View, StyleSheet, SafeAreaView } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useTranslation } from 'react-i18next';
import { useTheme } from '../hooks';
import { useLanguage } from '../hooks';
import { useProducts } from '../hooks/useProducts';
import { useFavorites } from '../hooks/useFavorites';
import { Product } from '../types';
import { SearchBar } from '../components/SearchBar';
import { LoadingSpinner } from '../components/LoadingSpinner';
import { EmptyState } from '../components/EmptyState';
import { CustomAppBar } from '../components/CustomAppBar';
import { CategoryFilter } from '../components/CategoryFilter';
import { ProductGrid } from '../components/ProductGrid';

export const ListScreen: React.FC = () => {
  const { t } = useTranslation();
  const navigation = useNavigation<any>();
  const { colors: themeColors, isDark } = useTheme();
  const { isRTL } = useLanguage();

  const [selectedCategory, setSelectedCategory] = useState('all');
  const [filterLoading, setFilterLoading] = useState(false);

  const {
    products,
    filteredProducts,
    loading,
    error,
    searchQuery,
    setSearchQuery,
    refreshProducts,
    advancedFilter,
  } = useProducts();

  const { favorites, addToFavorites, removeFromFavorites, isFavorited } =
    useFavorites();

  // Apply category filter with loading state
  const applyCategoryFilter = useCallback(async (categoryId: string) => {
    setFilterLoading(true);
    
    // Simulate filter delay for better UX
    await new Promise<void>(resolve => setTimeout(() => resolve(), 300));
    
    if (categoryId === 'all') {
      // Clear category filter
      advancedFilter({ category: undefined });
    } else {
      // Apply category filter
      advancedFilter({ category: categoryId });
    }
    
    setFilterLoading(false);
  }, [advancedFilter]);

  // Handle favorite toggle
  const handleFavoriteToggle = useCallback(
    (product: Product) => {
      if (isFavorited(product.id)) {
        removeFromFavorites(product.id);
      } else {
        addToFavorites(product);
      }
    },
    [isFavorited, addToFavorites, removeFromFavorites],
  );

  // Handle search
  const handleSearch = useCallback(
    (query: string) => {
      setSearchQuery(query);
    },
    [setSearchQuery],
  );

  // Handle category selection
  const handleCategorySelect = useCallback(async (categoryId: string) => {
    setSelectedCategory(categoryId);
    await applyCategoryFilter(categoryId);
  }, [applyCategoryFilter]);

  // Handle refresh
  const handleRefresh = useCallback(async () => {
    try {
      await refreshProducts();
    } catch (error) {
      // Handle error silently or show a toast
      console.error('Refresh failed:', error);
    }
  }, [refreshProducts]);

  // Handle product press
  const handleProductPress = useCallback(
    (product: Product) => {
      navigation.navigate('ProductDetails', { productId: product.id });
    },
    [navigation],
  );

  // Handle favorites press
  const handleFavoritesPress = useCallback(() => {
    navigation.navigate('Favorites');
  }, [navigation]);

  // Handle notifications press
  const handleNotificationsPress = useCallback(() => {
    // TODO: Implement notifications
    console.log('Notifications pressed');
  }, []);

  // Render empty state
  const renderEmptyState = useCallback(() => {
    if (loading || filterLoading) return null;

    if (error) {
      return (
        <EmptyState
          title={t('errors.general')}
          message={t('errors.failedToLoadProducts')}
          icon="error"
          actionText={t('errors.retry')}
          onAction={handleRefresh}
          showAction={true}
        />
      );
    }

    if (searchQuery && filteredProducts.length === 0) {
      return (
        <EmptyState
          title={t('errors.noProductsFound')}
          message={t('errors.noProductsMatch', { query: searchQuery })}
          icon="search"
          actionText={t('search.clearSearch')}
          onAction={() => handleSearch('')}
          showAction={true}
        />
      );
    }

    if (selectedCategory !== 'all' && filteredProducts.length === 0) {
      return (
        <EmptyState
          title={t('errors.noProductsInCategory')}
          message={t('errors.noProductsInCategoryMessage', { category: selectedCategory })}
          icon="empty"
          actionText={t('errors.showAll')}
          onAction={() => handleCategorySelect('all')}
          showAction={true}
        />
      );
    }

    if (filteredProducts.length === 0) {
      return (
        <EmptyState
          title={t('errors.noProductsAvailable')}
          message={t('errors.noProductsAvailableMessage')}
          icon="empty"
        />
      );
    }

    return null;
  }, [
    loading,
    filterLoading,
    error,
    searchQuery,
    selectedCategory,
    filteredProducts.length,
    handleRefresh,
    handleSearch,
    handleCategorySelect,
    t,
  ]);

  // Loading state
  if (loading && filteredProducts.length === 0) {
    return (
      <SafeAreaView
        style={[styles.container, { backgroundColor: themeColors.background }]}
      >
        <LoadingSpinner text={t('loading.loadingProducts')} />
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView
      style={[styles.container, { backgroundColor: themeColors.background }]}
    >

      {/* Custom App Bar */}
      <CustomAppBar
        screenName="Products"
        onFavoritesPress={handleFavoritesPress}
        onNotificationPress={handleNotificationsPress}
      />

      {/* Search Bar */}
      <SearchBar
        onSearch={handleSearch}
        placeholder={t('search.placeholder')}
        initialValue={searchQuery}
        debounceMs={300}
      />

      {/* Category Filter */}
      <CategoryFilter
        onCategorySelect={handleCategorySelect}
        selectedCategory={selectedCategory}
        products={products}
      />

      {/* Products Grid */}
      <ProductGrid
        products={filteredProducts}
        onFavoriteToggle={handleFavoriteToggle}
        isFavorited={isFavorited}
        onRefresh={handleRefresh}
        refreshing={loading || filterLoading}
        ListEmptyComponent={renderEmptyState}
        testID="products-grid"
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});
