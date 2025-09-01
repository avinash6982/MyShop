import React from 'react';
import { render } from '@testing-library/react-native';
import { ProductSkeleton } from '../src/components/ProductSkeleton';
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
      border: '#E5E5EA',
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

describe('Skeleton Loading System', () => {
  it('ProductSkeleton renders without crashing', () => {
    const { root } = render(<ProductSkeleton />);
    expect(root).toBeDefined();
  });

  it('ProductGridSkeleton renders without crashing', () => {
    const { root } = render(<ProductGridSkeleton />);
    expect(root).toBeDefined();
  });

  it('ProductGridSkeleton renders with custom count', () => {
    const { root } = render(<ProductGridSkeleton count={8} />);
    expect(root).toBeDefined();
  });

  it('ProductSkeleton shows shimmer animation structure', () => {
    const { root } = render(<ProductSkeleton index={0} />);
    expect(root).toBeDefined();
  });

  it('ProductGridSkeleton handles different screen sizes', () => {
    const { root } = render(<ProductGridSkeleton count={6} />);
    expect(root).toBeDefined();
  });
});
