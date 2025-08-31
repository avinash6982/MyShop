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
import { useTheme } from '../hooks';
import { useLanguage } from '../hooks';
import { Product } from '../types';
import { colors, spacing, borderRadius, typography } from '../styles';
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
  const navigation = useNavigation();
  const { colors: themeColors, isDark } = useTheme();
  const { isRTL } = useLanguage();

  const handlePress = () => {
    navigation.navigate('ProductDetails' as never, { productId: product.id } as never);
  };

  const handleFavoriteToggle = () => {
    if (onFavoriteToggle) {
      onFavoriteToggle(product);
    }
  };

  const cardStyle = [
    styles.card,
    {
      backgroundColor: isDark ? themeColors.surface : themeColors.surface,
      borderColor: isDark ? themeColors.border : themeColors.border,
      shadowColor: isDark ? themeColors.shadow : themeColors.shadow,
    },
  ];

  const textColor = isDark ? themeColors.text : themeColors.text;
  const secondaryTextColor = isDark ? themeColors.textSecondary : themeColors.textSecondary;

  return (
    <TouchableOpacity
      style={cardStyle}
      onPress={handlePress}
      activeOpacity={0.7}
      accessible={true}
      accessibilityLabel={`Product: ${product.name}, Price: ${formatPrice(product.price)}`}
      accessibilityRole="button"
      testID={`product-card-${product.id}`}
    >
      {/* Product Image */}
      <View style={styles.imageContainer}>
        <Image
          source={{ uri: product.image }}
          style={styles.image}
          resizeMode="cover"
          accessible={true}
          accessibilityLabel={`Image of ${product.name}`}
        />
        
        {/* Favorite Button */}
        {showFavoriteButton && (
          <TouchableOpacity
            style={[
              styles.favoriteButton,
              {
                backgroundColor: isDark ? themeColors.surface : themeColors.surface,
                borderColor: isDark ? themeColors.border : themeColors.border,
              },
            ]}
            onPress={handleFavoriteToggle}
            accessible={true}
            accessibilityLabel={isFavorited ? 'Remove from favorites' : 'Add to favorites'}
            accessibilityRole="button"
            testID={`favorite-button-${product.id}`}
          >
            <Text style={[
              styles.favoriteIcon,
              { color: isFavorited ? themeColors.error : themeColors.textSecondary }
            ]}>
              {isFavorited ? '❤️' : '🤍'}
            </Text>
          </TouchableOpacity>
        )}
      </View>

      {/* Product Info */}
      <View style={[
        styles.infoContainer,
        { alignItems: isRTL ? 'flex-end' : 'flex-start' }
      ]}>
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

        {/* Product Description */}
        <Text
          style={[
            styles.productDescription,
            { color: secondaryTextColor },
            { textAlign: isRTL ? 'right' : 'left' }
          ]}
          numberOfLines={2}
        >
          {truncateText(product.description, 80)}
        </Text>

        {/* Price */}
        <Text
          style={[
            styles.price,
            { color: themeColors.primary },
            { textAlign: isRTL ? 'right' : 'left' }
          ]}
        >
          {formatPrice(product.price)}
        </Text>
      </View>
    </TouchableOpacity>
  );
});

const styles = StyleSheet.create({
  card: {
    borderRadius: borderRadius.md,
    borderWidth: 1,
    overflow: 'hidden',
    elevation: 2,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  imageContainer: {
    position: 'relative',
    width: '100%',
    height: isMobile ? 160 : 180,
  },
  image: {
    width: '100%',
    height: '100%',
  },
  favoriteButton: {
    position: 'absolute',
    top: spacing.sm,
    right: spacing.sm,
    width: 32,
    height: 32,
    borderRadius: 16,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 2,
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.2,
    shadowRadius: 2,
  },
  favoriteIcon: {
    fontSize: 16,
  },
  infoContainer: {
    padding: spacing.md,
  },
  productName: {
    fontSize: typography.body.fontSize,
    fontWeight: '600',
    marginBottom: spacing.xs,
    lineHeight: typography.body.lineHeight,
  },
  productDescription: {
    fontSize: typography.bodySmall.fontSize,
    marginBottom: spacing.sm,
    lineHeight: typography.bodySmall.lineHeight,
    opacity: 0.8,
  },
  price: {
    fontSize: typography.label.fontSize,
    fontWeight: '700',
    lineHeight: typography.label.lineHeight,
  },
});

ProductCard.displayName = 'ProductCard';
