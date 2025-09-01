import React from 'react';
import { View, TouchableOpacity, StyleSheet, Animated } from 'react-native';
import { useTranslation } from 'react-i18next';
import { useTheme } from '../hooks';
import { useLanguage } from '../hooks';
import { spacing, borderRadius, shadows } from '../styles';
import { SimpleIcon } from './SimpleIcons';

interface ThemeToggleProps {
  size?: 'small' | 'medium' | 'large';
  showLabel?: boolean;
}

export const ThemeToggle: React.FC<ThemeToggleProps> = ({
  size = 'medium',
  showLabel = false,
}) => {
  const { t } = useTranslation();
  const { colors: themeColors, isDark, toggleTheme } = useTheme();
  const { isRTL } = useLanguage();

  const getSize = () => {
    switch (size) {
      case 'small':
        return { container: 40, icon: 16 };
      case 'large':
        return { container: 56, icon: 24 };
      default:
        return { container: 48, icon: 20 };
    }
  };

  const { container: containerSize, icon: iconSize } = getSize();

  const handlePress = () => {
    toggleTheme();
  };

  return (
    <TouchableOpacity
      style={[
        styles.container,
        {
          width: containerSize,
          height: containerSize,
          backgroundColor: themeColors.surface,
          borderColor: themeColors.border,
          shadowColor: themeColors.shadow,
        },
        isDark ? shadows.dark.small : shadows.light.small,
      ]}
      onPress={handlePress}
      accessible={true}
      accessibilityLabel={t('accessibility.themeToggle')}
      accessibilityRole="button"
      testID="theme-toggle"
      activeOpacity={0.8}
    >
      <View style={[
        styles.iconContainer,
        { 
          transform: [{ scaleX: isRTL ? -1 : 1 }] // Flip horizontally for RTL
        }
      ]}>
        {isDark ? (
          <SimpleIcon 
            name="sun"
            size={iconSize} 
            color={themeColors.warning} 
          />
        ) : (
          <SimpleIcon 
            name="moon"
            size={iconSize} 
            color={themeColors.secondary} 
          />
        )}
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    borderRadius: borderRadius.round,
    borderWidth: 2,
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 4,
  },
  iconContainer: {
    alignItems: 'center',
    justifyContent: 'center',
  },
});
