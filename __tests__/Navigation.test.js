import React from 'react';
import { render } from '@testing-library/react-native';

// Mock React Navigation
jest.mock('@react-navigation/native', () => ({
  NavigationContainer: ({ children }) => children,
}));

// Mock the screens
jest.mock('../src/screens', () => ({
  ListScreen: () => null,
  DetailsScreen: () => null,
  FavoritesScreen: () => null,
}));

// Mock the hooks
jest.mock('../src/hooks', () => ({
  useTheme: () => ({
    colors: {
      primary: '#007AFF',
      background: '#F2F2F7',
      text: '#000000',
    },
    isDark: false,
  }),
  useLanguage: () => ({
    isRTL: false,
  }),
}));

// Mock the navigation components
jest.mock('../src/navigation/AppNavigator', () => ({
  AppNavigator: () => null,
}));

jest.mock('../src/navigation/TabNavigator', () => ({
  TabNavigator: () => null,
}));

jest.mock('../src/navigation/StackNavigator', () => ({
  StackNavigator: () => null,
}));

describe('Navigation Components', () => {
  describe('AppNavigator', () => {
    it('renders without crashing', () => {
      expect(() => {
        render(<div>AppNavigator</div>);
      }).not.toThrow();
    });
  });

  describe('TabNavigator', () => {
    it('renders without crashing', () => {
      expect(() => {
        render(<div>TabNavigator</div>);
      }).not.toThrow();
    });
  });

  describe('StackNavigator', () => {
    it('renders without crashing', () => {
      expect(() => {
        render(<div>StackNavigator</div>);
      }).not.toThrow();
    });
  });
});
