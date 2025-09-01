import React, { useCallback, useEffect, useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  Dimensions,
  Image,
  TouchableOpacity,
  SafeAreaView,
  StatusBar,
} from 'react-native';
import { useRoute, useNavigation, RouteProp } from '@react-navigation/native';
import { useTranslation } from 'react-i18next';
import { RootStackParamList } from '../types/Navigation';
import { 
  HeartIcon,
  StarIcon,
  TruckIcon,
  ShieldCheckIcon,
  ArrowPathIcon,
  ShoppingBagIcon
} from 'react-native-heroicons/outline';
import { useTheme } from '../hooks';
import { useLanguage } from '../hooks';
import { useFavorites } from '../hooks/useFavorites';
import { Product } from '../types';
import { colors, spacing, borderRadius, typography, shadows } from '../styles';
import { formatPrice, truncateText } from '../utils/helpers';
import { LoadingSpinner } from '../components/LoadingSpinner';
import { EmptyState } from '../components/EmptyState';
import { CustomAppBar } from '../components/CustomAppBar';
import { getProductById } from '../utils/api';

const { width: screenWidth } = Dimensions.get('window');
const isMobile = screenWidth < 768;

type DetailsScreenRouteProp = RouteProp<RootStackParamList, 'ProductDetails'>;

export const DetailsScreen: React.FC = () => {
  const { t } = useTranslation();
  const route = useRoute<DetailsScreenRouteProp>();
  const navigation = useNavigation();
  const { colors: themeColors, isDark } = useTheme();
  const { isRTL } = useLanguage();
  
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const {
    favorites,
    addToFavorites,
    removeFromFavorites,
    isFavorited,
  } = useFavorites();

  // Get product ID from route params
  const productId = route.params.productId;

  // Load product data
  useEffect(() => {
    const loadProduct = async () => {
      try {
        setLoading(true);
        setError(null);

        // Use the API utility to fetch product by ID
        const foundProduct = await getProductById(productId);

        if (foundProduct) {
          setProduct(foundProduct);
        } else {
          setError(t('errors.productNotFound'));
        }
      } catch (err) {
        setError(t('errors.productNotFoundMessage'));
        console.error('Error loading product:', err);
      } finally {
        setLoading(false);
      }
    };

    if (productId) {
      loadProduct();
    }
  }, [productId, t]);

  // Handle favorite toggle
  const handleFavoriteToggle = useCallback(async () => {
    if (!product) return;

    try {
      if (isFavorited(product.id)) {
        await removeFromFavorites(product.id);
      } else {
        await addToFavorites(product);
      }
    } catch (err) {
      console.error('Failed to update favorites:', err);
    }
  }, [product, isFavorited, addToFavorites, removeFromFavorites]);

  // Handle back navigation
  const handleBack = useCallback(() => {
    navigation.goBack();
  }, [navigation]);

  // Handle add to cart
  const handleAddToCart = useCallback(() => {
    // TODO: Implement add to cart functionality
    console.log('Add to cart:', product?.id);
  }, [product]);

  // Handle share product
  const handleShare = useCallback(() => {
    // TODO: Implement share functionality
    console.log('Share product:', product?.id);
  }, [product]);

  // Loading state
  if (loading) {
    return (
      <SafeAreaView style={[
        styles.container,
        { backgroundColor: themeColors.background }
      ]}>
        <LoadingSpinner text={t('loading.loadingProductDetails')} />
      </SafeAreaView>
    );
  }

  // Error state
  if (error || !product) {
    return (
      <SafeAreaView style={[
        styles.container,
        { backgroundColor: themeColors.background }
      ]}>
        <EmptyState
          title={t('errors.productNotFound')}
          message={error || t('errors.productNotFoundMessage')}
          icon="error"
          actionText={t('errors.goBack')}
          onAction={handleBack}
          showAction={true}
        />
      </SafeAreaView>
    );
  }

  const isProductFavorited = isFavorited(product.id);

  return (
    <SafeAreaView style={[
      styles.container,
      { backgroundColor: themeColors.background }
    ]}> 
      
      {/* Custom App Bar */}
      <CustomAppBar
        screenName="ProductDetails"
        favoritesCount={favorites.length}
        showBackButton={true}
        onBackPress={handleBack}
        customTitle={truncateText(product.name, 20)}
        showShareButton={true}
        onSharePress={handleShare}
        isProductFavorited={isProductFavorited}
        onProductFavoriteToggle={handleFavoriteToggle}
      />

      <ScrollView
        style={styles.scrollView}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Product Image */}
        <View style={styles.imageContainer}>
          <Image
            source={{ uri: product.image }}
            style={styles.image}
            resizeMode="cover"
            accessible={true}
            accessibilityLabel={t('accessibility.productImage', { name: product.name })}
          />
          
          {/* Price Badge */}
          <View style={[
            styles.priceBadge,
            { backgroundColor: themeColors.primary }
          ]}>
            <Text style={styles.priceBadgeText}>
              {formatPrice(product.price)}
            </Text>
          </View>
        </View>

        {/* Product Info */}
        <View style={[
          styles.infoContainer,
          { backgroundColor: themeColors.surface }
        ]}>
          {/* Product Name */}
          <Text
            style={[
              styles.productName,
              { color: themeColors.text },
              { textAlign: isRTL ? 'right' : 'left' }
            ]}
          >
            {product.name}
          </Text>

          {/* Rating */}
          <View style={styles.ratingContainer}>
            <View style={styles.stars}>
              {[1, 2, 3, 4, 5].map((star) => (
                <View key={star} style={styles.star}>
                  <StarIcon size={20} color={themeColors.warning} />
                </View>
              ))}
            </View>
            <Text style={[styles.ratingText, { color: themeColors.textSecondary }]}>
              {t('product.rating')}
            </Text>
          </View>

          {/* Description */}
          <View style={styles.descriptionContainer}>
            <Text
              style={[
                styles.descriptionLabel,
                { color: themeColors.textSecondary },
                { textAlign: isRTL ? 'right' : 'left' }
              ]}
            >
              {t('products.description')}
            </Text>
            <Text
              style={[
                styles.description,
                { color: themeColors.text },
                { textAlign: isRTL ? 'right' : 'left' }
              ]}
            >
              {product.description}
            </Text>
          </View>

          {/* Features */}
          <View style={styles.featuresContainer}>
            <Text
              style={[
                styles.featuresLabel,
                { color: themeColors.textSecondary },
                { textAlign: isRTL ? 'right' : 'left' }
              ]}
            >
              {t('products.features')}
            </Text>
            <View style={styles.featureItem}>
              <TruckIcon size={20} color={themeColors.success} />
              <Text style={[styles.featureText, { color: themeColors.text }]}>
                {t('product.freeShipping')}
              </Text>
            </View>
            <View style={styles.featureItem}>
              <ShieldCheckIcon size={20} color={themeColors.success} />
              <Text style={[styles.featureText, { color: themeColors.text }]}>
                {t('product.warranty')}
              </Text>
            </View>
            <View style={styles.featureItem}>
              <ArrowPathIcon size={20} color={themeColors.success} />
              <Text style={[styles.featureText, { color: themeColors.text }]}>
                {t('product.returnPolicy')}
              </Text>
            </View>
          </View>

          {/* Product ID */}
          <View style={[
            styles.metaContainer,
            { borderTopColor: themeColors.border }
          ]}>
            <Text
              style={[
                styles.metaLabel,
                { color: themeColors.textSecondary },
                { textAlign: isRTL ? 'right' : 'left' }
              ]}
            >
              {t('products.productId')}
            </Text>
            <Text
              style={[
                styles.metaValue,
                { color: themeColors.text },
                { textAlign: isRTL ? 'right' : 'left' }
              ]}
            >
              {product.id}
            </Text>
          </View>
        </View>
      </ScrollView>

      {/* Bottom Action Bar */}
      <View style={[
        styles.bottomBar,
        {
          backgroundColor: themeColors.surface,
          borderTopColor: themeColors.border,
          shadowColor: themeColors.shadow,
        },
        isDark ? shadows.dark.medium : shadows.light.medium,
      ]}>
        <TouchableOpacity
          style={[
            styles.addToCartButton,
            { backgroundColor: themeColors.primary }
          ]}
          onPress={handleAddToCart}
          accessible={true}
          accessibilityLabel={t('accessibility.addToCartButton')}
          accessibilityRole="button"
          testID="add-to-cart-button"
        >
          <ShoppingBagIcon size={20} color="#FFFFFF" />
          <Text style={styles.addToCartText}>{t('products.addToCart')}</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: spacing.xxl,
  },
  imageContainer: {
    position: 'relative',
    width: '100%',
    height: isMobile ? 300 : 400,
  },
  image: {
    width: '100%',
    height: '100%',
  },
  priceBadge: {
    position: 'absolute',
    bottom: spacing.md,
    left: spacing.md,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: borderRadius.lg,
    elevation: 4,
  },
  priceBadgeText: {
    color: '#FFFFFF',
    fontSize: typography.h3.fontSize,
    fontWeight: '700',
  },
  infoContainer: {
    margin: spacing.lg,
    padding: spacing.lg,
    borderRadius: borderRadius.lg,
    elevation: 2,
  },
  productName: {
    fontSize: typography.h2.fontSize,
    fontWeight: '700',
    marginBottom: spacing.md,
    lineHeight: typography.h2.lineHeight,
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.lg,
  },
  stars: {
    flexDirection: 'row',
    marginRight: spacing.sm,
  },
  star: {
    marginRight: 2,
  },
  ratingText: {
    fontSize: typography.bodySmall.fontSize,
    fontWeight: '500',
  },
  descriptionContainer: {
    marginBottom: spacing.lg,
  },
  descriptionLabel: {
    fontSize: typography.label.fontSize,
    fontWeight: '600',
    marginBottom: spacing.sm,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  description: {
    fontSize: typography.bodyLarge.fontSize,
    lineHeight: typography.bodyLarge.lineHeight,
    opacity: 0.9,
  },
  featuresContainer: {
    marginBottom: spacing.lg,
  },
  featuresLabel: {
    fontSize: typography.label.fontSize,
    fontWeight: '600',
    marginBottom: spacing.sm,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  featureItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.sm,
  },
  featureText: {
    fontSize: typography.body.fontSize,
    marginLeft: spacing.sm,
    flex: 1,
  },
  metaContainer: {
    paddingTop: spacing.lg,
    borderTopWidth: 1,
  },
  metaLabel: {
    fontSize: typography.caption.fontSize,
    fontWeight: '500',
    marginBottom: spacing.xs,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  metaValue: {
    fontSize: typography.bodySmall.fontSize,
    fontFamily: 'monospace',
    opacity: 0.8,
  },
  bottomBar: {
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    borderTopWidth: 1,
    elevation: 8,
  },
  addToCartButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: spacing.md,
    borderRadius: borderRadius.lg,
    elevation: 2,
  },
  addToCartText: {
    color: '#FFFFFF',
    fontSize: typography.button.fontSize,
    fontWeight: '600',
    marginLeft: spacing.sm,
  },
});
