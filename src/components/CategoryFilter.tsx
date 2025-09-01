import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { useTranslation } from 'react-i18next';
import { useTheme } from '../hooks';
import { useLanguage } from '../hooks';
import { spacing, typography, borderRadius, shadows } from '../styles';
import { rtlStyle } from '../utils/rtl';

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
  const { t } = useTranslation();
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
            {t('categories.loading')}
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
        contentContainerStyle={[
          styles.scrollContent,
          { 
            paddingHorizontal: spacing.lg,
            alignItems: 'center',
            flexDirection: isRTL ? 'row-reverse' : 'row'
          }
        ]}
        style={styles.scrollView}
        directionalLockEnabled={true}
      >
        {(isRTL ? [...categories].reverse() : categories).map((category, index) => {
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
                  marginHorizontal: spacing.xs,
                  marginVertical: spacing.xs,
                },
                isSelected 
                  ? (isDark ? shadows.dark.small : shadows.light.small)
                  : {},
              ]}
              onPress={() => handleCategoryPress(category.id)}
              accessible={true}
              accessibilityLabel={t('accessibility.categoryChip', { name: category.name, count: category.count })}
              accessibilityRole="button"
              testID={`category-${category.id}`}
              activeOpacity={0.7}
            >
              <View style={[
                styles.chipContent,
                { flexDirection: isRTL ? 'row-reverse' : 'row' }
              ]}>
                <Text style={[
                  styles.categoryName,
                  {
                    color: isSelected 
                      ? '#FFFFFF' 
                      : themeColors.text,
                  }
                ]}
                numberOfLines={1}
                ellipsizeMode="tail">
                  {category.name}
                </Text>
                <View style={[
                  styles.countBadge,
                  {
                    backgroundColor: isSelected 
                      ? '#FFFFFF' 
                      : themeColors.primary + '20',
                    marginLeft: spacing.xs,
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
    alignItems: 'center',
  },
  categoryChip: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: borderRadius.round,
    borderWidth: 1,
    elevation: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  chipContent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    flexWrap: 'nowrap',
    paddingHorizontal: spacing.xs,
  },
  categoryName: {
    fontSize: typography.caption.fontSize,
    fontWeight: '500',
    textAlign: 'center',
    flexShrink: 1,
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
