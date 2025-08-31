import React from 'react';
import { View, Text, StyleSheet, ActivityIndicator } from 'react-native';
import { useTheme } from '../hooks';
import { colors, spacing, typography } from '../styles';

interface LoadingSpinnerProps {
  size?: 'small' | 'large';
  color?: string;
  text?: string;
  showText?: boolean;
}

export const LoadingSpinner: React.FC<LoadingSpinnerProps> = ({
  size = 'large',
  color,
  text = 'Loading...',
  showText = true,
}) => {
  const { colors: themeColors, isDark } = useTheme();
  
  const spinnerColor = color || themeColors.primary;
  const textColor = isDark ? themeColors.textSecondary : themeColors.textSecondary;

  return (
    <View style={styles.container}>
      <ActivityIndicator
        size={size}
        color={spinnerColor}
        accessible={true}
        accessibilityLabel="Loading indicator"
        testID="loading-spinner"
      />
      {showText && (
        <Text style={[styles.text, { color: textColor }]}>
          {text}
        </Text>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: spacing.xl,
  },
  text: {
    marginTop: spacing.md,
    fontSize: typography.bodySmall.fontSize,
    textAlign: 'center',
    opacity: 0.8,
  },
});
