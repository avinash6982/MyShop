import React, { useState, useCallback, useEffect } from 'react';
import {
  View,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Dimensions,
} from 'react-native';
import { useTheme } from '../hooks';
import { useLanguage } from '../hooks';
import { colors, spacing, borderRadius, typography } from '../styles';
import { debounce } from '../utils/helpers';
import { rtlStyle } from '../utils/rtl';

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
      backgroundColor: isDark ? themeColors.surface : themeColors.surface,
      borderColor: isDark ? themeColors.border : themeColors.border,
    },
  ];

  const inputStyle = [
    styles.input,
    {
      color: isDark ? themeColors.text : themeColors.text,
      backgroundColor: isDark ? themeColors.background : themeColors.background,
      borderColor: isDark ? themeColors.border : themeColors.border,
    },
    { textAlign: isRTL ? 'right' : 'left' },
  ];

  const placeholderTextColor = isDark ? themeColors.textSecondary : themeColors.textSecondary;

  return (
    <View style={containerStyle}>
      {/* Search Icon */}
      <View style={[
        styles.searchIcon,
        { marginRight: isRTL ? 0 : spacing.sm, marginLeft: isRTL ? spacing.sm : 0 }
      ]}>
        <Text style={[styles.searchIconText, { color: themeColors.textSecondary }]}>
          🔍
        </Text>
      </View>

      {/* Search Input */}
      <TextInput
        style={inputStyle}
        value={searchQuery}
        onChangeText={handleSearchChange}
        placeholder={placeholder}
        placeholderTextColor={placeholderTextColor}
        returnKeyType="search"
        clearButtonMode="while-editing"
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
            { marginLeft: isRTL ? 0 : spacing.sm, marginRight: isRTL ? spacing.sm : 0 }
          ]}
          onPress={handleClear}
          accessible={true}
          accessibilityLabel="Clear search"
          accessibilityRole="button"
          testID="clear-search-button"
        >
          <Text style={[styles.clearButtonText, { color: themeColors.textSecondary }]}>
            ✕
          </Text>
        </TouchableOpacity>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderRadius: borderRadius.lg,
    paddingHorizontal: spacing.sm,
    marginHorizontal: spacing.md,
    marginVertical: spacing.sm,
    elevation: 1,
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  searchIcon: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  searchIconText: {
    fontSize: 18,
  },
  input: {
    flex: 1,
    height: isMobile ? 44 : 48,
    fontSize: typography.body.fontSize,
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.sm,
    borderWidth: 0,
    backgroundColor: 'transparent',
  },
  clearButton: {
    width: 24,
    height: 24,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'transparent',
  },
  clearButtonText: {
    fontSize: 16,
    fontWeight: '600',
  },
});
