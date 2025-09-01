import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { useTheme } from '../hooks';
import { useLanguage } from '../hooks';
import { spacing, typography, borderRadius, shadows } from '../styles';
import { SimpleIcon } from './SimpleIcons';
import { Category } from '../types';
import { getCategoriesWithCounts } from '../utils/api';

interface CategoryFilterProps {
  onCategorySelect: (categoryId: string) => void;
  selectedCategory?: string;
  products: any[]; // Products array to calculate category counts
}

export const CategoryFilter: React.FC<CategoryFilterProps> = ({
  onCategorySelect,
  selectedCategory = 'all',
  products,
}) => {
  const { colors: themeColors, isDark } = useTheme();
  const { isRTL } = useLanguage();
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);

  // Generate categories from actual product data
  useEffect(() => {
    if (products.length > 0) {
      const generatedCategories = getCategoriesWithCounts(products);
      setCategories(generatedCategories);
      setLoading(false);
    }
  }, [products]);

  const handleCategoryPress = (categoryId: string) => {
    onCategorySelect(categoryId);
  };

  if (loading) {
    return (
      <View style={styles.container}>
        <View style={styles.loadingContainer}>
          <Text style={[styles.loadingText, { color: themeColors.textSecondary }]}>
            Loading categories...
          </Text>
        </View>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
        style={styles.scrollView}
      >
        {(isRTL ? [...categories].reverse() : categories).map((category) => {
          const isSelected = selectedCategory === category.id;
          
          return (
            <TouchableOpacity
              key={category.id}
              style={[
                styles.categoryChip,
                {
                  backgroundColor: isSelected 
                    ? themeColors.primary 
                    : themeColors.surface,
                  borderColor: isSelected 
                    ? themeColors.primary 
                    : themeColors.border,
                  shadowColor: themeColors.shadow,
                },
                isSelected 
                  ? (isDark ? shadows.dark.small : shadows.light.small)
                  : {},
              ]}
              onPress={() => handleCategoryPress(category.id)}
              accessible={true}
              accessibilityLabel={`${category.name} category with ${category.count} products`}
              accessibilityRole="button"
              testID={`category-${category.id}`}
              activeOpacity={0.7}
            >
              <View style={styles.chipContent}>
                <SimpleIcon 
                  name={category.iconName}
                  size={14} 
                  color={isSelected ? '#FFFFFF' : category.color} 
                />
                <Text style={[
                  styles.categoryName,
                  {
                    color: isSelected 
                      ? '#FFFFFF' 
                      : themeColors.text,
                  }
                ]}>
                  {category.name}
                </Text>
                <View style={[
                  styles.countBadge,
                  {
                    backgroundColor: isSelected 
                      ? '#FFFFFF' 
                      : themeColors.primary + '20',
                  }
                ]}>
                  <Text style={[
                    styles.countText,
                    {
                      color: isSelected 
                        ? themeColors.primary 
                        : themeColors.primary,
                    }
                  ]}>
                    {category.count}
                  </Text>
                </View>
              </View>
            </TouchableOpacity>
          );
        })}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginVertical: spacing.sm,
  },
  loadingContainer: {
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.sm,
  },
  loadingText: {
    fontSize: typography.body.fontSize,
    textAlign: 'center',
  },
  scrollView: {
    flexGrow: 0,
  },
  scrollContent: {
    paddingHorizontal: spacing.lg,
    paddingRight: spacing.xl,
  },
  categoryChip: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    marginRight: spacing.sm,
    borderRadius: borderRadius.round,
    borderWidth: 1,
    elevation: 1,
  },
  chipContent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  categoryName: {
    fontSize: typography.caption.fontSize,
    fontWeight: '500',
    marginLeft: spacing.xs,
    marginRight: spacing.xs,
  },
  countBadge: {
    paddingHorizontal: spacing.xs,
    paddingVertical: 2,
    borderRadius: borderRadius.sm,
    minWidth: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  countText: {
    fontSize: typography.captionSmall.fontSize,
    fontWeight: '600',
  },
});
