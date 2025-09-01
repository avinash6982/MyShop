import React from 'react';
import { View, TouchableOpacity, StyleSheet, Animated, Text } from 'react-native';
import { useTheme } from '../hooks';
import { useLanguage } from '../hooks';
import { spacing, borderRadius, shadows, typography } from '../styles';
import { SimpleIcon } from './SimpleIcons';

interface FloatingActionButtonProps {
  icon?: 'plus' | 'cart' | 'heart' | 'custom';
  customIcon?: React.ReactNode;
  onPress: () => void;
  label?: string;
  size?: 'small' | 'medium' | 'large';
  position?: 'bottom-right' | 'bottom-left' | 'top-right' | 'top-left';
  color?: string;
}

export const FloatingActionButton: React.FC<FloatingActionButtonProps> = ({
  icon = 'plus',
  customIcon,
  onPress,
  label,
  size = 'medium',
  position = 'bottom-right',
  color,
}) => {
  const { colors: themeColors, isDark } = useTheme();

  const getSize = () => {
    switch (size) {
      case 'small':
        return { container: 48, icon: 20 };
      case 'large':
        return { container: 64, icon: 28 };
      default:
        return { container: 56, icon: 24 };
    }
  };

  const getPosition = () => {
    const { isRTL } = useLanguage();
    
    switch (position) {
      case 'bottom-left':
        return { bottom: spacing.xl, left: spacing.xl };
      case 'top-right':
        return { top: spacing.xl, right: spacing.xl };
      case 'top-left':
        return { top: spacing.xl, left: spacing.xl };
      default:
        // For bottom-right, flip to bottom-left in RTL
        return isRTL 
          ? { bottom: spacing.xl, left: spacing.xl }
          : { bottom: spacing.xl, right: spacing.xl };
    }
  };

  const { container: containerSize, icon: iconSize } = getSize();
  const positionStyle = getPosition();
  const buttonColor = color || themeColors.primary;

  const getIcon = () => {
    if (customIcon) return customIcon;
    
    switch (icon) {
      case 'cart':
        return <SimpleIcon name="cart" size={iconSize} color="#FFFFFF" />;
      case 'heart':
        return <SimpleIcon name="heart" size={iconSize} color="#FFFFFF" />;
      default:
        return <SimpleIcon name="plus" size={iconSize} color="#FFFFFF" />;
    }
  };

  return (
    <View style={[styles.container, positionStyle]}>
      <TouchableOpacity
        style={[
          styles.button,
          {
            width: containerSize,
            height: containerSize,
            backgroundColor: buttonColor,
            shadowColor: themeColors.shadow,
          },
          isDark ? shadows.dark.medium : shadows.light.medium,
        ]}
        onPress={onPress}
        accessible={true}
        accessibilityLabel={label || `Floating action button`}
        accessibilityRole="button"
        testID="floating-action-button"
        activeOpacity={0.8}
      >
        {getIcon()}
      </TouchableOpacity>
      
      {label && (
        <Text style={[
          styles.label,
          { color: themeColors.textSecondary }
        ]}>
          {label}
        </Text>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    alignItems: 'center',
    zIndex: 1000,
  },
  button: {
    borderRadius: borderRadius.round,
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 8,
  },
  label: {
    fontSize: typography.caption.fontSize,
    fontWeight: '500',
    marginTop: spacing.xs,
    textAlign: 'center',
  },
});
