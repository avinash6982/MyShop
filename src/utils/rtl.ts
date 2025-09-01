import { I18nManager } from 'react-native';

// Languages that require RTL layout
export const RTL_LANGUAGES = ['ar', 'he', 'fa', 'ur'];

/**
 * Check if a language requires RTL layout
 */
export const isRTLLanguage = (languageCode: string): boolean => {
  return RTL_LANGUAGES.includes(languageCode);
};

/**
 * Force RTL layout for the app
 */
export const forceRTL = async (): Promise<void> => {
  try {
    if (!I18nManager.isRTL) {
      I18nManager.forceRTL(true);
      // Note: In a real app, you might want to restart the app here
      // For development, we'll handle this with state management
    }
  } catch (error) {
    console.warn('Error forcing RTL:', error);
  }
};

/**
 * Force LTR layout for the app
 */
export const forceLTR = async (): Promise<void> => {
  try {
    if (I18nManager.isRTL) {
      I18nManager.forceRTL(false);
      // Note: In a real app, you might want to restart the app here
      // For development, we'll handle this with state management
    }
  } catch (error) {
    console.warn('Error forcing LTR:', error);
  }
};

/**
 * Get the current RTL state
 */
export const isCurrentlyRTL = (): boolean => {
  return I18nManager.isRTL;
};

/**
 * RTL-aware style helpers
 */
export const rtlStyle = {
  /**
   * Get margin/padding values that work for both RTL and LTR
   */
  marginHorizontal: (left: number, right: number) => ({
    marginLeft: I18nManager.isRTL ? right : left,
    marginRight: I18nManager.isRTL ? left : right,
  }),
  
  paddingHorizontal: (left: number, right: number) => ({
    paddingLeft: I18nManager.isRTL ? right : left,
    paddingRight: I18nManager.isRTL ? left : right,
  }),
  
  /**
   * Position values for RTL
   */
  position: (left?: number, right?: number) => {
    const result: any = {};
    if (left !== undefined) {
      result.left = I18nManager.isRTL ? right : left;
    }
    if (right !== undefined) {
      result.right = I18nManager.isRTL ? left : right;
    }
    return result;
  },
  
  /**
   * Border radius for RTL
   */
  borderRadius: (topLeft: number, topRight: number, bottomRight: number, bottomLeft: number) => ({
    borderTopLeftRadius: I18nManager.isRTL ? topRight : topLeft,
    borderTopRightRadius: I18nManager.isRTL ? topLeft : topRight,
    borderBottomRightRadius: I18nManager.isRTL ? bottomLeft : bottomRight,
    borderBottomLeftRadius: I18nManager.isRTL ? bottomRight : bottomLeft,
  }),
  
  /**
   * Text alignment for RTL
   */
  textAlign: (ltrAlign: 'left' | 'right' | 'center' = 'left') => {
    if (ltrAlign === 'center') return 'center';
    if (ltrAlign === 'left') return I18nManager.isRTL ? 'right' : 'left';
    if (ltrAlign === 'right') return I18nManager.isRTL ? 'left' : 'right';
    return ltrAlign;
  },
  
  /**
   * Flex direction for RTL
   */
  flexDirection: (direction: 'row' | 'row-reverse' | 'column' | 'column-reverse' = 'row') => {
    if (direction === 'row') return I18nManager.isRTL ? 'row-reverse' : 'row';
    if (direction === 'row-reverse') return I18nManager.isRTL ? 'row' : 'row-reverse';
    return direction;
  },
};
