import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, StatusBar, useColorScheme, TouchableOpacity, Dimensions } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  withSpring,
  interpolateColor,
  runOnJS,
  Easing,
} from 'react-native-reanimated';

const { width: screenWidth, height: screenHeight } = Dimensions.get('window');

function App() {
  const deviceColorScheme = useColorScheme();
  const [isDarkMode, setIsDarkMode] = useState(deviceColorScheme === 'dark');
  
  // Animation values
  const themeAnimation = useSharedValue(isDarkMode ? 1 : 0);
  const rippleScale = useSharedValue(0);
  const iconRotation = useSharedValue(0);
  const scaleAnimation = useSharedValue(1);

  const toggleTheme = () => {
    const newTheme = !isDarkMode;
    
    // Start ripple animation
    rippleScale.value = withTiming(1, {
      duration: 600,
      easing: Easing.bezier(0.4, 0, 0.2, 1),
    }, () => {
      // Reset ripple animation after completion
      rippleScale.value = 0;
    });

    // Icon rotation animation
    iconRotation.value = withSpring(iconRotation.value + 360, {
      damping: 15,
      stiffness: 150,
    });

    // Scale animation for button
    scaleAnimation.value = withSpring(0.95, {
      damping: 10,
      stiffness: 200,
    }, () => {
      scaleAnimation.value = withSpring(1, {
        damping: 10,
        stiffness: 200,
      });
    });

    // Theme transition - change theme halfway through ripple animation
    themeAnimation.value = withTiming(newTheme ? 1 : 0, {
      duration: 600,
      easing: Easing.bezier(0.4, 0, 0.2, 1),
    });
    
    // Update theme state halfway through animation
    setTimeout(() => {
      setIsDarkMode(newTheme);
    }, 300);
  };

  // Animated styles
  const animatedContainerStyle = useAnimatedStyle(() => {
    const backgroundColor = interpolateColor(
      themeAnimation.value,
      [0, 1],
      ['#ffffff', '#1a1a1a']
    );
    
    return {
      backgroundColor,
    };
  });

  const animatedTextStyle = useAnimatedStyle(() => {
    const color = interpolateColor(
      themeAnimation.value,
      [0, 1],
      ['#1a1a1a', '#ffffff']
    );
    
    return {
      color,
    };
  });

  const animatedSubtitleStyle = useAnimatedStyle(() => {
    const color = interpolateColor(
      themeAnimation.value,
      [0, 1],
      ['#666666', '#cccccc']
    );
    
    return {
      color,
    };
  });

  const animatedButtonStyle = useAnimatedStyle(() => {
    const backgroundColor = interpolateColor(
      themeAnimation.value,
      [0, 1],
      ['#f0f0f0', '#333333']
    );
    
    const shadowOpacity = interpolateColor(
      themeAnimation.value,
      [0, 1],
      ['rgba(0,0,0,0.1)', 'rgba(255,255,255,0.1)']
    );
    
    return {
      backgroundColor,
      shadowColor: shadowOpacity,
      transform: [{ scale: scaleAnimation.value }],
    };
  });

  const animatedButtonTextStyle = useAnimatedStyle(() => {
    const color = interpolateColor(
      themeAnimation.value,
      [0, 1],
      ['#1a1a1a', '#ffffff']
    );
    
    return {
      color,
      transform: [{ rotateZ: `${iconRotation.value}deg` }],
    };
  });

  const animatedRippleStyle = useAnimatedStyle(() => {
    const scale = rippleScale.value * 4; // Scale to cover entire screen
    const backgroundColor = interpolateColor(
      themeAnimation.value,
      [0, 1],
      ['#1a1a1a', '#ffffff'] // New theme color
    );
    
    return {
      transform: [{ scale }],
      backgroundColor,
    };
  });

  // Update StatusBar when theme changes
  useEffect(() => {
    StatusBar.setBarStyle(isDarkMode ? 'light-content' : 'dark-content', true);
  }, [isDarkMode]);

  return (
    <Animated.View style={[styles.container, animatedContainerStyle]}>
      <StatusBar 
        barStyle={isDarkMode ? 'light-content' : 'dark-content'} 
        backgroundColor="transparent"
        translucent
      />
      
      {/* Animated ripple overlay for transition effect */}
      <Animated.View style={[styles.rippleOverlay, animatedRippleStyle]} />
      
      <View style={styles.titleContainer}>
        <Animated.Text style={[styles.appTitle, animatedTextStyle]}>
          MyShop
        </Animated.Text>
        <Animated.Text style={[styles.subtitle, animatedSubtitleStyle]}>
          Your Shopping Destination
        </Animated.Text>
      </View>

      <TouchableOpacity 
        style={styles.themeToggleContainer}
        onPress={toggleTheme}
        accessible={true}
        accessibilityLabel={`Switch to ${isDarkMode ? 'light' : 'dark'} mode`}
        accessibilityRole="button"
        testID="theme-toggle-button"
      >
        <Animated.View style={[styles.themeToggle, animatedButtonStyle]}>
          <Animated.Text style={[styles.themeToggleText, animatedButtonTextStyle]}>
            {isDarkMode ? '☀️ Light Mode' : '🌙 Dark Mode'}
          </Animated.Text>
        </Animated.View>
      </TouchableOpacity>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  titleContainer: {
    alignItems: 'center',
    paddingHorizontal: 20,
    marginBottom: 60,
  },
  appTitle: {
    fontSize: 48,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 16,
    letterSpacing: 1,
  },
  subtitle: {
    fontSize: 18,
    textAlign: 'center',
    fontWeight: '400',
    letterSpacing: 0.5,
  },
  themeToggleContainer: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  themeToggle: {
    paddingHorizontal: 24,
    paddingVertical: 14,
    borderRadius: 30,
    elevation: 8,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
  },
  themeToggleText: {
    fontSize: 16,
    fontWeight: '600',
    textAlign: 'center',
  },
  rippleOverlay: {
    position: 'absolute',
    width: Math.max(screenWidth, screenHeight) * 0.8,
    height: Math.max(screenWidth, screenHeight) * 0.8,
    borderRadius: Math.max(screenWidth, screenHeight) * 0.4,
    top: screenHeight / 2 - (Math.max(screenWidth, screenHeight) * 0.4),
    left: screenWidth / 2 - (Math.max(screenWidth, screenHeight) * 0.4),
    zIndex: 1000,
    pointerEvents: 'none',
  },
});

export default App;
