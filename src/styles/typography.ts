import { colors } from './theme';

export const typography = {
  // Heading styles
  h1: {
    fontSize: 40,
    fontWeight: '700' as const,
    lineHeight: 48,
    letterSpacing: -0.5,
  },
  h2: {
    fontSize: 32,
    fontWeight: '700' as const,
    lineHeight: 40,
    letterSpacing: -0.25,
  },
  h3: {
    fontSize: 24,
    fontWeight: '600' as const,
    lineHeight: 32,
    letterSpacing: 0,
  },
  h4: {
    fontSize: 20,
    fontWeight: '600' as const,
    lineHeight: 28,
    letterSpacing: 0,
  },
  
  // Body styles
  bodyLarge: {
    fontSize: 18,
    fontWeight: '400' as const,
    lineHeight: 26,
    letterSpacing: 0,
  },
  body: {
    fontSize: 16,
    fontWeight: '400' as const,
    lineHeight: 24,
    letterSpacing: 0,
  },
  bodySmall: {
    fontSize: 14,
    fontWeight: '400' as const,
    lineHeight: 20,
    letterSpacing: 0.25,
  },
  
  // Caption styles
  caption: {
    fontSize: 12,
    fontWeight: '400' as const,
    lineHeight: 16,
    letterSpacing: 0.4,
  },
  captionSmall: {
    fontSize: 10,
    fontWeight: '400' as const,
    lineHeight: 14,
    letterSpacing: 0.5,
  },
  
  // Button styles
  button: {
    fontSize: 16,
    fontWeight: '600' as const,
    lineHeight: 24,
    letterSpacing: 0.5,
    textTransform: 'none' as const,
  },
  buttonSmall: {
    fontSize: 14,
    fontWeight: '600' as const,
    lineHeight: 20,
    letterSpacing: 0.25,
    textTransform: 'none' as const,
  },
  
  // Label styles
  label: {
    fontSize: 14,
    fontWeight: '500' as const,
    lineHeight: 20,
    letterSpacing: 0.25,
  },
  labelSmall: {
    fontSize: 12,
    fontWeight: '500' as const,
    lineHeight: 16,
    letterSpacing: 0.4,
  },
};

// Theme-aware text color helpers
export const getTextColor = (isDark: boolean, variant: 'primary' | 'secondary' | 'muted' = 'primary') => {
  if (isDark) {
    switch (variant) {
      case 'primary':
        return colors.dark.text;
      case 'secondary':
        return colors.dark.textSecondary;
      case 'muted':
        return colors.dark.textSecondary;
      default:
        return colors.dark.text;
    }
  } else {
    switch (variant) {
      case 'primary':
        return colors.light.text;
      case 'secondary':
        return colors.light.textSecondary;
      case 'muted':
        return colors.light.textSecondary;
      default:
        return colors.light.text;
    }
  }
};
