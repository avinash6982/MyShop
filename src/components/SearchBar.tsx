import React, { useState, useCallback, useEffect } from 'react';
import {
  View,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Dimensions,
  Text,
} from 'react-native';
import { useTheme } from '../hooks';
import { useLanguage } from '../hooks';
import { colors, spacing, borderRadius, shadows, typography } from '../styles';
import { debounce } from '../utils/helpers';
import { rtlStyle } from '../utils/rtl';
import { SimpleIcon } from './SimpleIcons';

interface SearchBarProps {
  onSearch: (query: string) => void;
  placeholder?: string;
  initialValue?: string;
  debounceMs?: number;
}

const { width: screenWidth } = Dimensions.get('window');
const isMobile = screenWidth < 768;

export const SearchBar: React.FC<SearchBarProps> = ({
  onSearch,
  placeholder = 'Search products...',
  initialValue = '',
  debounceMs = 300,
}) => {
  const [searchQuery, setSearchQuery] = useState(initialValue);
  const [isFocused, setIsFocused] = useState(false);
  const { colors: themeColors, isDark } = useTheme();
  const { isRTL } = useLanguage();

  // Debounced search function
  const debouncedSearch = useCallback(
    debounce((query: string) => {
      onSearch(query);
    }, debounceMs),
    [onSearch, debounceMs]
  );

  // Handle search input changes
  const handleSearchChange = (text: string) => {
    setSearchQuery(text);
    debouncedSearch(text);
  };

  // Clear search
  const handleClear = () => {
    setSearchQuery('');
    onSearch('');
  };

  // Update search when initialValue changes
  useEffect(() => {
    setSearchQuery(initialValue);
  }, [initialValue]);

  const containerStyle = [
    styles.container,
    {
      backgroundColor: themeColors.surface,
      borderColor: isFocused ? themeColors.primary : themeColors.border,
      shadowColor: themeColors.shadow,
    },
    isFocused 
      ? (isDark ? shadows.dark.medium : shadows.light.medium)
      : (isDark ? shadows.dark.small : shadows.light.small),
  ];

  const inputStyle = [
    styles.input,
    {
      color: themeColors.text,
      textAlign: (isRTL ? 'right' : 'left') as 'left' | 'right',
    },
  ];

  const placeholderTextColor = themeColors.textSecondary;

  return (
    <View style={styles.wrapper}>
      {/* Search Icon */}
      <View style={[
        styles.searchIcon,
        rtlStyle.marginHorizontal(0, spacing.sm)
      ]}>
        <SimpleIcon 
          name="search"
          size={20} 
          color={isFocused ? themeColors.primary : themeColors.textSecondary} 
        />
      </View>

      {/* Search Input */}
      <TextInput
        style={inputStyle}
        value={searchQuery}
        onChangeText={handleSearchChange}
        onFocus={() => setIsFocused(true)}
        onBlur={() => setIsFocused(false)}
        placeholder={placeholder}
        placeholderTextColor={placeholderTextColor}
        returnKeyType="search"
        autoCapitalize="none"
        autoCorrect={false}
        accessible={true}
        accessibilityLabel="Search products"
        accessibilityRole="search"
        testID="search-input"
      />

      {/* Clear Button */}
      {searchQuery.length > 0 && (
        <TouchableOpacity
          style={[
            styles.clearButton,
            rtlStyle.marginHorizontal(spacing.sm, 0)
          ]}
          onPress={handleClear}
          accessible={true}
          accessibilityLabel="Clear search"
          accessibilityRole="button"
          testID="search-clear-button"
        >
          <SimpleIcon 
            name="close"
            size={18} 
            color={themeColors.textSecondary} 
          />
        </TouchableOpacity>
      )}

      {/* Search Button */}
      <TouchableOpacity
        style={[
          styles.searchButton,
          { backgroundColor: themeColors.primary }
        ]}
        onPress={() => onSearch(searchQuery)}
        accessible={true}
        accessibilityLabel="Search"
        accessibilityRole="button"
        testID="search-button"
      >
        <Text style={styles.searchButtonText}>Search</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  wrapper: {
    marginHorizontal: spacing.md,
    marginVertical: spacing.sm,
  },
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 2,
    borderRadius: borderRadius.xl,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    elevation: 2,
    minHeight: isMobile ? 52 : 56,
  },
  searchIcon: {
    alignItems: 'center',
    justifyContent: 'center',
    width: 24,
  },
  input: {
    flex: 1,
    fontSize: typography.body.fontSize,
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.sm,
    borderWidth: 0,
    backgroundColor: 'transparent',
    minHeight: 24,
  },
  clearButton: {
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'transparent',
    marginRight: spacing.sm,
  },
  searchButton: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: borderRadius.lg,
    elevation: 2,
  },
  searchButtonText: {
    color: '#FFFFFF',
    fontSize: typography.button.fontSize,
    fontWeight: '600',
  },
});
