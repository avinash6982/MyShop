import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { useTranslation } from 'react-i18next';
import { Provider } from 'react-redux';
import { store } from './src/store';
import { LanguageProvider, useLanguage } from './src/contexts/LanguageContext';
import { ThemeProvider } from './src/contexts/ThemeContext';

import { ProductGrid } from './src/components/ProductGrid.web';
import { SearchBar } from './src/components/SearchBar';
import { CategoryFilter } from './src/components/CategoryFilter';
import { useProducts } from './src/hooks/useProducts';
import { useFavorites } from './src/hooks/useFavorites';
import './src/i18n';



function AppContent() {
  const { t } = useTranslation();
  const { isRTL } = useLanguage();
  const [isDarkMode, setIsDarkMode] = useState(false); // Default to light mode on web

  const containerStyle = {
    ...styles.container,
    backgroundColor: isDarkMode ? '#1a1a1a' : '#ffffff',
  };

  const textStyle = {
    ...styles.appTitle,
    color: isDarkMode ? '#ffffff' : '#1a1a1a',
  };

  const subtitleStyle = {
    ...styles.subtitle,
    color: isDarkMode ? '#cccccc' : '#666666',
  };

  return (
    <ScrollView style={containerStyle} contentContainerStyle={styles.contentContainer}>
      <View style={[
        styles.titleContainer,
        { writingDirection: isRTL ? 'rtl' : 'ltr' } as any
      ]}>
        <Text style={[textStyle, { textAlign: 'center' }]}>
          {t('app.title')}
        </Text>
        <Text style={[subtitleStyle, { textAlign: 'center' }]}>
          {t('app.subtitle')}
        </Text>
      </View>

      {/* Web-specific product display without navigation */}
      <WebProductDisplay isDarkMode={isDarkMode} />
    </ScrollView>
  );
}

// Web-specific product display component that doesn't use navigation
function WebProductDisplay({ isDarkMode }: { isDarkMode: boolean }) {
  const { t } = useTranslation();
  const { products, loading, error, searchQuery, setSearchQuery, advancedFilter } = useProducts();
  const { favorites, addToFavorites, removeFromFavorites, isFavorited } = useFavorites();
  const [selectedCategory, setSelectedCategory] = useState('all');

  const handleCategorySelect = (categoryId: string) => {
    setSelectedCategory(categoryId);
    if (categoryId === 'all') {
      advancedFilter({ category: undefined });
    } else {
      advancedFilter({ category: categoryId });
    }
  };

  const handleFavoriteToggle = (product: any) => {
    if (isFavorited(product.id)) {
      removeFromFavorites(product.id);
    } else {
      addToFavorites(product);
    }
  };

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <Text style={[styles.loadingText, { color: isDarkMode ? '#ffffff' : '#1a1a1a' }]}>
          {t('common.loading')}
        </Text>
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.errorContainer}>
        <Text style={[styles.errorText, { color: isDarkMode ? '#ff6b6b' : '#e74c3c' }]}>
          {t('common.error')}
        </Text>
      </View>
    );
  }

  return (
    <View style={styles.productSection}>
      <Text style={[styles.sectionTitle, { color: isDarkMode ? '#ffffff' : '#1a1a1a' }]}>
        {t('products.title')}
      </Text>
      
      <SearchBar
        onSearch={setSearchQuery}
        placeholder={t('search.placeholder')}
        initialValue={searchQuery}
      />
      
      <CategoryFilter
        selectedCategory={selectedCategory}
        onCategorySelect={handleCategorySelect}
        products={products}
      />
      
      <ProductGrid
        products={products}
        onFavoriteToggle={handleFavoriteToggle}
        isFavorited={isFavorited}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffffff',
  },
  contentContainer: {
    paddingHorizontal: 20,
    paddingVertical: 40,
  },
  titleContainer: {
    alignItems: 'center',
    paddingHorizontal: 20,
    marginBottom: 40,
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

  productSection: {
    marginTop: 40,
  },
  sectionTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 20,
  },
  loadingContainer: {
    alignItems: 'center',
    padding: 40,
  },
  loadingText: {
    fontSize: 18,
    fontWeight: '500',
  },
  errorContainer: {
    alignItems: 'center',
    padding: 40,
  },
  errorText: {
    fontSize: 18,
    fontWeight: '500',
  },
});

function App() {
  return (
    <Provider store={store}>
      <LanguageProvider>
        <ThemeProvider>
          <AppContent />
        </ThemeProvider>
      </LanguageProvider>
    </Provider>
  );
}

export default App;
