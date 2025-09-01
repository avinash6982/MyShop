import React, { useCallback, useMemo, useState } from 'react';
import {
  View,
  StyleSheet,
  SafeAreaView,
  StatusBar,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useTheme } from '../hooks';
import { useLanguage } from '../hooks';
import { useProducts } from '../hooks/useProducts';
import { useFavorites } from '../hooks/useFavorites';
import { Product } from '../types';
import { colors, spacing, typography, shadows } from '../styles';
import { ProductCard } from '../components/ProductCard';
import { SearchBar } from '../components/SearchBar';
import { LoadingSpinner } from '../components/LoadingSpinner';
import { EmptyState } from '../components/EmptyState';
import { AppHeader } from '../components/AppHeader';
import { CategoryFilter } from '../components/CategoryFilter';
import { ProductGrid } from '../components/ProductGrid';
import { FloatingActionButton } from '../components/FloatingActionButton';

export const ListScreen: React.FC = () => {
  const navigation = useNavigation<any>();
  const { colors: themeColors, isDark } = useTheme();
  const { isRTL } = useLanguage();
  
  const [selectedCategory, setSelectedCategory] = useState('all');
  
  const {
    filteredProducts,
    loading,
    error,
    searchQuery,
    setSearchQuery,
    refreshProducts,
  } = useProducts();

  const {
    favorites,
    addToFavorites,
    removeFromFavorites,
    isFavorited,
  } = useFavorites();

  // Handle favorite toggle
  const handleFavoriteToggle = useCallback((product: Product) => {
    if (isFavorited(product.id)) {
      removeFromFavorites(product.id);
    } else {
      addToFavorites(product);
    }
  }, [isFavorited, addToFavorites, removeFromFavorites]);

  // Handle search
  const handleSearch = useCallback((query: string) => {
    setSearchQuery(query);
  }, [setSearchQuery]);

  // Handle category selection
  const handleCategorySelect = useCallback((categoryId: string) => {
    setSelectedCategory(categoryId);
    // TODO: Implement category filtering logic
    console.log('Selected category:', categoryId);
  }, []);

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
  const handleProductPress = useCallback((product: Product) => {
    navigation.navigate('ProductDetails', { productId: product.id });
  }, [navigation]);

  // Handle favorites press
  const handleFavoritesPress = useCallback(() => {
    navigation.navigate('Favorites');
  }, [navigation]);

  // Handle notifications press
  const handleNotificationsPress = useCallback(() => {
    // TODO: Implement notifications
    console.log('Notifications pressed');
  }, []);

  // Handle floating action button press
  const handleFABPress = useCallback(() => {
    navigation.navigate('Favorites');
  }, [navigation]);

  // Render empty state
  const renderEmptyState = useCallback(() => {
    if (loading) return null;
    
    if (error) {
      return (
        <EmptyState
          title="Something went wrong"
          message="Failed to load products. Please check your connection and try again."
          icon="error"
          actionText="Try Again"
          onAction={handleRefresh}
          showAction={true}
        />
      );
    }

    if (searchQuery && filteredProducts.length === 0) {
      return (
        <EmptyState
          title="No products found"
          message={`No products match your search for "${searchQuery}". Try adjusting your search terms.`}
          icon="search"
          actionText="Clear Search"
          onAction={() => handleSearch('')}
          showAction={true}
        />
      );
    }

    if (filteredProducts.length === 0) {
      return (
        <EmptyState
          title="No products available"
          message="There are no products available at the moment. Please check back later."
          icon="empty"
        />
      );
    }

    return null;
  }, [loading, error, searchQuery, filteredProducts.length, handleRefresh, handleSearch]);

  // Loading state
  if (loading && filteredProducts.length === 0) {
    return (
      <SafeAreaView style={[
        styles.container,
        { backgroundColor: themeColors.background }
      ]}>
        <StatusBar 
          barStyle={isDark ? 'light-content' : 'dark-content'}
          backgroundColor={themeColors.surface}
        />
        <LoadingSpinner text="Loading products..." />
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={[
      styles.container,
      { backgroundColor: themeColors.background }
    ]}>
      <StatusBar 
        barStyle={isDark ? 'light-content' : 'dark-content'}
        backgroundColor={themeColors.surface}
      />
      
      {/* Custom Header */}
      <AppHeader
        title="MyShop"
        subtitle="Discover amazing products"
        showFavoritesBadge={true}
        favoritesCount={favorites.length}
        onFavoritesPress={handleFavoritesPress}
        onNotificationPress={handleNotificationsPress}
        showNotifications={true}
      />

      {/* Search Bar */}
      <SearchBar
        onSearch={handleSearch}
        placeholder="Search products..."
        initialValue={searchQuery}
        debounceMs={300}
      />

      {/* Category Filter */}
      <CategoryFilter
        onCategorySelect={handleCategorySelect}
        selectedCategory={selectedCategory}
      />

      {/* Products Grid */}
      <ProductGrid
        products={filteredProducts}
        onFavoriteToggle={handleFavoriteToggle}
        isFavorited={isFavorited}
        onRefresh={handleRefresh}
        refreshing={loading}
        ListEmptyComponent={renderEmptyState}
        testID="products-grid"
      />

      {/* Floating Action Button */}
      <FloatingActionButton
        icon="heart"
        onPress={handleFABPress}
        label="Favorites"
        size="medium"
        position="bottom-right"
        color={themeColors.primary}
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});
