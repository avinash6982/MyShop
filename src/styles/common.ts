import { spacing, borderRadius, shadows, breakpoints } from './theme';

export const commonStyles = {
  // Layout utilities
  container: {
    flex: 1,
    paddingHorizontal: spacing.md,
  },
  
  // Spacing utilities
  padding: {
    xs: { padding: spacing.xs },
    sm: { padding: spacing.sm },
    md: { padding: spacing.md },
    lg: { padding: spacing.lg },
    xl: { padding: spacing.xl },
  },
  
  margin: {
    xs: { margin: spacing.xs },
    sm: { margin: spacing.sm },
    md: { margin: spacing.md },
    lg: { margin: spacing.lg },
    xl: { margin: spacing.xl },
  },
  
  // Flex utilities
  flex: {
    center: {
      justifyContent: 'center',
      alignItems: 'center',
    },
    row: {
      flexDirection: 'row',
    },
    column: {
      flexDirection: 'column',
    },
    spaceBetween: {
      justifyContent: 'space-between',
    },
    spaceAround: {
      justifyContent: 'space-around',
    },
    wrap: {
      flexWrap: 'wrap',
    },
  },
  
  // Border utilities
  border: {
    sm: {
      borderWidth: 1,
      borderRadius: borderRadius.sm,
    },
    md: {
      borderWidth: 1,
      borderRadius: borderRadius.md,
    },
    lg: {
      borderWidth: 1,
      borderRadius: borderRadius.lg,
    },
  },
  
  // Shadow utilities
  shadow: {
    small: shadows.light.small,
    medium: shadows.light.medium,
    large: shadows.light.large,
  },
  
  // Responsive utilities
  responsive: {
    mobile: {
      paddingHorizontal: spacing.md,
      paddingVertical: spacing.md,
    },
    tablet: {
      paddingHorizontal: spacing.lg,
      paddingVertical: spacing.lg,
    },
  },
  
  // Card styles
  card: {
    backgroundColor: 'white',
    borderRadius: borderRadius.md,
    padding: spacing.md,
    ...shadows.light.small,
  },
  
  // Button styles
  button: {
    primary: {
      backgroundColor: '#007AFF',
      borderRadius: borderRadius.md,
      paddingVertical: spacing.md,
      paddingHorizontal: spacing.lg,
      alignItems: 'center',
      justifyContent: 'center',
    },
    secondary: {
      backgroundColor: 'transparent',
      borderWidth: 1,
      borderColor: '#007AFF',
      borderRadius: borderRadius.md,
      paddingVertical: spacing.md,
      paddingHorizontal: spacing.lg,
      alignItems: 'center',
      justifyContent: 'center',
    },
  },
  
  // Input styles
  input: {
    borderWidth: 1,
    borderColor: '#C7C7CC',
    borderRadius: borderRadius.md,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    fontSize: 16,
  },
  
  // List styles
  list: {
    container: {
      flex: 1,
    },
    item: {
      paddingVertical: spacing.sm,
      borderBottomWidth: 1,
      borderBottomColor: '#C7C7CC',
    },
  },
};

// Responsive helper functions
export const isMobile = (width: number) => width < breakpoints.mobile;
export const isTablet = (width: number) => width >= breakpoints.tablet;

// Grid utilities for responsive layout
export const getGridColumns = (width: number) => {
  return isMobile(width) ? 1 : 2;
};

export const getGridSpacing = (width: number) => {
  return isMobile(width) ? spacing.sm : spacing.md;
};

// RTL-aware utilities
export const getRTLStyle = (isRTL: boolean) => ({
  flexDirection: isRTL ? 'row-reverse' : 'row',
  textAlign: isRTL ? 'right' : 'left',
});

export const getRTLPadding = (isRTL: boolean, left: number, right: number) => ({
  paddingLeft: isRTL ? right : left,
  paddingRight: isRTL ? left : right,
});
