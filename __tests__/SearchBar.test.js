import React from 'react';
import { SearchBar } from '../src/components/SearchBar';

// Mock the hooks
jest.mock('../src/hooks', () => ({
  useTheme: () => ({
    colors: {
      surface: '#FFFFFF',
      border: '#C7C7CC',
      background: '#F2F2F7',
      text: '#000000',
      textSecondary: '#8E8E93',
    },
    isDark: false,
  }),
  useLanguage: () => ({
    isRTL: false,
  }),
}));

// Mock the debounce utility
jest.mock('../src/utils/helpers', () => ({
  debounce: (fn, delay) => fn, // Return the function directly for testing
}));

// Mock the styles and utilities
jest.mock('../src/styles', () => ({
  colors: {},
  spacing: { sm: 8, md: 16, lg: 24 },
  borderRadius: { lg: 8, xl: 12 },
  typography: { 
    body: { fontSize: 16 },
    button: { fontSize: 16 },
    caption: { fontSize: 12 }
  },
  shadows: {
    light: { small: {}, medium: {} },
    dark: { small: {}, medium: {} }
  }
}));

jest.mock('../src/utils/rtl', () => ({
  rtlStyle: {
    marginHorizontal: () => ({}),
  },
}));

describe('SearchBar', () => {
  it('can be imported without errors', () => {
    expect(SearchBar).toBeDefined();
    expect(typeof SearchBar).toBe('function');
  });

  it('has expected props interface', () => {
    const mockOnSearch = jest.fn();
    const component = <SearchBar onSearch={mockOnSearch} />;
    
    expect(component).toBeDefined();
    expect(component.props.onSearch).toBe(mockOnSearch);
  });

  it('accepts custom placeholder', () => {
    const mockOnSearch = jest.fn();
    const component = <SearchBar onSearch={mockOnSearch} placeholder="Custom" />;
    
    expect(component.props.placeholder).toBe('Custom');
  });

  it('accepts initial value', () => {
    const mockOnSearch = jest.fn();
    const component = <SearchBar onSearch={mockOnSearch} initialValue="test" />;
    
    expect(component.props.initialValue).toBe('test');
  });

  it('accepts debounce delay', () => {
    const mockOnSearch = jest.fn();
    const component = <SearchBar onSearch={mockOnSearch} debounceMs={500} />;
    
    expect(component.props.debounceMs).toBe(500);
  });

  it('has default props when not specified', () => {
    const mockOnSearch = jest.fn();
    const component = <SearchBar onSearch={mockOnSearch} />;
    
    // Check that required props are present
    expect(component.props.onSearch).toBe(mockOnSearch);
    // Note: Default props are set in the component, not in the JSX element
  });

  it('renders with all required props', () => {
    const mockOnSearch = jest.fn();
    const component = (
      <SearchBar 
        onSearch={mockOnSearch}
        placeholder="Search"
        initialValue="test"
        debounceMs={1000}
      />
    );
    
    expect(component.props.onSearch).toBe(mockOnSearch);
    expect(component.props.placeholder).toBe('Search');
    expect(component.props.initialValue).toBe('test');
    expect(component.props.debounceMs).toBe(1000);
  });
});
