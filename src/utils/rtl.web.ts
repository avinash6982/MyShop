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
 * Force RTL layout for the app (web-compatible)
 */
export const forceRTL = async (): Promise<void> => {
  try {
    // On web, we can set the dir attribute on the document
    document.documentElement.dir = 'rtl';
    document.body.dir = 'rtl';
  } catch (error) {
    console.warn('Error forcing RTL:', error);
  }
};

/**
 * Force LTR layout for the app (web-compatible)
 */
export const forceLTR = async (): Promise<void> => {
  try {
    // On web, we can set the dir attribute on the document
    document.documentElement.dir = 'ltr';
    document.body.dir = 'ltr';
  } catch (error) {
    console.warn('Error forcing LTR:', error);
  }
};

/**
 * Get the current RTL state (web-compatible)
 */
export const isCurrentlyRTL = (): boolean => {
  return document.documentElement.dir === 'rtl' || document.body.dir === 'rtl';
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
  position: (left: number, right: number) => {
    const isRTL = isCurrentlyRTL();
    return {
      left: isRTL ? right : left,
      right: isRTL ? left : right,
    };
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
