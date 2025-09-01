import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import { restartApp } from '../utils/restart';

/**
 * Test component to verify restart functionality
 * This can be used during development to test the restart mechanism
 */
export const RestartTest: React.FC = () => {
  const handleTestRestart = () => {
    Alert.alert(
      'Test Restart',
      'This will test the app restart functionality. Are you sure?',
      [
        {
          text: 'Cancel',
          style: 'cancel',
        },
        {
          text: 'Test Restart',
          onPress: () => {
            console.log('Testing restart functionality...');
            restartApp();
          },
        },
      ]
    );
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Restart Test Component</Text>
      <Text style={styles.description}>
        Use this component to test the app restart functionality during development.
      </Text>
      <TouchableOpacity style={styles.button} onPress={handleTestRestart}>
        <Text style={styles.buttonText}>Test Restart</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 20,
    alignItems: 'center',
    backgroundColor: '#f5f5f5',
    borderRadius: 10,
    margin: 20,
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 10,
    textAlign: 'center',
  },
  description: {
    fontSize: 14,
    textAlign: 'center',
    marginBottom: 20,
    color: '#666',
  },
  button: {
    backgroundColor: '#007AFF',
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 8,
  },
  buttonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
  },
});
