import React from 'react';
import { render, fireEvent } from '@testing-library/react-native';
import { CustomAppBar } from '../src/components/CustomAppBar';
import { ThemeProvider } from '../src/contexts/ThemeContext';
import { LanguageProvider } from '../src/contexts/LanguageContext';

// Mock the hooks
jest.mock('../src/hooks', () => ({
  useTheme: () => ({
    colors: {
      surface: '#ffffff',
      border: '#e0e0e0',
      shadow: '#000000',
      primary: '#007AFF',
      secondary: '#FF9500',
      text: '#000000',
      textSecondary: '#666666',
    },
    isDark: false,
  }),
  useLanguage: () => ({
    isRTL: false,
  }),
}));

// Mock the styles
jest.mock('../src/styles', () => ({
  spacing: {
    lg: 16,
    md: 12,
    sm: 8,
  },
  typography: {
    h2: { fontSize: 24, lineHeight: 32 },
    h3: { fontSize: 20, lineHeight: 28 },
    caption: { fontSize: 14, lineHeight: 20 },
  },
  shadows: {
    light: { small: { shadowOpacity: 0.1, shadowRadius: 4, shadowOffset: { width: 0, height: 2 } } },
    dark: { small: { shadowOpacity: 0.1, shadowRadius: 4, shadowOffset: { width: 0, height: 2 } } },
  },
}));

// Mock the utils
jest.mock('../src/utils/rtl', () => ({
  rtlStyle: {
    marginHorizontal: (left: number, right: number) => ({ marginLeft: left, marginRight: right }),
  },
}));

const renderWithProviders = (component) => {
  return render(
    <ThemeProvider>
      <LanguageProvider>
        {component}
      </LanguageProvider>
    </ThemeProvider>
  );
};

describe('CustomAppBar', () => {
  const mockOnFavoritesPress = jest.fn();
  const mockOnNotificationPress = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('renders Products screen with MyShop branding', () => {
    const { getByText } = renderWithProviders(
      <CustomAppBar
        screenName="Products"
        favoritesCount={3}
        onFavoritesPress={mockOnFavoritesPress}
        onNotificationPress={mockOnNotificationPress}
      />
    );

    expect(getByText('MyShop')).toBeTruthy();
    expect(getByText('Discover amazing products')).toBeTruthy();
  });

  it('renders Favorites screen with page name', () => {
    const { getByText } = renderWithProviders(
      <CustomAppBar
        screenName="Favorites"
        favoritesCount={1}
        onFavoritesPress={mockOnFavoritesPress}
        onNotificationPress={mockOnNotificationPress}
      />
    );

    expect(getByText('Favorites')).toBeTruthy();
  });

  it('renders Settings screen with page name', () => {
    const { getByText } = renderWithProviders(
      <CustomAppBar
        screenName="Settings"
        favoritesCount={0}
        onFavoritesPress={mockOnFavoritesPress}
        onNotificationPress={mockOnNotificationPress}
      />
    );

    expect(getByText('Settings')).toBeTruthy();
  });

  it('shows favorites count badge when count > 0', () => {
    const { getByText } = renderWithProviders(
      <CustomAppBar
        screenName="Products"
        favoritesCount={5}
        onFavoritesPress={mockOnFavoritesPress}
        onNotificationPress={mockOnNotificationPress}
      />
    );

    expect(getByText('5')).toBeTruthy();
  });

  it('calls onFavoritesPress when favorites button is pressed', () => {
    const { getByTestId } = renderWithProviders(
      <CustomAppBar
        screenName="Products"
        favoritesCount={2}
        onFavoritesPress={mockOnFavoritesPress}
        onNotificationPress={mockOnNotificationPress}
      />
    );

    fireEvent.press(getByTestId('favorites-button'));
    expect(mockOnFavoritesPress).toHaveBeenCalledTimes(1);
  });

  it('calls onNotificationPress when notification button is pressed', () => {
    const { getByTestId } = renderWithProviders(
      <CustomAppBar
        screenName="Products"
        favoritesCount={0}
        onFavoritesPress={mockOnFavoritesPress}
        onNotificationPress={mockOnNotificationPress}
      />
    );

    fireEvent.press(getByTestId('notifications-button'));
    expect(mockOnNotificationPress).toHaveBeenCalledTimes(1);
  });
});
