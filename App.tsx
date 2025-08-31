import React, { useState } from 'react';
import { View, Text, StyleSheet, StatusBar, useColorScheme, TouchableOpacity } from 'react-native';

function App() {
  const deviceColorScheme = useColorScheme();
  const [isDarkMode, setIsDarkMode] = useState(deviceColorScheme === 'dark');

  const toggleTheme = () => {
    setIsDarkMode(!isDarkMode);
  };

  const theme = {
    background: isDarkMode ? '#1a1a1a' : '#ffffff',
    text: isDarkMode ? '#ffffff' : '#1a1a1a',
    subtitle: isDarkMode ? '#cccccc' : '#666666',
    button: isDarkMode ? '#333333' : '#f0f0f0',
    buttonText: isDarkMode ? '#ffffff' : '#1a1a1a',
  };

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      <StatusBar 
        barStyle={isDarkMode ? 'light-content' : 'dark-content'} 
        backgroundColor={theme.background}
      />
      
      <View style={styles.titleContainer}>
        <Text style={[styles.appTitle, { color: theme.text }]}>
          MyShop
        </Text>
        <Text style={[styles.subtitle, { color: theme.subtitle }]}>
          Your Shopping Destination
        </Text>
      </View>

      <TouchableOpacity 
        style={[styles.themeToggle, { backgroundColor: theme.button }]} 
        onPress={toggleTheme}
        accessible={true}
        accessibilityLabel={`Switch to ${isDarkMode ? 'light' : 'dark'} mode`}
        accessibilityRole="button"
      >
        <Text style={[styles.themeToggleText, { color: theme.buttonText }]}>
          {isDarkMode ? '☀️ Light Mode' : '🌙 Dark Mode'}
        </Text>
      </TouchableOpacity>
    </View>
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
  themeToggle: {
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 25,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  themeToggleText: {
    fontSize: 16,
    fontWeight: '600',
  },
});

export default App;
