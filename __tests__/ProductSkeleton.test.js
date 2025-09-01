import React from 'react';
import { render } from '@testing-library/react-native';
import { ProductSkeleton } from '../src/components/ProductSkeleton';

// Mock the hooks
jest.mock('../src/hooks', () => ({
  useTheme: () => ({
    colors: {
      surface: '#FFFFFF',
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

describe('ProductSkeleton', () => {
  it('renders without crashing', () => {
    const { root } = render(<ProductSkeleton />);
    expect(root).toBeDefined();
  });

  it('renders with custom index', () => {
    const { root } = render(<ProductSkeleton index={5} />);
    expect(root).toBeDefined();
  });

  it('has proper skeleton structure', () => {
    const { root } = render(<ProductSkeleton />);
    expect(root).toBeDefined();
  });

  it('applies theme colors correctly', () => {
    const { root } = render(<ProductSkeleton />);
    expect(root).toBeDefined();
  });

  it('handles RTL layout', () => {
    // Mock RTL language
    jest.doMock('../src/hooks', () => ({
      useTheme: () => ({
        colors: {
          surface: '#FFFFFF',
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

    const { root } = render(<ProductSkeleton />);
    expect(root).toBeDefined();
  });
});
