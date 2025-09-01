import React from 'react';
import { View, Text, StyleSheet, ActivityIndicator } from 'react-native';
import { useTranslation } from 'react-i18next';
import { useTheme } from '../hooks';
import { colors, spacing, typography, shadows } from '../styles';
import { SimpleIcon } from './SimpleIcons';

interface LoadingSpinnerProps {
  size?: 'small' | 'large';
  color?: string;
  text?: string;
  showText?: boolean;
}

export const LoadingSpinner: React.FC<LoadingSpinnerProps> = ({
  size = 'large',
  color,
  text,
  showText = true,
}) => {
  const { t } = useTranslation();
  const { colors: themeColors, isDark } = useTheme();
  
  const spinnerColor = color || themeColors.primary;
  const textColor = themeColors.textSecondary;
  
  // Use provided text or fallback to translation
  const displayText = text || t('loading.loading');

  return (
    <View style={styles.container}>
      <View style={[
        styles.spinnerContainer,
        {
          backgroundColor: themeColors.surface,
          shadowColor: themeColors.shadow,
        },
        isDark ? shadows.dark.medium : shadows.light.medium,
      ]}> 
        <ActivityIndicator
          size={size}
          color={spinnerColor}
          accessible={true}
          accessibilityLabel={t('loading.loadingIndicator')}
          testID="loading-spinner"
          style={styles.spinner}
        />
      </View>
      
      {showText && (
        <Text style={[styles.text, { color: textColor }]}>
          {displayText}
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
  spinnerContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    padding: spacing.xl,
    borderRadius: 20,
    elevation: 4,
    minWidth: 120,
    minHeight: 120,
  },
  iconContainer: {
    marginBottom: spacing.md,
    opacity: 0.8,
  },
  spinner: {
    marginTop: spacing.sm,
  },
  text: {
    marginTop: spacing.lg,
    fontSize: typography.body.fontSize,
    textAlign: 'center',
    opacity: 0.8,
    fontWeight: '500',
  },
});
