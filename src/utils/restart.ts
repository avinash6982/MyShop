import { Platform, Alert, BackHandler } from 'react-native';

// Import react-native-restart directly - it should work now that it's properly linked
import RNRestart from 'react-native-restart';

/**
 * Restart the app to apply layout direction changes
 * This is necessary because React Native's I18nManager.forceRTL() requires an app restart
 */
export const restartApp = (): void => {
  console.log('Restarting app to apply layout changes...');
  
  if (Platform.OS === 'web') {
    // On web, we can reload the page
    if (typeof (globalThis as any).window !== 'undefined') {
      console.log('Reloading web page...');
      (globalThis as any).window.location.reload(true);
    }
    return;
  }

  // On native platforms, try multiple restart methods
  console.log('Attempting to restart app on native platform...');
  
  // Method 1: Try react-native-restart first
  if (RNRestart && typeof RNRestart.Restart === 'function') {
    try {
      console.log('Using react-native-restart.Restart()...');
      
      // Show a brief message that the app is restarting
      Alert.alert(
        'Restarting App',
        'The app is restarting to apply the layout changes...',
        [
          {
            text: 'OK',
            onPress: () => {
              console.log('User confirmed restart, calling RNRestart.Restart()...');
              
              // Use react-native-restart to automatically restart the app
              RNRestart.Restart();
              
              // If we reach this point, the restart didn't work
              console.warn('RNRestart.Restart() did not work as expected');
              
              // Fall back to manual restart
              showManualRestartInstructions();
            },
          },
        ],
        { cancelable: false }
      );
      return;
    } catch (error) {
      console.error('Error using react-native-restart:', error);
      // Fall through to other methods
    }
  }

  // Method 2: Try alternative restart methods
  try {
    console.log('Trying alternative restart methods...');
    
    // For Android, try to exit the app which will force a restart
    if (Platform.OS === 'android') {
      Alert.alert(
        'Restart Required',
        'The app will now close to apply the layout changes. Please reopen the app.',
        [
          {
            text: 'Restart Now',
            onPress: () => {
              console.log('Exiting app using BackHandler.exitApp()...');
              // Exit the app - user will need to reopen manually
              BackHandler.exitApp();
            },
          },
          {
            text: 'Later',
            onPress: () => {
              console.log('User chose to restart later');
            },
            style: 'cancel',
          },
        ],
        { cancelable: false }
      );
      return;
    }

    // For iOS, show manual restart instructions
    if (Platform.OS === 'ios') {
      Alert.alert(
        'Restart Required',
        'To apply the layout changes:\n\n1. Double-tap the home button\n2. Swipe up on the app to close it\n3. Reopen the app from your home screen\n\nYour language preference has been saved.',
        [
          {
            text: 'Got It',
            onPress: () => {
              console.log('User acknowledged iOS restart instructions');
            },
          },
        ],
        { cancelable: false }
      );
      return;
    }
  } catch (error) {
    console.error('Error with alternative restart methods:', error);
  }

  // Method 3: Final fallback - show manual restart instructions
  showManualRestartInstructions();
};

/**
 * Show manual restart instructions as final fallback
 */
const showManualRestartInstructions = (): void => {
  if (Platform.OS === 'android') {
    Alert.alert(
      'Manual Restart Required',
      'To apply the layout changes:\n\n1. Press the back button to exit the app\n2. Reopen the app from your home screen\n\nYour language preference has been saved.',
      [
        {
          text: 'Exit App',
          onPress: () => {
            try {
              BackHandler.exitApp();
            } catch (error) {
              console.error('Error exiting app:', error);
            }
          },
        },
        {
          text: 'Later',
          onPress: () => {
            console.log('User chose to restart later');
          },
          style: 'cancel',
        },
      ],
      { cancelable: false }
    );
  } else {
    Alert.alert(
      'Manual Restart Required',
      'To apply the layout changes:\n\n1. Double-tap the home button\n2. Swipe up on the app to close it\n3. Reopen the app from your home screen\n\nYour language preference has been saved.',
      [
        {
          text: 'Got It',
          onPress: () => {
            console.log('User acknowledged manual restart instructions');
          },
        },
      ],
      { cancelable: false }
    );
  }
};

/**
 * Check if app restart is required for layout changes
 */
export const isRestartRequired = (currentIsRTL: boolean, newIsRTL: boolean): boolean => {
  const restartNeeded = currentIsRTL !== newIsRTL;
  console.log(`Restart required check: currentIsRTL=${currentIsRTL}, newIsRTL=${newIsRTL}, restartNeeded=${restartNeeded}`);
  return restartNeeded;
};

/**
 * Handle layout direction change with restart
 */
export const handleLayoutDirectionChange = async (
  currentIsRTL: boolean,
  newIsRTL: boolean,
  onRestartRequired?: () => void
): Promise<void> => {
  console.log(`Handling layout direction change: ${currentIsRTL} -> ${newIsRTL}`);
  
  if (isRestartRequired(currentIsRTL, newIsRTL)) {
    console.log('Layout direction change detected, showing restart alert');
    // Show restart alert
    if (onRestartRequired) {
      onRestartRequired();
    } else {
      restartApp();
    }
  } else {
    console.log('No layout direction change, restart not required');
  }
};
