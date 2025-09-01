import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { 
  ShoppingBagIcon, 
  HeartIcon, 
  BellIcon, 
  SparklesIcon 
} from 'react-native-heroicons/outline';
import { useTheme } from '../hooks';
import { useLanguage } from '../hooks';
import { spacing, typography, shadows } from '../styles';
import { rtlStyle } from '../utils/rtl';

interface CustomAppBarProps {
  screenName: 'Products' | 'Favorites' | 'Settings';
  favoritesCount?: number;
  onFavoritesPress?: () => void;
  onNotificationPress?: () => void;
}

export const CustomAppBar: React.FC<CustomAppBarProps> = ({
  screenName,
  favoritesCount = 0,
  onFavoritesPress,
  onNotificationPress,
}) => {
  const { colors: themeColors, isDark } = useTheme();
  const { isRTL } = useLanguage();

  const renderLeftSection = () => {
    if (screenName === 'Products') {
      // Show MyShop branding for Products screen
      return (
        <View style={styles.headerLeft}>
          <View style={[
            styles.logoContainer,
            { backgroundColor: themeColors.primary + '20' }
          ]}>
            <ShoppingBagIcon 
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
              MyShop
            </Text>
          </View>
        </View>
      );
    } else {
      // Show page name for other screens
      return (
        <View style={styles.headerLeft}>
          <Text style={[
            styles.pageTitle,
            { color: themeColors.text }
          ]}>
            {screenName}
          </Text>
        </View>
      );
    }
  };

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
        {renderLeftSection()}
        
        <View style={styles.headerRight}>
          <TouchableOpacity
            style={styles.iconButton}
            onPress={onFavoritesPress}
            accessible={true}
            accessibilityLabel="View favorites"
            accessibilityRole="button"
            testID="favorites-button"
          >
            <HeartIcon 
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
          
          <TouchableOpacity
            style={styles.iconButton}
            onPress={onNotificationPress}
            accessible={true}
            accessibilityLabel="Notifications"
            accessibilityRole="button"
            testID="notifications-button"
          >
            <BellIcon 
              size={24} 
              color={themeColors.textSecondary} 
            />
          </TouchableOpacity>
          
          <View style={[
            styles.sparkleContainer,
            { backgroundColor: themeColors.secondary + '20' }
          ]}>
            <SparklesIcon 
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
  pageTitle: {
    fontSize: typography.h2.fontSize,
    fontWeight: '700',
    lineHeight: typography.h2.lineHeight,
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
