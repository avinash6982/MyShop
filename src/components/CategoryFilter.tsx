import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { useTheme } from '../hooks';
import { useLanguage } from '../hooks';
import { spacing, typography, borderRadius, shadows } from '../styles';
import { SimpleIcon } from './SimpleIcons';

interface Category {
  id: string;
  name: string;
  iconName: string;
  color: string;
}

interface CategoryFilterProps {
  onCategorySelect: (categoryId: string) => void;
  selectedCategory?: string;
}

const categories: Category[] = [
  { id: 'all', name: 'All', iconName: 'sparkles', color: '#007AFF' },
  { id: 'phones', name: 'Phones', iconName: 'phone', color: '#5856D6' },
  { id: 'computers', name: 'Computers', iconName: 'computer', color: '#34C759' },
  { id: 'cameras', name: 'Cameras', iconName: 'camera', color: '#FF9500' },
  { id: 'audio', name: 'Audio', iconName: 'speaker', color: '#FF3B30' },
  { id: 'gaming', name: 'Gaming', iconName: 'gaming', color: '#AF52DE' },
  { id: 'home', name: 'Home', iconName: 'homeIcon', color: '#FF2D92' },
  { id: 'health', name: 'Health', iconName: 'health', color: '#FF6B35' },
];

export const CategoryFilter: React.FC<CategoryFilterProps> = ({
  onCategorySelect,
  selectedCategory = 'all',
}) => {
  const { colors: themeColors, isDark } = useTheme();
  const { isRTL } = useLanguage();

  const handleCategoryPress = (categoryId: string) => {
    onCategorySelect(categoryId);
  };

  return (
    <View style={styles.container}>
      <Text style={[
        styles.title,
        { color: themeColors.text }
      ]}>
        Categories
      </Text>
      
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
                styles.categoryItem,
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
              accessibilityLabel={`${category.name} category`}
              accessibilityRole="button"
              testID={`category-${category.id}`}
              activeOpacity={0.8}
            >
              <View style={[
                styles.iconContainer,
                {
                  backgroundColor: isSelected 
                    ? '#FFFFFF' 
                    : category.color + '20',
                }
              ]}>
                <SimpleIcon 
                  name={category.iconName}
                  size={20} 
                  color={isSelected ? themeColors.primary : category.color} 
                />
              </View>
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
  title: {
    fontSize: typography.h3.fontSize,
    fontWeight: '600',
    marginBottom: spacing.md,
    paddingHorizontal: spacing.lg,
  },
  scrollView: {
    flexGrow: 0,
  },
  scrollContent: {
    paddingHorizontal: spacing.lg,
    paddingRight: spacing.xl,
  },
  categoryItem: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    marginRight: spacing.md,
    borderRadius: borderRadius.lg,
    borderWidth: 2,
    minWidth: 80,
    elevation: 2,
  },
  iconContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.xs,
  },
  categoryName: {
    fontSize: typography.caption.fontSize,
    fontWeight: '600',
    textAlign: 'center',
  },
});
