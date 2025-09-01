import React, { useCallback } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  StatusBar,
  TouchableOpacity,
  ScrollView,
} from 'react-native';
import { useTheme } from '../hooks';
import { useLanguage } from '../hooks';
import { spacing, typography, borderRadius, shadows } from '../styles';
import { ThemeToggle } from '../components/ThemeToggle';
import { SimpleIcon } from '../components/SimpleIcons';

interface LanguageOption {
  code: string;
  name: string;
  nativeName: string;
  flag: string;
}

const languages: LanguageOption[] = [
  { code: 'en', name: 'English', nativeName: 'English', flag: '🇺🇸' },
  { code: 'ar', name: 'Arabic', nativeName: 'العربية', flag: '🇸🇦' },
  { code: 'he', name: 'Hebrew', nativeName: 'עברית', flag: '🇮🇱' },
  { code: 'fa', name: 'Persian', nativeName: 'فارسی', flag: '🇮🇷' },
  { code: 'ur', name: 'Urdu', nativeName: 'اردو', flag: '🇵🇰' },
  { code: 'es', name: 'Spanish', nativeName: 'Español', flag: '🇪🇸' },
  { code: 'fr', name: 'French', nativeName: 'Français', flag: '🇫🇷' },
];

export const SettingsScreen: React.FC = () => {
  const { colors: themeColors, isDark, toggleTheme } = useTheme();
  const { currentLanguage, changeLanguage, isRTL } = useLanguage();

  const handleLanguageSelect = useCallback((languageCode: string) => {
    changeLanguage(languageCode as any);
  }, [changeLanguage]);

  const renderSettingItem = (
    iconName: string,
    title: string,
    subtitle?: string,
    onPress?: () => void,
    rightElement?: React.ReactNode,
    showChevron: boolean = true
  ) => (
    <TouchableOpacity
      style={[
        styles.settingItem,
        {
          backgroundColor: themeColors.surface,
          borderBottomColor: themeColors.border,
        },
      ]}
      onPress={onPress}
      disabled={!onPress}
      accessible={true}
      accessibilityLabel={title}
      accessibilityRole="button"
      activeOpacity={0.7}
    >
      <View style={styles.settingItemLeft}>
        <View style={[
          styles.iconContainer,
          { backgroundColor: themeColors.primary + '20' }
        ]}>
          <SimpleIcon 
            name={iconName}
            size={20} 
            color={themeColors.primary} 
          />
        </View>
        <View style={styles.settingText}>
          <Text style={[styles.settingTitle, { color: themeColors.text }]}>
            {title}
          </Text>
          {subtitle && (
            <Text style={[styles.settingSubtitle, { color: themeColors.textSecondary }]}>
              {subtitle}
            </Text>
          )}
        </View>
      </View>
      
      <View style={styles.settingItemRight}>
        {rightElement}
        {showChevron && onPress && (
          <SimpleIcon 
            name="chevronRight"
            size={20} 
            color={themeColors.textSecondary} 
          />
        )}
      </View>
    </TouchableOpacity>
  );

  const renderLanguageOption = (language: LanguageOption) => {
    const isSelected = currentLanguage === language.code;
    
    return (
      <TouchableOpacity
        key={language.code}
        style={[
          styles.languageOption,
          {
            backgroundColor: isSelected ? themeColors.primary + '20' : themeColors.surface,
            borderColor: isSelected ? themeColors.primary : themeColors.border,
          },
        ]}
        onPress={() => handleLanguageSelect(language.code)}
        accessible={true}
        accessibilityLabel={`Select ${language.name} language`}
        accessibilityRole="button"
        activeOpacity={0.7}
      >
        <View style={styles.languageInfo}>
          <Text style={styles.languageFlag}>{language.flag}</Text>
          <View style={styles.languageText}>
            <Text style={[
              styles.languageName,
              { color: themeColors.text }
            ]}>
              {language.nativeName}
            </Text>
            <Text style={[
              styles.languageEnglishName,
              { color: themeColors.textSecondary }
            ]}>
              {language.name}
            </Text>
          </View>
        </View>
        
        {isSelected && (
          <View style={[
            styles.selectedIndicator,
            { backgroundColor: themeColors.primary }
          ]}>
            <Text style={styles.selectedText}>✓</Text>
          </View>
        )}
      </TouchableOpacity>
    );
  };

  return (
    <SafeAreaView style={[
      styles.container,
      { backgroundColor: themeColors.background }
    ]}>
      <StatusBar 
        barStyle={isDark ? 'light-content' : 'dark-content'}
        backgroundColor={themeColors.surface}
      />
      
      {/* Header */}
      <View style={[
        styles.header,
        {
          backgroundColor: themeColors.surface,
          borderBottomColor: themeColors.border,
          shadowColor: themeColors.shadow,
        },
        isDark ? shadows.dark.small : shadows.light.small,
      ]}>
        <View style={[
          styles.headerIcon,
          { backgroundColor: themeColors.primary + '20' }
        ]}>
          <SimpleIcon 
            name="settings"
            size={28} 
            color={themeColors.primary} 
          />
        </View>
        <View style={styles.headerText}>
          <Text style={[styles.headerTitle, { color: themeColors.text }]}>
            Settings
          </Text>
          <Text style={[styles.headerSubtitle, { color: themeColors.textSecondary }]}>
            Customize your experience
          </Text>
        </View>
      </View>

      <ScrollView
        style={styles.scrollView}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Language Section */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: themeColors.text }]}>
            Language & Region
          </Text>
          <View style={[
            styles.sectionContent,
            {
              backgroundColor: themeColors.surface,
              shadowColor: themeColors.shadow,
            },
            isDark ? shadows.dark.small : shadows.light.small,
          ]}>
            {renderSettingItem(
              'globe',
              'Language',
              'Choose your preferred language',
              undefined,
              <Text style={[styles.currentLanguage, { color: themeColors.primary }]}>
                {languages.find(l => l.code === currentLanguage)?.nativeName}
              </Text>,
              false
            )}
          </View>
          
          <View style={[
            styles.languageOptions,
            {
              backgroundColor: themeColors.surface,
              shadowColor: themeColors.shadow,
            },
            isDark ? shadows.dark.small : shadows.light.small,
          ]}>
            {languages.map(renderLanguageOption)}
          </View>
        </View>

        {/* Appearance Section */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: themeColors.text }]}>
            Appearance
          </Text>
          <View style={[
            styles.sectionContent,
            {
              backgroundColor: themeColors.surface,
              shadowColor: themeColors.shadow,
            },
            isDark ? shadows.dark.small : shadows.light.small,
          ]}>
            {renderSettingItem(
              isDark ? 'moon' : 'sun',
              'Theme',
              isDark ? 'Dark mode enabled' : 'Light mode enabled',
              undefined,
              <ThemeToggle size="small" />,
              false
            )}
          </View>
        </View>

        {/* App Info Section */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: themeColors.text }]}>
            App Information
          </Text>
          <View style={[
            styles.sectionContent,
            {
              backgroundColor: themeColors.surface,
              shadowColor: themeColors.shadow,
            },
            isDark ? shadows.dark.small : shadows.light.small,
          ]}>
            {renderSettingItem(
              'info',
              'About MyShop',
              'Version 1.0.0 • Build 1',
              () => console.log('About pressed'),
              undefined,
              true
            )}
            
            {renderSettingItem(
              'star',
              'Rate App',
              'Share your feedback',
              () => console.log('Rate pressed'),
              undefined,
              true
            )}
            
            {renderSettingItem(
              'support',
              'Support',
              'Get help and contact us',
              () => console.log('Support pressed'),
              undefined,
              true
            )}
          </View>
        </View>

        {/* Features Section */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: themeColors.text }]}>
            Features
          </Text>
          <View style={[
            styles.sectionContent,
            {
              backgroundColor: themeColors.surface,
              shadowColor: themeColors.shadow,
            },
            isDark ? shadows.dark.small : shadows.light.small,
          ]}>
            {renderSettingItem(
              'cart',
              'Shopping Cart',
              'Manage your cart items',
              () => console.log('Cart pressed'),
              undefined,
              true
            )}
            
            {renderSettingItem(
              'heart',
              'Favorites',
              'View your saved items',
              () => console.log('Favorites pressed'),
              undefined,
              true
            )}
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.lg,
    borderBottomWidth: 1,
    elevation: 2,
  },
  headerIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing.md,
  },
  headerText: {
    flex: 1,
  },
  headerTitle: {
    fontSize: typography.h2.fontSize,
    fontWeight: '700',
    lineHeight: typography.h2.lineHeight,
  },
  headerSubtitle: {
    fontSize: typography.bodySmall.fontSize,
    fontWeight: '500',
    marginTop: 2,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: spacing.xxl,
  },
  section: {
    marginTop: spacing.lg,
  },
  sectionTitle: {
    fontSize: typography.h3.fontSize,
    fontWeight: '600',
    marginBottom: spacing.md,
    paddingHorizontal: spacing.lg,
  },
  sectionContent: {
    marginHorizontal: spacing.lg,
    borderRadius: borderRadius.lg,
    overflow: 'hidden',
    elevation: 2,
  },
  settingItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    borderBottomWidth: 1,
  },
  settingItemLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  iconContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing.md,
  },
  settingText: {
    flex: 1,
  },
  settingTitle: {
    fontSize: typography.body.fontSize,
    fontWeight: '600',
    lineHeight: typography.body.lineHeight,
  },
  settingSubtitle: {
    fontSize: typography.bodySmall.fontSize,
    marginTop: 2,
    lineHeight: typography.bodySmall.lineHeight,
  },
  settingItemRight: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  currentLanguage: {
    fontSize: typography.body.fontSize,
    fontWeight: '600',
    marginRight: spacing.sm,
  },
  languageOptions: {
    marginHorizontal: spacing.lg,
    marginTop: spacing.sm,
    borderRadius: borderRadius.lg,
    overflow: 'hidden',
    elevation: 2,
  },
  languageOption: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    borderBottomWidth: 1,
  },
  languageInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  languageFlag: {
    fontSize: 24,
    marginRight: spacing.md,
  },
  languageText: {
    flex: 1,
  },
  languageName: {
    fontSize: typography.body.fontSize,
    fontWeight: '600',
    lineHeight: typography.body.lineHeight,
  },
  languageEnglishName: {
    fontSize: typography.bodySmall.fontSize,
    marginTop: 2,
    lineHeight: typography.bodySmall.lineHeight,
  },
  selectedIndicator: {
    width: 24,
    height: 24,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  selectedText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '700',
  },
});
