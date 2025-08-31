import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Modal,
  FlatList,
  Dimensions,
} from 'react-native';
import { useTranslation } from 'react-i18next';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  interpolateColor,
  withSpring,
  Easing,
} from 'react-native-reanimated';
import { useLanguage, type LanguageInfo, type SupportedLanguage } from '../contexts/LanguageContext';
import { rtlStyle } from '../utils/rtl.web';

interface LanguageSwitchProps {
  isDarkMode: boolean;
  themeAnimation: Animated.SharedValue<number>;
}

const { width: screenWidth } = Dimensions.get('window');

export const LanguageSwitch: React.FC<LanguageSwitchProps> = ({
  isDarkMode,
  themeAnimation,
}) => {
  const { t } = useTranslation();
  const { currentLanguage, availableLanguages, changeLanguage, getCurrentLanguageInfo, isRTL } = useLanguage();
  const [isModalVisible, setIsModalVisible] = useState(false);
  
  // Animation values
  const modalAnimation = useSharedValue(0);
  const buttonPressAnimation = useSharedValue(0);

  const handleOpenModal = () => {
    setIsModalVisible(true);
    modalAnimation.value = withTiming(1, {
      duration: 300,
      easing: Easing.out(Easing.cubic),
    });
  };

  const handleCloseModal = () => {
    modalAnimation.value = withTiming(0, {
      duration: 250,
      easing: Easing.in(Easing.cubic),
    });
    
    setTimeout(() => {
      setIsModalVisible(false);
    }, 250);
  };

  const handleLanguageSelect = async (language: SupportedLanguage) => {
    if (language !== currentLanguage) {
      await changeLanguage(language);
    }
    handleCloseModal();
  };

  const handleButtonPress = () => {
    // Add press animation
    buttonPressAnimation.value = withSpring(1, {
      damping: 15,
      stiffness: 300,
    });
    
    setTimeout(() => {
      buttonPressAnimation.value = withSpring(0, {
        damping: 15,
        stiffness: 300,
      });
    }, 150);
    
    handleOpenModal();
  };

  // Animated styles for main button
  const animatedButtonStyle = useAnimatedStyle(() => {
    const backgroundColor = interpolateColor(
      themeAnimation.value,
      [0, 1],
      ['#f0f0f0', '#333333']
    );
    
    const shadowColor = interpolateColor(
      themeAnimation.value,
      [0, 1],
      ['rgba(0,0,0,0.1)', 'rgba(255,255,255,0.1)']
    );

    const scale = 1 - buttonPressAnimation.value * 0.05;
    
    return {
      backgroundColor,
      shadowColor,
      transform: [{ scale }],
    };
  });

  const animatedButtonTextStyle = useAnimatedStyle(() => {
    const color = interpolateColor(
      themeAnimation.value,
      [0, 1],
      ['#1a1a1a', '#ffffff']
    );
    
    return { color };
  });

  // Modal animations
  const animatedModalStyle = useAnimatedStyle(() => {
    const opacity = modalAnimation.value;
    const translateY = (1 - modalAnimation.value) * 50;
    
    return {
      opacity,
      transform: [{ translateY }],
    };
  });

  const animatedBackdropStyle = useAnimatedStyle(() => {
    const backgroundColor = interpolateColor(
      modalAnimation.value,
      [0, 1],
      ['rgba(0,0,0,0)', 'rgba(0,0,0,0.5)']
    );
    
    return { backgroundColor };
  });

  const renderLanguageItem = ({ item }: { item: LanguageInfo }) => {
    const isSelected = item.code === currentLanguage;
    
    return (
      <TouchableOpacity
        style={[
          styles.languageItem,
          isSelected && styles.selectedLanguageItem,
          { backgroundColor: isDarkMode ? '#2a2a2a' : '#ffffff' }
        ]}
        onPress={() => handleLanguageSelect(item.code)}
        accessible={true}
        accessibilityLabel={t('language.switchTo', { language: item.nativeName })}
        accessibilityRole="button"
        testID={`language-option-${item.code}`}
      >
        <View style={[
          styles.languageItemContent,
          { flexDirection: rtlStyle.flexDirection('row') as any }
        ]}>
          <Text style={styles.languageFlag}>{item.flag}</Text>
          <View style={[
            styles.languageTextContainer,
            isRTL && { alignItems: 'flex-end' }
          ]}>
            <Text style={[
              styles.languageName,
              { 
                color: isDarkMode ? '#ffffff' : '#1a1a1a',
                textAlign: rtlStyle.textAlign(item.isRTL ? 'right' : 'left') as any,
              }
            ]}>
              {item.nativeName}
            </Text>
            <Text style={[
              styles.languageSubtext,
              { 
                color: isDarkMode ? '#cccccc' : '#666666',
                textAlign: rtlStyle.textAlign(item.isRTL ? 'right' : 'left') as any,
              }
            ]}>
              {item.name}
            </Text>
          </View>
          {isSelected && (
            <Text style={styles.checkmark}>✓</Text>
          )}
        </View>
      </TouchableOpacity>
    );
  };

  const currentLangInfo = getCurrentLanguageInfo();

  return (
    <>
      <TouchableOpacity
        style={styles.languageToggleContainer}
        onPress={handleButtonPress}
        accessible={true}
        accessibilityLabel={t('accessibility.languageToggle')}
        accessibilityRole="button"
        testID="language-toggle-button"
      >
        <Animated.View style={[styles.languageToggle, animatedButtonStyle]}>
          <Text style={styles.languageFlag}>{currentLangInfo.flag}</Text>
          <Animated.Text style={[styles.languageToggleText, animatedButtonTextStyle]}>
            {currentLangInfo.nativeName}
          </Animated.Text>
        </Animated.View>
      </TouchableOpacity>

      <Modal
        visible={isModalVisible}
        transparent={true}
        animationType="none"
        onRequestClose={handleCloseModal}
        statusBarTranslucent={true}
      >
        <Animated.View style={[styles.modalBackdrop, animatedBackdropStyle]}>
          <TouchableOpacity
            style={styles.modalBackdropTouch}
            onPress={handleCloseModal}
            activeOpacity={1}
          />
          
          <Animated.View style={[
            styles.modalContent,
            animatedModalStyle,
            { backgroundColor: isDarkMode ? '#1a1a1a' : '#ffffff' }
          ]}>
            <View style={styles.modalHeader}>
              <Text style={[
                styles.modalTitle,
                { 
                  color: isDarkMode ? '#ffffff' : '#1a1a1a',
                  textAlign: rtlStyle.textAlign('center') as any,
                }
              ]}>
                {t('language.select')}
              </Text>
            </View>
            
            <FlatList
              data={availableLanguages}
              renderItem={renderLanguageItem}
              keyExtractor={(item) => item.code}
              style={styles.languageList}
              showsVerticalScrollIndicator={false}
            />
          </Animated.View>
        </Animated.View>
      </Modal>
    </>
  );
};

const styles = StyleSheet.create({
  languageToggleContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 20,
  },
  languageToggle: {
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
  languageFlag: {
    fontSize: 18,
    marginRight: 8,
  },
  languageToggleText: {
    fontSize: 14,
    fontWeight: '600',
  },
  modalBackdrop: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalBackdropTouch: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },
  modalContent: {
    width: screenWidth * 0.8,
    maxWidth: 320,
    borderRadius: 16,
    overflow: 'hidden',
    elevation: 20,
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.25,
    shadowRadius: 20,
  },
  modalHeader: {
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255, 255, 255, 0.1)',
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  languageList: {
    maxHeight: 250,
  },
  languageItem: {
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255, 255, 255, 0.05)',
  },
  selectedLanguageItem: {
    backgroundColor: 'rgba(0, 122, 255, 0.1)',
  },
  languageItemContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  languageTextContainer: {
    flex: 1,
    marginLeft: 12,
  },
  languageName: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 2,
  },
  languageSubtext: {
    fontSize: 14,
    opacity: 0.8,
  },
  checkmark: {
    fontSize: 18,
    color: '#007AFF',
    fontWeight: 'bold',
  },
});
