import React, { useCallback } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  TouchableOpacity,
  ScrollView,
} from 'react-native';
import { 
  Cog6ToothIcon,
  GlobeAltIcon,
  SunIcon,
  MoonIcon,
  InformationCircleIcon,
  StarIcon,
  QuestionMarkCircleIcon,
  ShoppingBagIcon,
  HeartIcon
} from 'react-native-heroicons/outline';
import { useTranslation } from 'react-i18next';
import { useTheme } from '../hooks';
import { useLanguage } from '../hooks';
import { spacing, typography, borderRadius, shadows } from '../styles';
import { ThemeToggle } from '../components/ThemeToggle';
import { CustomAppBar } from '../components/CustomAppBar';
import { rtlStyle } from '../utils/rtl';

interface LanguageOption {
  code: string;
  name: string;
  nativeName: string;
}

const languages: LanguageOption[] = [
  { code: 'en', name: 'English', nativeName: 'English' },
  { code: 'ar', name: 'Arabic', nativeName: 'العربية' },
  { code: 'es', name: 'Spanish', nativeName: 'Español' },
  { code: 'fr', name: 'French', nativeName: 'Français' },
];

export const SettingsScreen: React.FC = () => {
  const { t } = useTranslation();
  const { colors: themeColors, isDark, toggleTheme } = useTheme();
  const { currentLanguage, changeLanguage, isRTL } = useLanguage();

  const handleLanguageSelect = useCallback((languageCode: string) => {
    changeLanguage(languageCode as any);
  }, [changeLanguage]);

  const renderSettingItem = (
    icon: React.ReactNode,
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
          flexDirection: isRTL ? 'row-reverse' : 'row',
        },
      ]}
      onPress={onPress}
      disabled={!onPress}
      accessible={true}
      accessibilityLabel={t('accessibility.settingItem', { title })}
      accessibilityRole="button"
      activeOpacity={0.7}
    >
      {/* Right side in RTL, Left side in LTR */}
      <View style={[
        styles.settingItemLeft,
        { flexDirection: isRTL ? 'row-reverse' : 'row' }
      ]}>
        <View style={[
          styles.iconContainer,
          { 
            backgroundColor: themeColors.primary + '20',
            ...rtlStyle.marginHorizontal(0, spacing.md),
          }
        ]}>
          {icon}
        </View>
        <View style={[
          styles.settingText,
          { alignItems: isRTL ? 'flex-end' : 'flex-start' }
        ]}>
          <Text style={[
            styles.settingTitle, 
            { 
              color: themeColors.text,
              textAlign: isRTL ? 'right' : 'left'
            }
          ]}>
            {title}
          </Text>
          {subtitle && (
            <Text style={[
              styles.settingSubtitle, 
              { 
                color: themeColors.textSecondary,
                textAlign: isRTL ? 'right' : 'left'
              }
            ]}>
              {subtitle}
            </Text>
          )}
        </View>
      </View>
      
      {/* Left side in RTL, Right side in LTR */}
      <View style={[
        styles.settingItemRight,
        { flexDirection: isRTL ? 'row-reverse' : 'row' }
      ]}>
        {rightElement}
        {showChevron && onPress && (
          <Cog6ToothIcon 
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
        accessibilityLabel={t('accessibility.languageOption', { name: language.name })}
        accessibilityRole="button"
        activeOpacity={0.7}
      >
        <View style={[
          styles.languageInfo,
          { flexDirection: isRTL ? 'row-reverse' : 'row' }
        ]}>
          <View style={[
            styles.languageText,
            { alignItems: isRTL ? 'flex-end' : 'flex-start' }
          ]}>
            <Text style={[
              styles.languageName,
              { 
                color: themeColors.text,
                textAlign: isRTL ? 'right' : 'left'
              }
            ]}>
              {language.nativeName}
            </Text>
            <Text style={[
              styles.languageEnglishName,
              { 
                color: themeColors.textSecondary,
                textAlign: isRTL ? 'right' : 'left'
              }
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
      
      {/* Custom App Bar */}
      <CustomAppBar
        screenName="Settings"
        onFavoritesPress={() => console.log('Favorites pressed')}
        onNotificationPress={() => console.log('Notifications pressed')}
      />

      <ScrollView
        style={styles.scrollView}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Language Section */}
        <View style={styles.section}>
          <Text style={[
            styles.sectionTitle, 
            { 
              color: themeColors.text,
              textAlign: isRTL ? 'right' : 'left'
            }
          ]}>
            {t('settings.languageAndRegion')}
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
              <GlobeAltIcon size={20} color={themeColors.primary} />,
              t('settings.language'),
              t('settings.chooseLanguage'),
              undefined,
              <Text style={[
                styles.currentLanguage, 
                { 
                  color: themeColors.primary,
                  ...rtlStyle.marginHorizontal(spacing.sm, 0),
                  textAlign: isRTL ? 'right' : 'left'
                }
              ]}>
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
          <Text style={[
            styles.sectionTitle, 
            { 
              color: themeColors.text,
              textAlign: isRTL ? 'right' : 'left'
            }
          ]}>
            {t('settings.appearance')}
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
              isDark ? <MoonIcon size={20} color={themeColors.primary} /> : <SunIcon size={20} color={themeColors.primary} />,
              t('settings.theme'),
              isDark ? t('settings.darkModeEnabled') : t('settings.lightModeEnabled'),
              undefined,
              <ThemeToggle size="small" />,
              false
            )}
          </View>
        </View>

        {/* App Info Section */}
        <View style={styles.section}>
          <Text style={[
            styles.sectionTitle, 
            { 
              color: themeColors.text,
              textAlign: isRTL ? 'right' : 'left'
            }
          ]}>
            {t('settings.appInformation')}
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
              <InformationCircleIcon size={20} color={themeColors.primary} />,
              t('settings.aboutMyShop'),
              t('settings.version'),
              () => console.log('About pressed'),
              undefined,
              true
            )}
            
            {renderSettingItem(
              <StarIcon size={20} color={themeColors.primary} />,
              t('settings.rateApp'),
              t('settings.shareFeedback'),
              () => console.log('Rate pressed'),
              undefined,
              true
            )}
            
            {renderSettingItem(
              <QuestionMarkCircleIcon size={20} color={themeColors.primary} />,
              t('settings.support'),
              t('settings.getHelp'),
              () => console.log('Support pressed'),
              undefined,
              true
            )}
          </View>
        </View>

        {/* Features Section */}
        <View style={styles.section}>
          <Text style={[
            styles.sectionTitle, 
            { 
              color: themeColors.text,
              textAlign: isRTL ? 'right' : 'left'
            }
          ]}>
            {t('settings.features')}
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
              <ShoppingBagIcon size={20} color={themeColors.primary} />,
              t('settings.shoppingCart'),
              t('settings.manageCart'),
              () => console.log('Cart pressed'),
              undefined,
              true
            )}
            
            {renderSettingItem(
              <HeartIcon size={20} color={themeColors.primary} />,
              t('settings.favorites'),
              t('settings.viewSaved'),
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
    marginLeft: spacing.md,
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
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    borderBottomWidth: 1,
  },
  languageInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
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
