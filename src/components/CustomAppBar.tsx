import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { 
  ShoppingBagIcon, 
  HeartIcon, 
  BellIcon, 
  SparklesIcon,
  ArrowLeftIcon,
  ArrowRightIcon,
  ShareIcon
} from 'react-native-heroicons/outline';
import { HeartIcon as HeartSolidIcon } from 'react-native-heroicons/solid';
import { useSelector } from 'react-redux';
import { useTranslation } from 'react-i18next';
import { useTheme } from '../hooks';
import { useLanguage } from '../hooks';
import { spacing, typography, shadows } from '../styles';
import { rtlStyle } from '../utils/rtl';
import { RootState } from '../store/store';

interface CustomAppBarProps {
  screenName: 'Products' | 'Favorites' | 'Settings' | 'ProductDetails';
  favoritesCount?: number; // Make optional to allow Redux fallback
  onFavoritesPress?: () => void;
  onNotificationPress?: () => void;
  // New props for ProductDetails
  showBackButton?: boolean;
  onBackPress?: () => void;
  customTitle?: string;
  showShareButton?: boolean;
  onSharePress?: () => void;
  isProductFavorited?: boolean;
  onProductFavoriteToggle?: () => void;
}

export const CustomAppBar: React.FC<CustomAppBarProps> = ({
  screenName,
  favoritesCount,
  onFavoritesPress,
  onNotificationPress,
  showBackButton = false,
  onBackPress,
  customTitle,
  showShareButton = false,
  onSharePress,
  isProductFavorited = false,
  onProductFavoriteToggle,
}) => {
  const { t } = useTranslation();
  const { colors: themeColors, isDark } = useTheme();
  const { isRTL } = useLanguage();
  
  // Tight Redux integration: automatically read favorites count from store
  const reduxFavoritesCount = useSelector((state: RootState) => state.favorites.items.length);
  
  // Use provided prop if available, otherwise fall back to Redux state
  const displayFavoritesCount = favoritesCount !== undefined ? favoritesCount : reduxFavoritesCount;

  const renderLeftSection = () => {
    if (showBackButton) {
      // Show back button for ProductDetails screen
      return (
        <View style={[
          styles.headerLeft,
          { flexDirection: isRTL ? 'row-reverse' : 'row' }
        ]}>
          <TouchableOpacity
            style={[
              styles.backButton,
              rtlStyle.marginHorizontal(0, spacing.sm)
            ]}
            onPress={onBackPress}
            accessible={true}
            accessibilityLabel={t('accessibility.backButton')}
            accessibilityRole="button"
            testID="back-button"
          >
            {isRTL ? (
              <ArrowRightIcon size={20} color={themeColors.text} />
            ) : (
              <ArrowLeftIcon size={20} color={themeColors.text} />
            )}
          </TouchableOpacity>
          {customTitle && (
            <Text style={[
              styles.customTitle,
              { color: themeColors.text }
            ]}>
              {customTitle}
            </Text>
          )}
        </View>
      );
    } else if (screenName === 'Products') {
      // Show MyShop branding for Products screen
      return (
        <View style={[
          styles.headerLeft,
          { flexDirection: isRTL ? 'row-reverse' : 'row' }
        ]}>
          <View style={[
            styles.logoContainer,
            { backgroundColor: themeColors.primary + '20' }
          ]}>
            <ShoppingBagIcon 
              size={20} 
              color={themeColors.primary} 
            />
          </View>
          <View style={[
            styles.headerTextContainer,
            rtlStyle.marginHorizontal(spacing.xs, 0)
          ]}>
            <Text style={[
              styles.headerTitle,
              { color: themeColors.text }
            ]}>
              {t('app.title')}
            </Text>
          </View>
        </View>
      );
    } else {
      // Show page name for other screens
      return (
        <View style={[
          styles.headerLeft,
          { flexDirection: isRTL ? 'row-reverse' : 'row' }
        ]}>
          <Text style={[
            styles.pageTitle,
            { color: themeColors.text }
          ]}>
            {t(`navigation.${screenName.toLowerCase()}`)}
          </Text>
        </View>
      );
    }
  };

  const renderRightSection = () => {
    if (screenName === 'ProductDetails') {
      // Show share and favorite buttons for ProductDetails
      return (
        <View style={[
          styles.headerRight,
          { flexDirection: isRTL ? 'row-reverse' : 'row' }
        ]}>
          {showShareButton && (
            <TouchableOpacity
              style={[
                styles.iconButton,
                rtlStyle.marginHorizontal(0, spacing.xs)
              ]}
              onPress={onSharePress}
              accessible={true}
              accessibilityLabel={t('accessibility.shareButton')}
              accessibilityRole="button"
              testID="share-button"
            >
              <ShareIcon size={20} color={themeColors.textSecondary} />
            </TouchableOpacity>
          )}
          
          {onProductFavoriteToggle && (
            <TouchableOpacity
              style={[
                styles.iconButton,
                rtlStyle.marginHorizontal(0, spacing.xs)
              ]}
              onPress={onProductFavoriteToggle}
              accessible={true}
              accessibilityLabel={isProductFavorited ? t('products.removeFromFavorites') : t('products.addToFavorites')}
              accessibilityRole="button"
              testID="details-favorite-button"
            >
              {isProductFavorited ? (
                <HeartSolidIcon size={20} color={themeColors.error} />
              ) : (
                <HeartIcon size={20} color={themeColors.textSecondary} />
              )}
            </TouchableOpacity>
          )}
        </View>
      );
    } else {
      // Show standard buttons for other screens
      return (
        <View style={[
          styles.headerRight,
          { flexDirection: isRTL ? 'row-reverse' : 'row' }
        ]}>
          <TouchableOpacity
            style={[
              styles.iconButton,
              rtlStyle.marginHorizontal(0, spacing.xs)
            ]}
            onPress={onFavoritesPress}
            accessible={true}
            accessibilityLabel={t('accessibility.viewFavorites')}
            accessibilityRole="button"
            testID="favorites-button"
          >
            <HeartIcon 
              size={20} 
              color={themeColors.textSecondary} 
            />
            {displayFavoritesCount > 0 && (
              <View style={[
                styles.badge,
                { 
                  backgroundColor: themeColors.primary,
                  [isRTL ? 'left' : 'right']: 0,
                }
              ]}>
                <Text style={styles.badgeText}>
                  {displayFavoritesCount > 99 ? '99+' : displayFavoritesCount}
                </Text>
              </View>
            )}
          </TouchableOpacity>
          
          <TouchableOpacity
            style={[
              styles.iconButton,
              rtlStyle.marginHorizontal(0, spacing.xs)
            ]}
            onPress={onNotificationPress}
            accessible={true}
            accessibilityLabel={t('products.notifications')}
            accessibilityRole="button"
            testID="notifications-button"
          >
            <BellIcon 
              size={20} 
              color={themeColors.textSecondary} 
            />
          </TouchableOpacity> 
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
      <View style={[
        styles.headerContent,
        { flexDirection: isRTL ? 'row-reverse' : 'row' }
      ]}>
        {renderLeftSection()}
        {renderRightSection()}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  header: {
    borderBottomWidth: 1,
    elevation: 2,
    height: 56, // Fixed consistent height
  },
  headerContent: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.lg,
    height: '100%', // Fill the header height
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  backButton: {
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing.sm,
  },
  customTitle: {
    fontSize: typography.h3.fontSize,
    fontWeight: '700',
    lineHeight: typography.h3.lineHeight,
  },
  logoContainer: {
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerTextContainer: {
    marginLeft: spacing.xs,
  },
  headerTitle: {
    fontSize: typography.bodyLarge.fontSize,
    fontWeight: '700',
    lineHeight: typography.bodyLarge.lineHeight,
  },
  pageTitle: {
    fontSize: typography.h3.fontSize,
    fontWeight: '700',
    lineHeight: typography.h3.lineHeight,
  },
  headerRight: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  iconButton: {
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing.xs,
    position: 'relative',
  },
  badge: {
    position: 'absolute',
    top: 0,
    minWidth: 16,
    height: 16,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 3,
  },
  badgeText: {
    color: '#FFFFFF',
    fontSize: 9,
    fontWeight: '700',
  },
  sparkleContainer: {
    width: 28,
    height: 28,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
