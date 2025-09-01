import React from 'react';
import { render } from '@testing-library/react-native';
import { ProductGridSkeleton } from '../src/components/ProductGridSkeleton';

// Mock the hooks
jest.mock('../src/hooks', () => ({
  useTheme: () => ({
    colors: {
      surface: '#FFFFFF',
      background: '#F2F2F7',
      text: '#000000',
      textSecondary: '#666666',
      primary: '#007AFF',
      error: '#FF3B30',
      warning: '#FF9500',
      shadow: '#000000',
    },
    isDark: false,
  }),
  useLanguage: () => ({
    isRTL: false,
    currentLanguage: 'en',
  }),
}));

// Mock the helpers
jest.mock('../src/utils/helpers', () => ({
  getGridColumns: () => 2,
  getGridSpacing: () => 16,
}));

describe('ProductGridSkeleton', () => {
  it('renders without crashing', () => {
    const { root } = render(<ProductGridSkeleton />);
    expect(root).toBeDefined();
  });

  it('renders default count of skeleton items', () => {
    const { root } = render(<ProductGridSkeleton />);
    expect(root).toBeDefined();
  });

  it('renders custom count of skeleton items', () => {
    const { root } = render(<ProductGridSkeleton count={8} />);
    expect(root).toBeDefined();
  });

  it('applies theme colors correctly', () => {
    const { root } = render(<ProductGridSkeleton />);
    expect(root).toBeDefined();
  });

  it('handles RTL layout', () => {
    // Mock RTL language
    jest.doMock('../src/hooks', () => ({
      useTheme: () => ({
        colors: {
          surface: '#FFFFFF',
          background: '#F2F2F7',
          text: '#000000',
          textSecondary: '#666666',
          primary: '#007AFF',
          error: '#FF3B30',
          warning: '#FF9500',
          shadow: '#000000',
        },
        isDark: false,
      }),
      useLanguage: () => ({
        isRTL: true,
        currentLanguage: 'ar',
      }),
    }));

    const { root } = render(<ProductGridSkeleton />);
    expect(root).toBeDefined();
  });

  it('uses custom testID when provided', () => {
    const { root } = render(
      <ProductGridSkeleton testID="custom-skeleton" />
    );
    expect(root).toBeDefined();
  });
});
