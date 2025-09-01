// Web-compatible RTL utility
// Languages that require RTL layout
export const RTL_LANGUAGES = ['ar', 'he', 'fa', 'ur'];

/**
 * Check if a language requires RTL layout
 */
export const isRTLLanguage = (languageCode: string): boolean => {
  return RTL_LANGUAGES.includes(languageCode);
};

/**
 * Check if we're running on web platform
 */
const isWebPlatform = (): boolean => {
  return typeof (globalThis as any).document !== 'undefined' && typeof (globalThis as any).window !== 'undefined';
};

/**
 * Force RTL layout for the app (web-compatible)
 */
export const forceRTL = async (): Promise<void> => {
  try {
    if (isWebPlatform()) {
      // On web, we can set the dir attribute on the document
      (globalThis as any).document.documentElement.dir = 'rtl';
      (globalThis as any).document.body.dir = 'rtl';
      console.log('RTL layout enabled on web.');
    }
  } catch (error) {
    console.warn('Error forcing RTL:', error);
  }
};

/**
 * Force LTR layout for the app (web-compatible)
 */
export const forceLTR = async (): Promise<void> => {
  try {
    if (isWebPlatform()) {
      // On web, we can set the dir attribute on the document
      (globalThis as any).document.documentElement.dir = 'ltr';
      (globalThis as any).document.body.dir = 'ltr';
      console.log('LTR layout enabled on web.');
    }
  } catch (error) {
    console.warn('Error forcing LTR:', error);
  }
};

/**
 * Get the current RTL state (web-compatible)
 */
export const isCurrentlyRTL = (): boolean => {
  try {
    if (isWebPlatform()) {
      return (globalThis as any).document.documentElement.dir === 'rtl' || (globalThis as any).document.body.dir === 'rtl';
    }
    return false;
  } catch (error) {
    console.warn('Error checking RTL state:', error);
    return false;
  }
};

/**
 * RTL-aware style helpers (web-compatible)
 */
export const rtlStyle = {
  /**
   * Get margin/padding values that work for both RTL and LTR
   */
  marginHorizontal: (left: number, right: number) => {
    const isRTL = isCurrentlyRTL();
    return {
      marginLeft: isRTL ? right : left,
      marginRight: isRTL ? left : right,
    };
  },
  
  paddingHorizontal: (left: number, right: number) => {
    const isRTL = isCurrentlyRTL();
    return {
      paddingLeft: isRTL ? right : left,
      paddingRight: isRTL ? left : right,
    };
  },
  
  /**
   * Position values for RTL
   */
  position: (left?: number, right?: number) => {
    const isRTL = isCurrentlyRTL();
    const result: any = {};
    if (left !== undefined) {
      result.left = isRTL ? right : left;
    }
    if (right !== undefined) {
      result.right = isRTL ? left : right;
    }
    return result;
  },
  
  /**
   * Border radius for RTL
   */
  borderRadius: (topLeft: number, topRight: number, bottomRight: number, bottomLeft: number) => {
    const isRTL = isCurrentlyRTL();
    return {
      borderTopLeftRadius: isRTL ? topRight : topLeft,
      borderTopRightRadius: isRTL ? topLeft : topRight,
      borderBottomRightRadius: isRTL ? bottomLeft : bottomRight,
      borderBottomLeftRadius: isRTL ? bottomRight : bottomLeft,
    };
  },
  
  /**
   * Text alignment for RTL
   */
  textAlign: (ltrAlign: 'left' | 'right' | 'center' = 'left') => {
    if (ltrAlign === 'center') return 'center';
    const isRTL = isCurrentlyRTL();
    if (ltrAlign === 'left') return isRTL ? 'right' : 'left';
    if (ltrAlign === 'right') return isRTL ? 'left' : 'right';
    return ltrAlign;
  },
  
  /**
   * Flex direction for RTL
   */
  flexDirection: (direction: 'row' | 'row-reverse' | 'column' | 'column-reverse' = 'row') => {
    if (direction === 'row') return isCurrentlyRTL() ? 'row-reverse' : 'row';
    if (direction === 'row-reverse') return isCurrentlyRTL() ? 'row' : 'row-reverse';
    return direction;
  },
};
