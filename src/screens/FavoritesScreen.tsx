import React, { useCallback, useMemo } from 'react';
import {
  View,
  FlatList,
  StyleSheet,
  Dimensions,
  RefreshControl,
  Alert,
  Text,
  TouchableOpacity,
  SafeAreaView,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useTranslation } from 'react-i18next';
import { useTheme } from '../hooks';
import { useLanguage } from '../hooks';
import { useFavorites } from '../hooks/useFavorites';
import { Product } from '../types';
import { colors, spacing, typography } from '../styles';
import { getGridColumns, getGridSpacing } from '../utils/helpers';
import { ProductCard } from '../components/ProductCard';
import { LoadingSpinner } from '../components/LoadingSpinner';
import { EmptyState } from '../components/EmptyState';
import { CustomAppBar } from '../components/CustomAppBar';

const { width: screenWidth } = Dimensions.get('window');

export const FavoritesScreen: React.FC = () => {
  const { t } = useTranslation();
  const navigation = useNavigation<any>();
  const { colors: themeColors, isDark } = useTheme();
  const { isRTL } = useLanguage();
  
  const {
    favorites,
    loading,
    error,
    removeFromFavorites,
    isFavorited,
    refreshFavorites,
    clearFavorites,
  } = useFavorites();

  // Calculate grid layout based on screen width
  const numColumns = useMemo(() => getGridColumns(screenWidth), [screenWidth]);
  const gridSpacing = useMemo(() => getGridSpacing(screenWidth), [screenWidth]);

  // Handle favorite toggle
  const handleFavoriteToggle = useCallback((product: Product) => {
    if (isFavorited(product.id)) {
      removeFromFavorites(product.id);
    }
  }, [isFavorited, removeFromFavorites]);

  // Handle refresh
  const handleRefresh = useCallback(async () => {
    try {
      await refreshFavorites();
    } catch (error) {
      Alert.alert(t('errors.error'), t('errors.failedToRefresh'));
    }
  }, [refreshFavorites, t]);

  // Handle clear all favorites
  const handleClearAll = useCallback(() => {
    Alert.alert(
      t('favorites.clearAllTitle'),
      t('favorites.clearAllMessage'),
      [
        { text: t('favorites.cancel'), style: 'cancel' },
        {
          text: t('favorites.clearAll'),
          style: 'destructive',
          onPress: async () => {
            try {
              await clearFavorites();
              Alert.alert(t('favorites.success'), t('favorites.allCleared'));
            } catch (error) {
              Alert.alert(t('errors.error'), t('errors.failedToClear'));
            }
          },
        },
      ]
    );
  }, [clearFavorites, t]);

  // Handle product press
  const handleProductPress = useCallback((product: Product) => {
    navigation.navigate('ProductDetails', { productId: product.id });
  }, [navigation]);

  // Render product item
  const renderProductItem = useCallback(({ item }: { item: Product }) => (
    <ProductCard
      product={item}
      onFavoriteToggle={handleFavoriteToggle}
      isFavorited={isFavorited(item.id)}
      showFavoriteButton={true}
    />
  ), [handleFavoriteToggle, isFavorited]);

  // Render empty state
  const renderEmptyState = useCallback(() => {
    if (loading) return null;
    
    if (error) {
      return (
        <EmptyState
          title={t('errors.general')}
          message={t('errors.failedToLoadFavorites')}
          icon="error"
          actionText={t('errors.retry')}
          onAction={handleRefresh}
          showAction={true}
        />
      );
    }

    if (favorites.length === 0) {
      return (
        <EmptyState
          title={t('favorites.empty')}
          message={t('favorites.startAdding')}
          icon="empty"
          actionText={t('favorites.browseProducts')}
          onAction={() => navigation.navigate('MainTabs', { screen: 'List' })}
          showAction={true}
        />
      );
    }

    return null;
  }, [loading, error, favorites.length, handleRefresh, navigation, t]);

  // Loading state
  if (loading && favorites.length === 0) {
    return (
      <SafeAreaView style={[
        styles.container,
        { backgroundColor: isDark ? themeColors.background : themeColors.background }
      ]}>
        <LoadingSpinner text={t('loading.loadingFavorites')} />
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={[
      styles.container,
      { backgroundColor: isDark ? themeColors.background : themeColors.background }
    ]}>
      {/* Custom App Bar */}
      <CustomAppBar
        screenName="Favorites"
        onFavoritesPress={() => navigation.navigate('List')}
        onNotificationPress={() => console.log('Notifications pressed')}
      />

      {/* Header with Clear All button */}
      {favorites.length > 0 && (
        <View style={styles.header}>
          <Text
            style={[
              styles.favoritesCount,
              { color: isDark ? themeColors.textSecondary : themeColors.textSecondary },
              { textAlign: isRTL ? 'right' : 'left' }
            ]}
          >
            {favorites.length} {favorites.length === 1 ? t('common.favorite') : t('common.favorites')}
          </Text>
          <TouchableOpacity
            style={[
              styles.clearAllButton,
              {
                backgroundColor: isDark ? themeColors.error : themeColors.error,
                borderColor: isDark ? themeColors.error : themeColors.error,
              },
            ]}
            onPress={handleClearAll}
            accessible={true}
            accessibilityLabel={t('accessibility.clearAllFavorites')}
            accessibilityRole="button"
            testID="clear-all-favorites-button"
          >
            <Text style={[styles.clearAllButtonText, { color: themeColors.surface }]}>
              {t('favorites.clearAll')}
            </Text>
          </TouchableOpacity>
        </View>
      )}

      {/* Favorites Grid */}
      <FlatList
        data={favorites}
        renderItem={renderProductItem}
        keyExtractor={(item) => item.id}
        numColumns={numColumns}
        columnWrapperStyle={numColumns > 1 ? [
          styles.row,
          { marginHorizontal: -gridSpacing / 2 }
        ] : undefined}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl
            refreshing={loading}
            onRefresh={handleRefresh}
            colors={[themeColors.primary]}
            tintColor={themeColors.primary}
          />
        }
        ListEmptyComponent={renderEmptyState}
        getItemLayout={(data, index) => ({
          length: 280, // Approximate item height
          offset: 280 * Math.floor(index / numColumns),
          index,
        })}
        removeClippedSubviews={true}
        maxToRenderPerBatch={10}
        windowSize={10}
        initialNumToRender={numColumns * 2}
        accessible={true}
        accessibilityLabel="Favorites list"
        testID="favorites-list"
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    borderBottomColor: 'rgba(0, 0, 0, 0.1)',
  },
  favoritesCount: {
    fontSize: typography.body.fontSize,
    fontWeight: '500',
  },
  clearAllButton: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: spacing.sm,
    borderWidth: 1,
  },
  clearAllButtonText: {
    fontSize: typography.buttonSmall.fontSize,
    fontWeight: '600',
    lineHeight: typography.buttonSmall.lineHeight,
  },
  listContent: {
    paddingHorizontal: spacing.md,
    paddingBottom: spacing.xl,
  },
  row: {
    justifyContent: 'space-between',
    marginBottom: spacing.md,
  },
});
