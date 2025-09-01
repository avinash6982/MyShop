import React from 'react';
import { View, StyleSheet, Dimensions } from 'react-native';
import { useTheme } from '../hooks';
import { useLanguage } from '../hooks';
import { spacing } from '../styles';
import { getGridColumns, getGridSpacing } from '../utils/helpers';
import { ProductSkeleton } from './ProductSkeleton.web';

const { width: screenWidth } = Dimensions.get('window');

interface ProductGridSkeletonProps {
  count?: number;
  testID?: string;
}

export const ProductGridSkeleton: React.FC<ProductGridSkeletonProps> = ({ 
  count = 6, 
  testID = 'product-grid-skeleton' 
}) => {
  const { colors: themeColors } = useTheme();
  const { isRTL } = useLanguage();

  // Calculate grid layout based on screen width (same as ProductGrid)
  const numColumns = getGridColumns(screenWidth);
  const gridSpacing = getGridSpacing(screenWidth);

  // Generate skeleton items
  const skeletonItems = Array.from({ length: count }, (_, index) => (
    <ProductSkeleton key={`skeleton-${index}`} index={index} />
  ));

  // Render skeleton rows
  const renderSkeletonRows = () => {
    const rows = [];
    for (let i = 0; i < skeletonItems.length; i += numColumns) {
      const rowItems = skeletonItems.slice(i, i + numColumns);
      rows.push(
        <View
          key={`skeleton-row-${i}`}
          style={[
            styles.row,
            { marginHorizontal: -gridSpacing / 2 }
          ]}
        >
          {rowItems}
        </View>
      );
    }
    return rows;
  };

  return (
    <View 
      style={[styles.container, { backgroundColor: themeColors.background }]}
      testID={testID}
    >
      {renderSkeletonRows()}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: spacing.md,
    paddingBottom: spacing.xl,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: spacing.md,
  },
});
