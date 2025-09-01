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
import { useRoute, useNavigation } from '@react-navigation/native';
import { useTheme } from '../hooks';
import { useLanguage } from '../hooks';
import { useFavorites } from '../hooks/useFavorites';
import { Product } from '../types';
import { colors, spacing, borderRadius, typography, shadows } from '../styles';
import { formatPrice, truncateText } from '../utils/helpers';
import { LoadingSpinner } from '../components/LoadingSpinner';
import { EmptyState } from '../components/EmptyState';
import { SimpleIcon } from '../components/SimpleIcons';

const { width: screenWidth } = Dimensions.get('window');
const isMobile = screenWidth < 768;

export const DetailsScreen: React.FC = () => {
  const route = useRoute();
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
  const productId = (route.params as any)?.productId;

  // Load product data
  useEffect(() => {
    const loadProduct = async () => {
      try {
        setLoading(true);
        setError(null);

        // For now, we'll use the mock data
        // In a real app, this would be an API call
        const mockProducts = require('../assets/sample.json');
        const foundProduct = mockProducts.find((p: Product) => p.id === productId);

        if (foundProduct) {
          setProduct(foundProduct);
        } else {
          setError('Product not found');
        }
      } catch (err) {
        setError('Failed to load product details');
        console.error('Error loading product:', err);
      } finally {
        setLoading(false);
      }
    };

    if (productId) {
      loadProduct();
    }
  }, [productId]);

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
        <StatusBar 
          barStyle={isDark ? 'light-content' : 'dark-content'}
          backgroundColor={themeColors.surface}
        />
        <LoadingSpinner text="Loading product details..." />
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
        <StatusBar 
          barStyle={isDark ? 'light-content' : 'dark-content'}
          backgroundColor={themeColors.surface}
        />
        <EmptyState
          title="Product not found"
          message={error || "The product you're looking for doesn't exist."}
          icon="error"
          actionText="Go Back"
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
      <StatusBar 
        barStyle={isDark ? 'light-content' : 'dark-content'}
        backgroundColor={themeColors.surface}
      />
      
      {/* Header */}
      <View style={[
        styles.header,
        {
          backgroundColor: themeColors.surface,
          borderBottomColor: themeColors.border,
          shadowColor: themeColors.shadow,
        },
        isDark ? shadows.dark.small : shadows.light.small,
      ]}>
        <TouchableOpacity
          style={[
            styles.backButton,
            { backgroundColor: themeColors.surface }
          ]}
          onPress={handleBack}
          accessible={true}
          accessibilityLabel="Go back"
          accessibilityRole="button"
          testID="back-button"
        >
          <SimpleIcon name="arrow-left" size={24} color={themeColors.text} />
        </TouchableOpacity>
        
        <View style={styles.headerActions}>
          <TouchableOpacity
            style={[
              styles.headerButton,
              { backgroundColor: themeColors.surface }
            ]}
            onPress={handleShare}
            accessible={true}
            accessibilityLabel="Share product"
            accessibilityRole="button"
            testID="share-button"
          >
            <SimpleIcon name="share" size={20} color={themeColors.textSecondary} />
          </TouchableOpacity>
          
          <TouchableOpacity
            style={[
              styles.headerButton,
              { backgroundColor: themeColors.surface }
            ]}
            onPress={handleFavoriteToggle}
            accessible={true}
            accessibilityLabel={isProductFavorited ? 'Remove from favorites' : 'Add to favorites'}
            accessibilityRole="button"
            testID="details-favorite-button"
          >
            {isProductFavorited ? (
              <SimpleIcon name="heart" size={20} color={themeColors.error} />
            ) : (
              <SimpleIcon name="heart" size={20} color={themeColors.textSecondary} />
            )}
          </TouchableOpacity>
        </View>
      </View>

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
            accessibilityLabel={`Image of ${product.name}`}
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
                  <SimpleIcon 
                    name="star" 
                    size={20} 
                    color={themeColors.warning} 
                  />
                </View>
              ))}
            </View>
            <Text style={[styles.ratingText, { color: themeColors.textSecondary }]}>
              4.8 (128 reviews)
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
              Description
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
              Features
            </Text>
            <View style={styles.featureItem}>
              <SimpleIcon name="truck" size={20} color={themeColors.success} />
              <Text style={[styles.featureText, { color: themeColors.text }]}>
                Free shipping on orders over $50
              </Text>
            </View>
            <View style={styles.featureItem}>
              <SimpleIcon name="shield-check" size={20} color={themeColors.success} />
              <Text style={[styles.featureText, { color: themeColors.text }]}>
                1 year warranty included
              </Text>
            </View>
            <View style={styles.featureItem}>
              <SimpleIcon name="arrow-path" size={20} color={themeColors.success} />
              <Text style={[styles.featureText, { color: themeColors.text }]}>
                30-day return policy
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
              Product ID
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
          accessibilityLabel="Add to cart"
          accessibilityRole="button"
          testID="add-to-cart-button"
        >
          <SimpleIcon name="shopping-cart" size={20} color="#FFFFFF" />
          <Text style={styles.addToCartText}>Add to Cart</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    borderBottomWidth: 1,
    elevation: 2,
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 2,
  },
  headerActions: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  headerButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: spacing.sm,
    elevation: 2,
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
