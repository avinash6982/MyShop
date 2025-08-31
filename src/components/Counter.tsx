import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import Animated, {
  useAnimatedStyle,
  interpolateColor,
  SharedValue,
} from 'react-native-reanimated';
import { useAppDispatch, useAppSelector } from '../hooks/redux';
import { increment, decrement, reset, incrementByAmount } from '../store/slices/counterSlice';

interface CounterProps {
  isDarkMode: boolean;
  themeAnimation: SharedValue<number>;
}

export const Counter: React.FC<CounterProps> = ({ isDarkMode, themeAnimation }) => {
  const dispatch = useAppDispatch();
  const count = useAppSelector((state) => state.counter.value);

  // Animated styles for theme transitions
  const animatedContainerStyle = useAnimatedStyle(() => {
    const backgroundColor = interpolateColor(
      themeAnimation.value,
      [0, 1],
      ['#f8f9fa', '#2c2c2c']
    );
    
    const borderColor = interpolateColor(
      themeAnimation.value,
      [0, 1],
      ['#e9ecef', '#495057']
    );
    
    return {
      backgroundColor,
      borderColor,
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

  const animatedButtonStyle = useAnimatedStyle(() => {
    const backgroundColor = interpolateColor(
      themeAnimation.value,
      [0, 1],
      ['#007bff', '#0056b3']
    );
    
    return {
      backgroundColor,
    };
  });

  const animatedResetButtonStyle = useAnimatedStyle(() => {
    const backgroundColor = interpolateColor(
      themeAnimation.value,
      [0, 1],
      ['#dc3545', '#c82333']
    );
    
    return {
      backgroundColor,
    };
  });

  const animatedSpecialButtonStyle = useAnimatedStyle(() => {
    const backgroundColor = interpolateColor(
      themeAnimation.value,
      [0, 1],
      ['#28a745', '#1e7e34']
    );
    
    return {
      backgroundColor,
    };
  });

  return (
    <Animated.View style={[styles.container, animatedContainerStyle]}>
      <Animated.Text style={[styles.title, animatedTextStyle]}>
        Redux Counter
      </Animated.Text>
      
      <Animated.Text style={[styles.countText, animatedTextStyle]}>
        {count}
      </Animated.Text>
      
      <View style={styles.buttonRow}>
        <TouchableOpacity
          style={styles.buttonWrapper}
          onPress={() => dispatch(decrement())}
          accessible={true}
          accessibilityLabel="Decrement counter"
          accessibilityRole="button"
          testID="decrement-button"
        >
          <Animated.View style={[styles.button, animatedButtonStyle]}>
            <Text style={styles.buttonText}>-</Text>
          </Animated.View>
        </TouchableOpacity>
        
        <TouchableOpacity
          style={styles.buttonWrapper}
          onPress={() => dispatch(increment())}
          accessible={true}
          accessibilityLabel="Increment counter"
          accessibilityRole="button"
          testID="increment-button"
        >
          <Animated.View style={[styles.button, animatedButtonStyle]}>
            <Text style={styles.buttonText}>+</Text>
          </Animated.View>
        </TouchableOpacity>
      </View>
      
      <View style={styles.buttonRow}>
        <TouchableOpacity
          style={styles.buttonWrapper}
          onPress={() => dispatch(incrementByAmount(5))}
          accessible={true}
          accessibilityLabel="Add 5 to counter"
          accessibilityRole="button"
          testID="add-five-button"
        >
          <Animated.View style={[styles.specialButton, animatedSpecialButtonStyle]}>
            <Text style={styles.buttonText}>+5</Text>
          </Animated.View>
        </TouchableOpacity>
        
        <TouchableOpacity
          style={styles.buttonWrapper}
          onPress={() => dispatch(reset())}
          accessible={true}
          accessibilityLabel="Reset counter to zero"
          accessibilityRole="button"
          testID="reset-button"
        >
          <Animated.View style={[styles.resetButton, animatedResetButtonStyle]}>
            <Text style={styles.buttonText}>Reset</Text>
          </Animated.View>
        </TouchableOpacity>
      </View>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginTop: 30,
    padding: 20,
    borderRadius: 15,
    borderWidth: 1,
    alignItems: 'center',
    minWidth: 250,
  },
  title: {
    fontSize: 20,
    fontWeight: '600',
    marginBottom: 15,
  },
  countText: {
    fontSize: 48,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  buttonRow: {
    flexDirection: 'row',
    marginBottom: 10,
  },
  buttonWrapper: {
    marginHorizontal: 5,
  },
  button: {
    width: 50,
    height: 50,
    borderRadius: 25,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 3,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
  },
  specialButton: {
    paddingHorizontal: 15,
    height: 50,
    borderRadius: 25,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 3,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
  },
  resetButton: {
    paddingHorizontal: 15,
    height: 50,
    borderRadius: 25,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 3,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
  },
  buttonText: {
    color: '#ffffff',
    fontSize: 18,
    fontWeight: 'bold',
  },
});
