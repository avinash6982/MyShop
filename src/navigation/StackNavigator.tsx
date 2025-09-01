import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import { RootStackParamList } from '../types';
import { useTheme } from '../hooks';
import { colors } from '../styles/theme';

// Import screens
import { ListScreen, DetailsScreen } from '../screens';
import { TabNavigator } from './TabNavigator';

const Stack = createStackNavigator<RootStackParamList>();

export const StackNavigator: React.FC = () => {
  const { colors: themeColors, isDark } = useTheme();

  return (
    <Stack.Navigator
      initialRouteName="MainTabs"
      screenOptions={{
        headerStyle: {
          backgroundColor: isDark ? themeColors.background : themeColors.surface,
          elevation: 0,
          shadowOpacity: 0,
        },
        headerTintColor: isDark ? themeColors.text : themeColors.text,
        headerTitleStyle: {
          fontWeight: '600',
        },
        cardStyle: {
          backgroundColor: isDark ? themeColors.background : themeColors.background,
        },
      }}
    >
      <Stack.Screen
        name="MainTabs"
        component={TabNavigator}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="ProductDetails"
        component={DetailsScreen}
        options={({ route }) => ({
          title: 'Product Details',
          headerShown: false,
        })}
      />
    </Stack.Navigator>
  );
};
