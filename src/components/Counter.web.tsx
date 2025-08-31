import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { useAppDispatch, useAppSelector } from '../hooks/redux';
import { increment, decrement, reset, incrementByAmount } from '../store/slices/counterSlice';

interface CounterProps {
  isDarkMode: boolean;
  themeAnimation: { value: number };
}

export const Counter: React.FC<CounterProps> = ({ isDarkMode, themeAnimation }) => {
  const dispatch = useAppDispatch();
  const count = useAppSelector((state) => state.counter.value);

  // Simple styles based on theme
  const containerStyle = {
    ...styles.container,
    backgroundColor: isDarkMode ? '#2c2c2c' : '#f8f9fa',
    borderColor: isDarkMode ? '#495057' : '#e9ecef',
  };

  const textStyle = {
    ...styles.title,
    color: isDarkMode ? '#ffffff' : '#1a1a1a',
  };

  const countTextStyle = {
    ...styles.countText,
    color: isDarkMode ? '#ffffff' : '#1a1a1a',
  };

  const buttonStyle = {
    ...styles.button,
    backgroundColor: '#007bff',
  };

  const specialButtonStyle = {
    ...styles.specialButton,
    backgroundColor: '#28a745',
  };

  const resetButtonStyle = {
    ...styles.resetButton,
    backgroundColor: '#dc3545',
  };

  return (
    <View style={containerStyle}>
      <Text style={textStyle}>
        Redux Counter
      </Text>
      
      <Text style={countTextStyle}>
        {count}
      </Text>
      
      <View style={styles.buttonRow}>
        <TouchableOpacity
          style={styles.buttonWrapper}
          onPress={() => dispatch(decrement())}
          accessible={true}
          accessibilityLabel="Decrement counter"
          accessibilityRole="button"
          testID="decrement-button"
        >
          <View style={buttonStyle}>
            <Text style={styles.buttonText}>-</Text>
          </View>
        </TouchableOpacity>
        
        <TouchableOpacity
          style={styles.buttonWrapper}
          onPress={() => dispatch(increment())}
          accessible={true}
          accessibilityLabel="Increment counter"
          accessibilityRole="button"
          testID="increment-button"
        >
          <View style={buttonStyle}>
            <Text style={styles.buttonText}>+</Text>
          </View>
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
          <View style={specialButtonStyle}>
            <Text style={styles.buttonText}>+5</Text>
          </View>
        </TouchableOpacity>
        
        <TouchableOpacity
          style={styles.buttonWrapper}
          onPress={() => dispatch(reset())}
          accessible={true}
          accessibilityLabel="Reset counter to zero"
          accessibilityRole="button"
          testID="reset-button"
        >
          <View style={resetButtonStyle}>
            <Text style={styles.buttonText}>Reset</Text>
          </View>
        </TouchableOpacity>
      </View>
    </View>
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
