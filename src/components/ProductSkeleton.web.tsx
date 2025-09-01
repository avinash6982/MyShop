import React, { useEffect, useRef } from 'react';
import { View, StyleSheet, Dimensions, Animated } from 'react-native';
import { useTheme } from '../hooks';
import { useLanguage } from '../hooks';
import { spacing, borderRadius, typography } from '../styles';

const { width: screenWidth } = Dimensions.get('window');
const isMobile = screenWidth < 768;

interface ProductSkeletonProps {
  index?: number;
}

export const ProductSkeleton: React.FC<ProductSkeletonProps> = ({ index = 0 }) => {
  const { colors: themeColors, isDark } = useTheme();
  const { isRTL } = useLanguage();
  
  const shimmerOpacity = useRef(new Animated.Value(0.3)).current;
  const shimmerTranslateX = useRef(new Animated.Value(-100)).current;

  useEffect(() => {
    const startShimmer = () => {
      shimmerOpacity.setValue(0.3);
      shimmerTranslateX.setValue(-100);
      
      Animated.parallel([
        Animated.timing(shimmerOpacity, {
          toValue: 0.7,
          duration: 1000,
          useNativeDriver: false, // Use false for web compatibility
          delay: index * 100, // Stagger animation based on index
        }),
        Animated.timing(shimmerTranslateX, {
          toValue: 100,
          duration: 1000,
          useNativeDriver: false, // Use false for web compatibility
          delay: index * 100,
        }),
      ]).start(() => {
        // Reset and repeat
        setTimeout(startShimmer, 500);
      });
    };

    startShimmer();

    return () => {
      shimmerOpacity.stopAnimation();
      shimmerTranslateX.stopAnimation();
    };
  }, [index, shimmerOpacity, shimmerTranslateX]);

  const cardStyle = [
    styles.card,
    {
      backgroundColor: themeColors.surface,
    },
  ];

  const skeletonColor = isDark ? '#3A3A3C' : '#E5E5EA';
  const shimmerColor = isDark ? '#4A4A4C' : '#F2F2F7';

  return (
    <View style={cardStyle}>
      {/* Image Container Skeleton */}
      <View style={styles.imageContainer}>
        <View style={[styles.imageSkeleton, { backgroundColor: skeletonColor }]} />
        
        {/* Shimmer overlay */}
        <Animated.View
          style={[
            styles.shimmer,
            {
              backgroundColor: shimmerColor,
              opacity: shimmerOpacity,
              transform: [{ translateX: shimmerTranslateX }],
            },
          ]}
        />
        
        {/* Favorite Button Skeleton */}
        <View style={[
          styles.favoriteButtonSkeleton,
          { backgroundColor: skeletonColor },
          {
            position: 'absolute',
            top: spacing.sm,
            right: isRTL ? undefined : spacing.sm,
            left: isRTL ? spacing.sm : undefined,
          }
        ]} />
        
        {/* Price Badge Skeleton */}
        <View style={[
          styles.priceBadgeSkeleton,
          { backgroundColor: skeletonColor },
          {
            position: 'absolute',
            bottom: spacing.sm,
            left: isRTL ? undefined : spacing.sm,
            right: isRTL ? spacing.sm : undefined,
          }
        ]} />
      </View>

      {/* Product Info Skeleton */}
      <View style={styles.productInfo}>
        {/* Product Name Skeleton */}
        <View style={[
          styles.textSkeleton,
          styles.nameSkeleton,
          { backgroundColor: skeletonColor },
          { height: typography.body.lineHeight || 20 }
        ]} />
        
        {/* Description Skeleton */}
        <View style={[
          styles.textSkeleton,
          styles.descriptionSkeleton,
          { backgroundColor: skeletonColor },
          { height: typography.bodySmall.lineHeight || 16 }
        ]} />
        
        {/* Rating Container Skeleton */}
        <View style={[
          styles.ratingContainer,
          { flexDirection: isRTL ? 'row-reverse' : 'row' }
        ]}>
          <View style={[
            styles.ratingStars,
            { flexDirection: isRTL ? 'row-reverse' : 'row' }
          ]}>
            {[1, 2, 3, 4, 5].map((star) => (
              <View
                key={star}
                style={[
                  styles.starSkeleton,
                  { backgroundColor: skeletonColor },
                  {
                    marginRight: isRTL ? 0 : 2,
                    marginLeft: isRTL ? 2 : 0,
                  }
                ]}
              />
            ))}
          </View>
          <View style={[
            styles.reviewCountSkeleton,
            { backgroundColor: skeletonColor }
          ]} />
        </View>
      </View>
    </View>
  );
};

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
  imageSkeleton: {
    width: '100%',
    height: '100%',
    borderRadius: borderRadius.md,
  },
  shimmer: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    borderRadius: borderRadius.md,
  },
  favoriteButtonSkeleton: {
    width: 36,
    height: 36,
    borderRadius: 18,
  },
  priceBadgeSkeleton: {
    width: 60,
    height: 24,
    borderRadius: borderRadius.md,
  },
  productInfo: {
    padding: spacing.md,
  },
  textSkeleton: {
    borderRadius: borderRadius.sm,
    marginBottom: spacing.xs,
  },
  nameSkeleton: {
    width: '80%',
  },
  descriptionSkeleton: {
    width: '100%',
    marginBottom: spacing.sm,
  },
  ratingContainer: {
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  ratingStars: {
    alignItems: 'center',
  },
  starSkeleton: {
    width: 14,
    height: 14,
    borderRadius: 7,
  },
  reviewCountSkeleton: {
    width: 80,
    height: 14,
    borderRadius: borderRadius.sm,
  },
});
