import React, { useCallback, useEffect, useRef } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Dimensions,
  Animated,
} from 'react-native';
import { useTranslation } from 'react-i18next';
import { useTheme } from '../hooks';
import { useLanguage } from '../hooks';
import { colors, spacing, borderRadius, typography } from '../styles';

interface LanguageSwitchProps {
  onLanguageChange?: (language: string) => void;
}

const { width: screenWidth } = Dimensions.get('window');
const isMobile = screenWidth < 768;

export const LanguageSwitch: React.FC<LanguageSwitchProps> = ({
  onLanguageChange,
}) => {
  const { t } = useTranslation();
  const { colors: themeColors, isDark } = useTheme();
  const { currentLanguage, changeLanguage, availableLanguages } = useLanguage();
  
  const themeAnimation = useRef(new Animated.Value(0)).current;
  const buttonPressAnimation = useRef(new Animated.Value(0)).current;

  const handleLanguageChange = useCallback(async (language: string) => {
    try {
      await changeLanguage(language as any);
      if (onLanguageChange) {
        onLanguageChange(language);
      }
    } catch (error) {
      console.error('Error changing language:', error);
    }
  }, [changeLanguage, onLanguageChange]);

  const handlePress = useCallback(() => {
    // Animate button press
    Animated.sequence([
      Animated.timing(buttonPressAnimation, {
        toValue: 1,
        duration: 100,
        useNativeDriver: true,
      }),
      Animated.timing(buttonPressAnimation, {
        toValue: 0,
        duration: 100,
        useNativeDriver: true,
      }),
    ]).start();
  }, [buttonPressAnimation]);

  const buttonScale = buttonPressAnimation.interpolate({
    inputRange: [0, 1],
    outputRange: [1, 0.95],
  });

  const currentLanguageInfo = availableLanguages.find(lang => lang.code === currentLanguage);

  return (
    <TouchableOpacity
      style={[
        styles.container,
        {
          backgroundColor: themeColors.surface,
          borderColor: themeColors.border,
        },
      ]}
      onPress={handlePress}
      activeOpacity={0.7}
      accessible={true}
      accessibilityLabel={t('accessibility.currentLanguage', { language: currentLanguageInfo?.nativeName || currentLanguage })}
      accessibilityRole="button"
      testID="language-switch-button"
    >
      <Animated.View style={[styles.buttonContent, { transform: [{ scale: buttonScale }] }]}>
        <Text style={[styles.flag, { fontSize: isMobile ? 20 : 24 }]}>
          {currentLanguageInfo?.flag || '🌐'}
        </Text>
        <Text
          style={[
            styles.languageText,
            {
              color: themeColors.text,
              fontSize: isMobile ? typography.bodySmall.fontSize : typography.body.fontSize,
            },
          ]}
        >
          {currentLanguageInfo?.nativeName || currentLanguage}
        </Text>
      </Animated.View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 25,
    elevation: 6,
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.12,
    shadowRadius: 6,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
  },
  buttonContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  flag: {
    marginRight: 8,
  },
  languageText: {
    fontWeight: '600',
  },
});
