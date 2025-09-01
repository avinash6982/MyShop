import AsyncStorage from '@react-native-async-storage/async-storage';
import { Product } from '../types';

// Storage keys
export const STORAGE_KEYS = {
  FAVORITES: 'myshop_favorites',
  THEME: 'myshop_theme',
  LANGUAGE: 'myshop_language',
  USER_PREFERENCES: 'myshop_user_preferences',
} as const;

// Storage error class
export class StorageError extends Error {
  constructor(message: string, public code?: string) {
    super(message);
    this.name = 'StorageError';
  }
}

// Generic storage functions
export const storage = {
  // Set item
  async setItem<T>(key: string, value: T): Promise<void> {
    try {
      const jsonValue = JSON.stringify(value);
      await AsyncStorage.setItem(key, jsonValue);
    } catch (error) {
      throw new StorageError(
        `Failed to save data for key "${key}": ${error instanceof Error ? error.message : 'Unknown error'}`
      );
    }
  },

  // Get item
  async getItem<T>(key: string, defaultValue?: T): Promise<T | null> {
    try {
      const jsonValue = await AsyncStorage.getItem(key);
      if (jsonValue !== null) {
        return JSON.parse(jsonValue) as T;
      }
      return defaultValue || null;
    } catch (error) {
      console.warn(`Failed to read data for key "${key}": ${error instanceof Error ? error.message : 'Unknown error'}`);
      return defaultValue || null;
    }
  },

  // Remove item
  async removeItem(key: string): Promise<void> {
    try {
      await AsyncStorage.removeItem(key);
    } catch (error) {
      throw new StorageError(
        `Failed to remove data for key "${key}": ${error instanceof Error ? error.message : 'Unknown error'}`
      );
    }
  },

  // Clear all data
  async clear(): Promise<void> {
    try {
      await AsyncStorage.clear();
    } catch (error) {
      throw new StorageError(
        `Failed to clear storage: ${error instanceof Error ? error.message : 'Unknown error'}`
      );
    }
  },

  // Get all keys
  async getAllKeys(): Promise<string[]> {
    try {
      const keys = await AsyncStorage.getAllKeys();
      return Array.from(keys);
    } catch (error) {
      throw new StorageError(
        `Failed to get storage keys: ${error instanceof Error ? error.message : 'Unknown error'}`
      );
    }
  },

  // Check if key exists
  async hasKey(key: string): Promise<boolean> {
    try {
      const keys = await AsyncStorage.getAllKeys();
      return keys.includes(key);
    } catch (error) {
      console.warn(`Failed to check if key "${key}" exists: ${error instanceof Error ? error.message : 'Unknown error'}`);
      return false;
    }
  },
};

// Favorites storage functions
export const favoritesStorage = {
  // Save favorites
  async saveFavorites(favorites: Product[]): Promise<void> {
    await storage.setItem(STORAGE_KEYS.FAVORITES, favorites);
  },

  // Load favorites
  async loadFavorites(): Promise<Product[]> {
    const favorites = await storage.getItem<Product[]>(STORAGE_KEYS.FAVORITES);
    return favorites || [];
  },

  // Add to favorites
  async addToFavorites(product: Product): Promise<void> {
    const favorites = await this.loadFavorites();
    const exists = favorites.some(fav => fav.id === product.id);
    
    if (!exists) {
      favorites.push(product);
      await this.saveFavorites(favorites);
    }
  },

  // Remove from favorites
  async removeFromFavorites(productId: string): Promise<void> {
    const favorites = await this.loadFavorites();
    const filtered = favorites.filter(fav => fav.id !== productId);
    await this.saveFavorites(filtered);
  },

  // Check if product is favorited
  async isFavorited(productId: string): Promise<boolean> {
    const favorites = await this.loadFavorites();
    return favorites.some(fav => fav.id === productId);
  },

  // Clear all favorites
  async clearFavorites(): Promise<void> {
    await storage.removeItem(STORAGE_KEYS.FAVORITES);
  },
};

// Theme storage functions
export const themeStorage = {
  // Save theme preference
  async saveTheme(isDark: boolean): Promise<void> {
    await storage.setItem(STORAGE_KEYS.THEME, isDark);
  },

  // Load theme preference
  async loadTheme(): Promise<boolean> {
    const theme = await storage.getItem<boolean>(STORAGE_KEYS.THEME);
    return theme ?? false; // Default to light theme
  },
};

// Language storage functions
export const languageStorage = {
  // Save language preference
  async saveLanguage(language: string): Promise<void> {
    await storage.setItem(STORAGE_KEYS.LANGUAGE, language);
  },

  // Load language preference
  async loadLanguage(): Promise<string> {
    const language = await storage.getItem<string>(STORAGE_KEYS.LANGUAGE);
    return language ?? 'en'; // Default to English
  },
};

// User preferences storage
export const userPreferencesStorage = {
  // Save user preferences
  async savePreferences(preferences: Record<string, any>): Promise<void> {
    await storage.setItem(STORAGE_KEYS.USER_PREFERENCES, preferences);
  },

  // Load user preferences
  async loadPreferences(): Promise<Record<string, any>> {
    const preferences = await storage.getItem<Record<string, any>>(STORAGE_KEYS.USER_PREFERENCES);
    return preferences || {};
  },

  // Update specific preference
  async updatePreference(key: string, value: any): Promise<void> {
    const preferences = await this.loadPreferences();
    preferences[key] = value;
    await this.savePreferences(preferences);
  },

  // Get specific preference
  async getPreference(key: string, defaultValue?: any): Promise<any> {
    const preferences = await this.loadPreferences();
    return preferences[key] ?? defaultValue;
  },
};

// Migration utilities for future updates
export const storageMigration = {
  // Check if migration is needed
  async needsMigration(): Promise<boolean> {
    // Add migration logic here when needed
    return false;
  },

  // Perform migration
  async migrate(): Promise<void> {
    // Add migration logic here when needed
    console.log('No migration needed');
  },
};
