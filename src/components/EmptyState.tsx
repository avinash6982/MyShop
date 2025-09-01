import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useTranslation } from 'react-i18next';
import { useTheme } from '../hooks';
import { useLanguage } from '../hooks';
import { colors, spacing, typography, borderRadius, shadows } from '../styles';
import { SimpleIcon } from './SimpleIcons';

interface EmptyStateProps {
  title: string;
  message: string;
  icon?: 'error' | 'search' | 'empty' | 'loading';
  actionText?: string;
  onAction?: () => void;
  showAction?: boolean;
}

export const EmptyState: React.FC<EmptyStateProps> = ({
  title,
  message,
  icon = 'empty',
  actionText,
  onAction,
  showAction = false,
}) => {
  const { t } = useTranslation();
  const { colors: themeColors, isDark } = useTheme();
  const { isRTL } = useLanguage();

  // Use provided actionText or fallback to translation
  const displayActionText = actionText || t('common.tryAgain');

  const getIcon = () => {
    switch (icon) {
      case 'error':
        return <SimpleIcon name="error" size={64} color={themeColors.error} />;
      case 'search':
        return <SimpleIcon name="search" size={64} color={themeColors.warning} />;
      case 'loading':
        return <SimpleIcon name="refresh" size={64} color={themeColors.info} />;
      default:
        return <SimpleIcon name="shoppingBag" size={64} color={themeColors.secondary} />;
    }
  };

  const containerStyle = [
    styles.container,
    {
      backgroundColor: themeColors.background,
    },
  ];

  const titleStyle = [
    styles.title,
    {
      color: themeColors.text,
      textAlign: (isRTL ? 'right' : 'left') as 'left' | 'right',
    },
  ];

  const messageStyle = [
    styles.message,
    {
      color: themeColors.textSecondary,
      textAlign: (isRTL ? 'right' : 'left') as 'left' | 'right',
    },
  ];

  const actionButtonStyle = [
    styles.actionButton,
    {
      backgroundColor: themeColors.primary,
      borderColor: themeColors.primary,
      shadowColor: themeColors.shadow,
    },
    isDark ? shadows.dark.small : shadows.light.small,
  ];

  const actionButtonTextStyle = [
    styles.actionButtonText,
    {
      color: themeColors.surface,
    },
  ];

  return (
    <View style={containerStyle}>
      <View style={[
        styles.iconContainer,
        {
          backgroundColor: themeColors.surface,
          shadowColor: themeColors.shadow,
        },
        isDark ? shadows.dark.medium : shadows.light.medium,
      ]}>
        {getIcon()}
      </View>

      {/* Title */}
      <Text style={titleStyle}>{title}</Text>

      {/* Message */}
      <Text style={messageStyle}>{message}</Text>

      {/* Action Button */}
      {showAction && onAction && (
        <TouchableOpacity
          style={actionButtonStyle}
          onPress={onAction}
          accessible={true}
          accessibilityLabel={displayActionText}
          accessibilityRole="button"
          testID="empty-state-action-button"
          activeOpacity={0.8}
        >
          <Text style={actionButtonTextStyle}>{displayActionText}</Text>
        </TouchableOpacity>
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
    paddingHorizontal: spacing.xxl,
  },
  iconContainer: {
    width: 120,
    height: 120,
    borderRadius: 60,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.lg,
    elevation: 4,
  },
  title: {
    fontSize: typography.h3.fontSize,
    fontWeight: '700',
    marginBottom: spacing.md,
    textAlign: 'center',
    lineHeight: typography.h3.lineHeight,
  },
  message: {
    fontSize: typography.body.fontSize,
    textAlign: 'center',
    marginBottom: spacing.xl,
    lineHeight: typography.body.lineHeight,
    opacity: 0.8,
    maxWidth: 280,
  },
  actionButton: {
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    borderRadius: borderRadius.lg,
    borderWidth: 1,
    minWidth: 140,
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 2,
  },
  actionButtonText: {
    fontSize: typography.button.fontSize,
    fontWeight: '600',
    lineHeight: typography.button.lineHeight,
  },
});
