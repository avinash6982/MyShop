import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useTheme } from '../hooks';
import { useLanguage } from '../hooks';
import { colors, spacing, typography, borderRadius } from '../styles';

interface EmptyStateProps {
  title: string;
  message: string;
  icon?: string;
  actionText?: string;
  onAction?: () => void;
  showAction?: boolean;
}

export const EmptyState: React.FC<EmptyStateProps> = ({
  title,
  message,
  icon = '📦',
  actionText = 'Try Again',
  onAction,
  showAction = false,
}) => {
  const { colors: themeColors, isDark } = useTheme();
  const { isRTL } = useLanguage();

  const containerStyle = [
    styles.container,
    {
      backgroundColor: isDark ? themeColors.background : themeColors.background,
    },
  ];

  const titleStyle = [
    styles.title,
    {
      color: isDark ? themeColors.text : themeColors.text,
      textAlign: isRTL ? 'right' : 'left',
    },
  ];

  const messageStyle = [
    styles.message,
    {
      color: isDark ? themeColors.textSecondary : themeColors.textSecondary,
      textAlign: isRTL ? 'right' : 'left',
    },
  ];

  const actionButtonStyle = [
    styles.actionButton,
    {
      backgroundColor: themeColors.primary,
      borderColor: themeColors.primary,
    },
  ];

  const actionButtonTextStyle = [
    styles.actionButtonText,
    {
      color: themeColors.surface,
    },
  ];

  return (
    <View style={containerStyle}>
      {/* Icon */}
      <Text style={styles.icon}>{icon}</Text>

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
          accessibilityLabel={actionText}
          accessibilityRole="button"
          testID="empty-state-action-button"
        >
          <Text style={actionButtonTextStyle}>{actionText}</Text>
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
  icon: {
    fontSize: 64,
    marginBottom: spacing.lg,
    opacity: 0.6,
  },
  title: {
    fontSize: typography.h3.fontSize,
    fontWeight: '600',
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
  },
  actionButton: {
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    borderRadius: borderRadius.md,
    borderWidth: 1,
    minWidth: 120,
    alignItems: 'center',
    justifyContent: 'center',
  },
  actionButtonText: {
    fontSize: typography.button.fontSize,
    fontWeight: '600',
    lineHeight: typography.button.lineHeight,
  },
});
