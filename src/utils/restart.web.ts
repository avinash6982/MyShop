/**
 * Web-compatible restart utility
 * On web, we can reload the page to apply layout changes
 */

/**
 * Restart the app to apply layout direction changes
 * On web, this reloads the page
 */
export const restartApp = (): void => {
  if (typeof window !== 'undefined') {
    // Force a hard reload to ensure all changes are applied
    window.location.reload(true);
  }
};

/**
 * Check if app restart is required for layout changes
 */
export const isRestartRequired = (currentIsRTL: boolean, newIsRTL: boolean): boolean => {
  return currentIsRTL !== newIsRTL;
};

/**
 * Handle layout direction change with restart
 */
export const handleLayoutDirectionChange = async (
  currentIsRTL: boolean,
  newIsRTL: boolean,
  onRestartRequired?: () => void
): Promise<void> => {
  if (isRestartRequired(currentIsRTL, newIsRTL)) {
    // Show restart confirmation
    if (onRestartRequired) {
      onRestartRequired();
    } else {
      // On web, we can show a confirmation dialog
      if (typeof window !== 'undefined' && window.confirm('The app needs to reload to apply the layout changes. Reload now?')) {
        restartApp();
      }
    }
  }
};
