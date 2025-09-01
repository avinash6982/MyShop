import React from 'react';
import { View, FlatList, StyleSheet, Dimensions, RefreshControl } from 'react-native';
import { useTheme } from '../hooks';
import { useLanguage } from '../hooks';
import { Product } from '../types';
import { spacing, shadows } from '../styles';
import { getGridColumns, getGridSpacing } from '../utils/helpers';
import { ProductCard } from './ProductCard.web';
import { ProductGridSkeleton } from './ProductGridSkeleton.web';

const { width: screenWidth } = Dimensions.get('window');

interface ProductGridProps {
  products: Product[];
  onFavoriteToggle: (product: Product) => void;
  isFavorited: (productId: string) => boolean;
  onRefresh?: () => void;
  refreshing?: boolean;
  onEndReached?: () => void;
  onEndReachedThreshold?: number;
  ListEmptyComponent?: React.ComponentType<any> | React.ReactElement | null;
  testID?: string;
  onProductPress?: (product: Product) => void;
}

export const ProductGrid: React.FC<ProductGridProps> = ({
  products,
  onFavoriteToggle,
  isFavorited,
  onRefresh,
  refreshing = false,
  onEndReached,
  onEndReachedThreshold = 0.5,
  ListEmptyComponent,
  testID = 'product-grid',
  onProductPress,
}) => {
  const { colors: themeColors, isDark } = useTheme();
  const { isRTL } = useLanguage();

  // Calculate grid layout based on screen width
  const numColumns = getGridColumns(screenWidth);
  const gridSpacing = getGridSpacing(screenWidth);

  // Render product item
  const renderProductItem = ({ item }: { item: Product }) => (
    <ProductCard
      product={item}
      onFavoriteToggle={onFavoriteToggle}
      isFavorited={isFavorited(item.id)}
      showFavoriteButton={true}
      onPress={onProductPress}
    />
  );

  // Show skeleton during refresh if no products
  if (refreshing && products.length === 0) {
    return <ProductGridSkeleton count={6} testID="refresh-skeleton" />;
  }

  // Get item layout for performance optimization
  const getItemLayout = (data: ArrayLike<Product> | null | undefined, index: number) => ({
    length: 320, // Product card height
    offset: 320 * Math.floor(index / numColumns),
    index,
  });

  return (
    <FlatList
      data={products}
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
        onRefresh ? (
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            colors={[themeColors.primary]}
            tintColor={themeColors.primary}
          />
        ) : undefined
      }
      ListEmptyComponent={ListEmptyComponent}
      getItemLayout={getItemLayout}
      removeClippedSubviews={true}
      maxToRenderPerBatch={10}
      windowSize={10}
      initialNumToRender={numColumns * 2}
      onEndReached={onEndReached}
      onEndReachedThreshold={onEndReachedThreshold}
      accessible={true}
      accessibilityLabel="Products grid"
      testID={testID}
      // Performance optimizations
      updateCellsBatchingPeriod={50}
      disableVirtualization={false}
    />
  );
};

const styles = StyleSheet.create({
  row: {
    justifyContent: 'space-between',
  },
  listContent: {
    paddingHorizontal: spacing.md,
    paddingBottom: spacing.xl,
  },
});
