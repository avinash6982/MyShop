import { I18nManager, Platform } from 'react-native';
import { restartApp } from './restart';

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
 * Note: This requires an app restart to take effect
 */
export const forceRTL = async (): Promise<void> => {
  try {
    console.log('Attempting to force RTL layout...');
    console.log('Current I18nManager.isRTL:', I18nManager.isRTL);
    
    if (!I18nManager.isRTL) {
      I18nManager.forceRTL(true);
      console.log('RTL layout enabled. App restart required for changes to take effect.');
      
      // On web, we can also set the document direction
      if (Platform.OS === 'web' && typeof (globalThis as any).document !== 'undefined') {
        const doc = (globalThis as any).document;
        doc.documentElement.dir = 'rtl';
        doc.body.dir = 'rtl';
        console.log('RTL layout also set on web document');
      }
    } else {
      console.log('RTL layout already enabled');
    }
  } catch (error) {
    console.warn('Error forcing RTL:', error);
  }
};

/**
 * Force LTR layout for the app
 * Note: This requires an app restart to take effect
 */
export const forceLTR = async (): Promise<void> => {
  try {
    console.log('Attempting to force LTR layout...');
    console.log('Current I18nManager.isRTL:', I18nManager.isRTL);
    
    if (I18nManager.isRTL) {
      I18nManager.forceRTL(false);
      console.log('LTR layout enabled. App restart required for changes to take effect.');
      
      // On web, we can also set the document direction
      if (Platform.OS === 'web' && typeof (globalThis as any).document !== 'undefined') {
        const doc = (globalThis as any).document;
        doc.documentElement.dir = 'ltr';
        doc.body.dir = 'ltr';
        console.log('LTR layout also set on web document');
      }
    } else {
      console.log('LTR layout already enabled');
    }
  } catch (error) {
    console.warn('Error forcing LTR:', error);
  }
};

/**
 * Get the current RTL state
 */
export const isCurrentlyRTL = (): boolean => {
  const isRTL = I18nManager.isRTL;
  console.log('Current RTL state:', isRTL);
  return isRTL;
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
