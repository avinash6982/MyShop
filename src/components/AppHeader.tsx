import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useTheme } from '../hooks';
import { useLanguage } from '../hooks';
import { spacing, typography, shadows } from '../styles';
import { rtlStyle } from '../utils/rtl';
import { ThemeToggle } from './ThemeToggle';
import { SimpleIcon } from './SimpleIcons';

interface AppHeaderProps {
  title?: string;
  subtitle?: string;
  showFavoritesBadge?: boolean;
  favoritesCount?: number;
  onFavoritesPress?: () => void;
  onNotificationPress?: () => void;
  showNotifications?: boolean;
  showThemeToggle?: boolean;
}

export const AppHeader: React.FC<AppHeaderProps> = ({
  title = 'MyShop',
  subtitle = 'Discover amazing products',
  showFavoritesBadge = true,
  favoritesCount = 0,
  onFavoritesPress,
  onNotificationPress,
  showNotifications = true,
  showThemeToggle = true,
}) => {
  const { colors: themeColors, isDark } = useTheme();
  const { isRTL } = useLanguage();

  return (
    <View style={[
      styles.header,
      { 
        backgroundColor: themeColors.surface,
        borderBottomColor: themeColors.border,
        shadowColor: themeColors.shadow,
      },
      isDark ? shadows.dark.small : shadows.light.small,
    ]}>
      <View style={styles.headerContent}>
        <View style={styles.headerLeft}>
          <View style={[
            styles.logoContainer,
            { backgroundColor: themeColors.primary + '20' }
          ]}>
            <SimpleIcon 
              name="shoppingBag"
              size={28} 
              color={themeColors.primary} 
            />
          </View>
          <View style={[
            styles.headerTextContainer,
            rtlStyle.marginHorizontal(spacing.sm, 0)
          ]}>
            <Text style={[
              styles.headerTitle,
              { color: themeColors.text }
            ]}>
              {title}
            </Text>
            <Text style={[
              styles.headerSubtitle,
              { color: themeColors.textSecondary }
            ]}>
              {subtitle}
            </Text>
          </View>
        </View>
        
        <View style={styles.headerRight}>
          {showFavoritesBadge && (
            <TouchableOpacity
              style={styles.iconButton}
              onPress={onFavoritesPress}
              accessible={true}
              accessibilityLabel="View favorites"
              accessibilityRole="button"
              testID="favorites-button"
            >
              <SimpleIcon 
                name="heart"
                size={24} 
                color={themeColors.textSecondary} 
              />
              {favoritesCount > 0 && (
                <View style={[
                  styles.badge,
                  { backgroundColor: themeColors.primary }
                ]}>
                  <Text style={styles.badgeText}>
                    {favoritesCount > 99 ? '99+' : favoritesCount}
                  </Text>
                </View>
              )}
            </TouchableOpacity>
          )}
          
          {showNotifications && (
            <TouchableOpacity
              style={styles.iconButton}
              onPress={onNotificationPress}
              accessible={true}
              accessibilityLabel="Notifications"
              accessibilityRole="button"
              testID="notifications-button"
            >
              <SimpleIcon 
                name="bell"
                size={24} 
                color={themeColors.textSecondary} 
              />
            </TouchableOpacity>
          )}
          
          {showThemeToggle && (
            <ThemeToggle size="small" />
          )}
          
          <View style={[
            styles.sparkleContainer,
            { backgroundColor: themeColors.secondary + '20' }
          ]}>
            <SimpleIcon 
              name="sparkles"
              size={20} 
              color={themeColors.secondary} 
            />
          </View>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  header: {
    borderBottomWidth: 1,
    elevation: 2,
  },
  headerContent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  logoContainer: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerTextContainer: {
    marginLeft: spacing.sm,
  },
  headerTitle: {
    fontSize: typography.h3.fontSize,
    fontWeight: '700',
    lineHeight: typography.h3.lineHeight,
  },
  headerSubtitle: {
    fontSize: typography.caption.fontSize,
    fontWeight: '500',
    lineHeight: typography.caption.lineHeight,
    marginTop: 2,
  },
  headerRight: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  iconButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing.sm,
    position: 'relative',
  },
  badge: {
    position: 'absolute',
    top: 2,
    right: 2,
    minWidth: 18,
    height: 18,
    borderRadius: 9,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 4,
  },
  badgeText: {
    color: '#FFFFFF',
    fontSize: 10,
    fontWeight: '700',
  },
  sparkleContainer: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
