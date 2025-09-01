import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { View, Text, StyleSheet } from 'react-native';
import { 
  HomeIcon, 
  HeartIcon, 
  Cog6ToothIcon 
} from 'react-native-heroicons/outline';
import { MainTabParamList } from '../types';
import { useTheme } from '../hooks';
import { useLanguage } from '../hooks';

// Import screens
import { ListScreen, FavoritesScreen, SettingsScreen } from '../screens';

const Tab = createBottomTabNavigator<MainTabParamList>();

export const TabNavigator: React.FC = () => {
  const { colors: themeColors, isDark } = useTheme();
  const { isRTL } = useLanguage();

  return (
    <Tab.Navigator
      screenOptions={{
        tabBarStyle: {
          backgroundColor: themeColors.surface,
          borderTopColor: themeColors.border,
          elevation: 8,
          shadowOpacity: 0.1,
          shadowRadius: 8,
          shadowOffset: { width: 0, height: -4 },
          height: 80,
          paddingBottom: 16,
          paddingTop: 8,
        },
        tabBarActiveTintColor: themeColors.primary,
        tabBarInactiveTintColor: themeColors.textSecondary,
        tabBarLabelStyle: {
          fontSize: 12,
          fontWeight: '600',
          marginTop: 4,
        },
        headerShown: false, // Remove default headers
      }}
    >
      <Tab.Screen
        name="List"
        component={ListScreen}
        options={{
          tabBarLabel: 'Products',
          tabBarIcon: ({ color, size, focused }) => (
            <TabIcon 
              iconName="home"
              color={color} 
              size={size} 
              focused={focused}
            />
          ),
        }}
      />
      <Tab.Screen
        name="Favorites"
        component={FavoritesScreen}
        options={{
          tabBarLabel: 'Favorites',
          tabBarIcon: ({ color, size, focused }) => (
            <TabIcon 
              iconName="heart"
              color={color} 
              size={size} 
              focused={focused}
            />
          ),
        }}
      />
      <Tab.Screen
        name="Settings"
        component={SettingsScreen}
        options={{
          tabBarLabel: 'Settings',
          tabBarIcon: ({ color, size, focused }) => (
            <TabIcon 
              iconName="settings"
              color={color} 
              size={size} 
              focused={focused}
            />
          ),
        }}
      />
    </Tab.Navigator>
  );
};

// Modern tab icon component using Heroicons
const TabIcon: React.FC<{ 
  iconName: string; 
  color: string; 
  size: number; 
  focused: boolean;
}> = ({ iconName, color, size, focused }) => {
  const { colors: themeColors } = useTheme();
  
  const renderIcon = () => {
    switch (iconName) {
      case 'home':
        return <HomeIcon size={size * 0.8} color={color} />;
      case 'heart':
        return <HeartIcon size={size * 0.8} color={color} />;
      case 'settings':
        return <Cog6ToothIcon size={size * 0.8} color={color} />;
      default:
        return <HomeIcon size={size * 0.8} color={color} />;
    }
  };
  
  return (
    <View style={[
      styles.tabIconContainer,
      focused && {
        backgroundColor: themeColors.primary + '20',
        borderRadius: 20,
        padding: 8,
      }
    ]}>
      {renderIcon()}
    </View>
  );
};

const styles = StyleSheet.create({
  tabIconContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    padding: 4,
  },
});
