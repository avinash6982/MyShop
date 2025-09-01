import React from 'react';
import { Text, StyleSheet } from 'react-native';

interface SimpleIconProps {
  name: string;
  size?: number;
  color?: string;
}

// Simple text-based icons to avoid SVG dependency issues
const iconMap: { [key: string]: string } = {
  // Navigation icons
  home: '🏠',
  heart: '❤️',
  heartOutline: '🤍',
  settings: '⚙️',
  search: '🔍',
  close: '✕',
  back: '←',
  share: '📤',
  
  // Product icons
  shoppingBag: '🛍️',
  cart: '🛒',
  star: '⭐',
  sparkles: '✨',
  
  // Settings icons
  globe: '🌐',
  sun: '☀️',
  moon: '🌙',
  info: 'ℹ️',
  support: '💬',
  
  // Category icons
  phone: '📱',
  computer: '💻',
  camera: '📷',
  speaker: '🔊',
  gaming: '🎮',
  homeIcon: '🏠',
  health: '💊',
  
  // Feature icons
  truck: '🚚',
  shield: '🛡️',
  refresh: '🔄',
  bell: '🔔',
  
  // Action icons
  plus: '+',
  minus: '-',
  check: '✓',
  chevronRight: '>',
};

export const SimpleIcon: React.FC<SimpleIconProps> = ({ 
  name, 
  size = 24, 
  color = '#000000' 
}) => {
  const icon = iconMap[name] || '?';
  
  return (
    <Text style={[
      styles.icon,
      {
        fontSize: size,
        color: color,
      }
    ]}>
      {icon}
    </Text>
  );
};

const styles = StyleSheet.create({
  icon: {
    textAlign: 'center',
  },
});
