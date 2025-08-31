import React from 'react';
import { render, fireEvent } from '@testing-library/react-native';
import { ProductCard } from '../src/components/ProductCard';

// Mock the hooks
jest.mock('../src/hooks', () => ({
  useTheme: () => ({
    colors: {
      surface: '#FFFFFF',
      border: '#C7C7CC',
      shadow: '#000000',
      text: '#000000',
      textSecondary: '#8E8E93',
      error: '#FF3B30',
    },
    isDark: false,
  }),
  useLanguage: () => ({
    isRTL: false,
  }),
}));

// Mock navigation
const mockNavigation = {
  navigate: jest.fn(),
};

jest.mock('@react-navigation/native', () => ({
  useNavigation: () => mockNavigation,
}));

const mockProduct = {
  id: '1',
  name: 'Test Product',
  price: 99.99,
  image: 'https://example.com/image.jpg',
  description: 'Test product description',
};

describe('ProductCard', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('renders product information correctly', () => {
    const { getByText, getByTestId } = render(
      <ProductCard product={mockProduct} />
    );

    expect(getByText('Test Product')).toBeTruthy();
    expect(getByText('$99.99')).toBeTruthy();
    expect(getByTestId('product-card-1')).toBeTruthy();
  });

  it('calls onFavoriteToggle when favorite button is pressed', () => {
    const mockOnFavoriteToggle = jest.fn();
    const { getByTestId } = render(
      <ProductCard 
        product={mockProduct} 
        onFavoriteToggle={mockOnFavoriteToggle}
      />
    );

    const favoriteButton = getByTestId('favorite-button-1');
    fireEvent.press(favoriteButton);

    expect(mockOnFavoriteToggle).toHaveBeenCalledWith(mockProduct);
  });

  it('shows filled heart when product is favorited', () => {
    const { getByText } = render(
      <ProductCard 
        product={mockProduct} 
        isFavorited={true}
      />
    );

    expect(getByText('❤️')).toBeTruthy();
  });

  it('shows empty heart when product is not favorited', () => {
    const { getByText } = render(
      <ProductCard 
        product={mockProduct} 
        isFavorited={false}
      />
    );

    expect(getByText('🤍')).toBeTruthy();
  });

  it('hides favorite button when showFavoriteButton is false', () => {
    const { queryByTestId } = render(
      <ProductCard 
        product={mockProduct} 
        showFavoriteButton={false}
      />
    );

    expect(queryByTestId('favorite-button-1')).toBeNull();
  });
});
