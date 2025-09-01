import React, { memo } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Dimensions,
  Image,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { HeartIcon } from 'react-native-heroicons/outline';
import { HeartIcon as HeartSolidIcon } from 'react-native-heroicons/solid';
import { useTranslation } from 'react-i18next';
import { useTheme } from '../hooks';
import { useLanguage } from '../hooks';
import { Product } from '../types';
import { colors, spacing, borderRadius, shadows, typography } from '../styles';
import { formatPrice, truncateText } from '../utils/helpers';
import { rtlStyle } from '../utils/rtl';

interface ProductCardProps {
  product: Product;
  onFavoriteToggle?: (product: Product) => void;
  isFavorited?: boolean;
  showFavoriteButton?: boolean;
}

const { width: screenWidth } = Dimensions.get('window');
const isMobile = screenWidth < 768;

export const ProductCard: React.FC<ProductCardProps> = memo(({
  product,
  onFavoriteToggle,
  isFavorited = false,
  showFavoriteButton = true,
}) => {
  const { t } = useTranslation();
  const navigation = useNavigation<any>();
  const { colors: themeColors, isDark } = useTheme();
  const { isRTL } = useLanguage();

  const handlePress = () => {
    navigation.navigate('ProductDetails', { productId: product.id });
  };

  const handleFavoriteToggle = () => {
    if (onFavoriteToggle) {
      onFavoriteToggle(product);
    }
  };

  const cardStyle = [
    styles.card,
    {
      backgroundColor: themeColors.surface,
      shadowColor: themeColors.shadow,
    },
    isDark ? shadows.dark.medium : shadows.light.medium,
  ];

  const textColor = themeColors.text;
  const secondaryTextColor = themeColors.textSecondary;

  return (
    <TouchableOpacity
      style={cardStyle}
      onPress={handlePress}
      activeOpacity={0.9}
      accessible={true}
      accessibilityLabel={t('accessibility.productCard', { name: product.name, price: formatPrice(product.price) })}
      accessibilityRole="button"
      testID={`product-card-${product.id}`}
    >
      {/* Product Image Container */}
      <View style={styles.imageContainer}>
        <Image
          source={{ uri: product.image }}
          style={styles.image}
          resizeMode="cover"
          accessible={true}
          accessibilityLabel={t('accessibility.productImage', { name: product.name })}
        />
        
        {/* Favorite Button - RTL-aware positioning */}
        {showFavoriteButton && (
          <TouchableOpacity
            style={[
              styles.favoriteButton,
              {
                backgroundColor: themeColors.surface,
                shadowColor: themeColors.shadow,
                position: 'absolute',
                top: spacing.sm,
                right: isRTL ? undefined : spacing.sm,
                left: isRTL ? spacing.sm : undefined,
              },
              isDark ? shadows.dark.small : shadows.light.small,
            ]}
            onPress={handleFavoriteToggle}
            accessible={true}
            accessibilityLabel={isFavorited ? t('products.removeFromFavorites') : t('products.addToFavorites')}
            accessibilityRole="button"
            testID={`favorite-button-${product.id}`}
          >
            {isFavorited ? (
              <HeartSolidIcon size={20} color={themeColors.error} />
            ) : (
              <HeartIcon size={20} color={themeColors.textSecondary} />
            )}
          </TouchableOpacity>
        )}

        {/* Price Badge - RTL-aware positioning */}
        <View style={[
          styles.priceBadge,
          { 
            backgroundColor: themeColors.primary,
            position: 'absolute',
            bottom: spacing.sm,
            left: isRTL ? undefined : spacing.sm,
            right: isRTL ? spacing.sm : undefined,
          }
        ]}>
          <Text style={styles.priceBadgeText}>
            {formatPrice(product.price)}
          </Text>
        </View>
      </View>

      {/* Product Info */}
      <View style={styles.productInfo}>
        {/* Product Name */}
        <Text
          style={[
            styles.productName,
            { color: textColor },
            { textAlign: isRTL ? 'right' : 'left' }
          ]}
          numberOfLines={2}
        >
          {product.name}
        </Text>

        {/* Description */}
        <Text
          style={[
            styles.description,
            { color: secondaryTextColor },
            { textAlign: isRTL ? 'right' : 'left' }
          ]}
          numberOfLines={2}
        >
          {truncateText(product.description, 60)}
        </Text>

        {/* Rating and Reviews Placeholder */}
        <View style={[
          styles.ratingContainer,
          { flexDirection: isRTL ? 'row-reverse' : 'row' }
        ]}>
          <View style={[
            styles.ratingStars,
            { flexDirection: isRTL ? 'row-reverse' : 'row' }
          ]}>
            {[1, 2, 3, 4, 5].map((star) => (
              <Text key={star} style={[
                styles.star, 
                { 
                  color: themeColors.warning,
                  marginRight: isRTL ? 0 : 2,
                  marginLeft: isRTL ? 2 : 0,
                }
              ]}>
                {t('product.star')}
              </Text>
            ))}
          </View>
          <Text style={[styles.reviewCount, { color: secondaryTextColor }]}>
            {t('product.reviews')}
          </Text>
        </View>
      </View>
    </TouchableOpacity>
  );
});

const styles = StyleSheet.create({
  card: {
    borderRadius: borderRadius.lg,
    overflow: 'hidden',
    marginBottom: spacing.md,
    flex: 1,
    marginHorizontal: spacing.xs,
  },
  imageContainer: {
    position: 'relative',
    width: '100%',
    height: isMobile ? 180 : 200,
    borderRadius: borderRadius.md,
    overflow: 'hidden',
  },
  image: {
    width: '100%',
    height: '100%',
    borderRadius: borderRadius.md,
  },
  favoriteButton: {
    position: 'absolute',
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 4,
  },
  priceBadge: {
    position: 'absolute',
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    borderRadius: borderRadius.md,
    elevation: 2,
  },
  priceBadgeText: {
    color: '#FFFFFF',
    fontSize: typography.label.fontSize,
    fontWeight: '700',
  },
  productInfo: {
    padding: spacing.md,
  },
  productName: {
    fontSize: typography.body.fontSize,
    fontWeight: '600',
    marginBottom: spacing.xs,
    lineHeight: typography.body.lineHeight,
  },
  description: {
    fontSize: typography.bodySmall.fontSize,
    lineHeight: typography.bodySmall.lineHeight,
    marginBottom: spacing.sm,
    opacity: 0.8,
  },
  ratingContainer: {
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  ratingStars: {
    alignItems: 'center',
  },
  star: {
    fontSize: 14,
  },
  reviewCount: {
    fontSize: typography.caption.fontSize,
    fontWeight: '500',
  },
});
