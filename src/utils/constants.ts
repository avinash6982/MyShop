// App constants
export const APP_CONFIG = {
  NAME: 'MyShop',
  VERSION: '1.0.0',
  BUILD_NUMBER: '1',
  BUNDLE_ID: 'com.myshop.app',
} as const;

// API constants
export const API_CONFIG = {
  BASE_URL: 'https://mocki.io/v1',
  PRODUCTS_ENDPOINT: 'c53fb45e-5085-487a-afac-0295f62fb86e',
  TIMEOUT: 10000, // 10 seconds
  RETRY_ATTEMPTS: 3,
  RETRY_DELAY: 1000, // 1 second
} as const;

// Navigation constants
export const NAVIGATION_CONFIG = {
  DEEP_LINK_SCHEME: 'myshoplite',
  DEEP_LINK_HOST: 'product',
  ANIMATION_DURATION: 300,
} as const;

// Theme constants
export const THEME_CONFIG = {
  ANIMATION_DURATION: 600, // 600ms for theme transitions
  SYSTEM_THEME_DETECTION: true,
  PERSIST_THEME: true,
} as const;

// Language constants
export const LANGUAGE_CONFIG = {
  DEFAULT_LANGUAGE: 'en',
  SUPPORTED_LANGUAGES: ['en', 'ar', 'he', 'fa', 'ur', 'es', 'fr'] as const,
  RTL_LANGUAGES: ['ar', 'he', 'fa', 'ur'] as const,
  PERSIST_LANGUAGE: true,
} as const;

// Product constants
export const PRODUCT_CONFIG = {
  ITEMS_PER_PAGE: 20,
  SEARCH_DEBOUNCE: 300, // 300ms debounce for search
  IMAGE_ASPECT_RATIO: 16 / 9,
  PRICE_DECIMAL_PLACES: 2,
} as const;

// Responsive breakpoints
export const BREAKPOINTS = {
  MOBILE: 768,
  TABLET: 1024,
  DESKTOP: 1200,
} as const;

// Grid configuration
export const GRID_CONFIG = {
  MOBILE_COLUMNS: 1,
  TABLET_COLUMNS: 2,
  DESKTOP_COLUMNS: 3,
  GUTTER: 16,
} as const;

// Animation constants
export const ANIMATION_CONFIG = {
  DURATION: {
    FAST: 200,
    NORMAL: 300,
    SLOW: 500,
  },
  EASING: {
    EASE_IN: 'ease-in',
    EASE_OUT: 'ease-out',
    EASE_IN_OUT: 'ease-in-out',
  },
} as const;

// Error messages
export const ERROR_MESSAGES = {
  NETWORK_ERROR: 'Network error. Please check your connection and try again.',
  API_ERROR: 'Something went wrong. Please try again later.',
  STORAGE_ERROR: 'Failed to save your preferences. Please try again.',
  UNKNOWN_ERROR: 'An unexpected error occurred. Please try again.',
  PRODUCT_NOT_FOUND: 'Product not found.',
  FAVORITES_LOAD_ERROR: 'Failed to load your favorites.',
  SEARCH_ERROR: 'Search failed. Please try again.',
} as const;

// Success messages
export const SUCCESS_MESSAGES = {
  ADDED_TO_FAVORITES: 'Added to favorites!',
  REMOVED_FROM_FAVORITES: 'Removed from favorites.',
  THEME_CHANGED: 'Theme updated successfully.',
  LANGUAGE_CHANGED: 'Language changed successfully.',
  PREFERENCES_SAVED: 'Preferences saved successfully.',
} as const;

// Loading messages
export const LOADING_MESSAGES = {
  LOADING_PRODUCTS: 'Loading products...',
  LOADING_FAVORITES: 'Loading favorites...',
  SAVING_PREFERENCES: 'Saving preferences...',
  UPDATING_THEME: 'Updating theme...',
  CHANGING_LANGUAGE: 'Changing language...',
} as const;

// Accessibility constants
export const ACCESSIBILITY_CONFIG = {
  MINIMUM_TOUCH_TARGET: 44, // 44px minimum touch target
  MINIMUM_CONTRAST_RATIO: 4.5, // WCAG AA compliance
  SCREEN_READER_DELAY: 100, // 100ms delay for screen reader announcements
} as const;

// Performance constants
export const PERFORMANCE_CONFIG = {
  IMAGE_CACHE_SIZE: 100, // Cache 100 images
  DEBOUNCE_DELAY: 300, // 300ms debounce for user input
  THROTTLE_DELAY: 100, // 100ms throttle for scroll events
  LAZY_LOAD_OFFSET: 200, // 200px offset for lazy loading
} as const;

// Validation constants
export const VALIDATION_CONFIG = {
  MIN_SEARCH_LENGTH: 2,
  MAX_SEARCH_LENGTH: 100,
  MIN_PRICE: 0,
  MAX_PRICE: 10000,
  MAX_PRODUCT_NAME_LENGTH: 100,
  MAX_PRODUCT_DESCRIPTION_LENGTH: 500,
} as const;
