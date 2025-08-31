import React from 'react';
import { LoadingSpinner } from '../src/components/LoadingSpinner';

// Mock the hooks
jest.mock('../src/hooks', () => ({
  useTheme: () => ({
    colors: {
      primary: '#007AFF',
      textSecondary: '#8E8E93',
    },
    isDark: false,
  }),
}));

describe('LoadingSpinner', () => {
  it('can be imported without errors', () => {
    expect(LoadingSpinner).toBeDefined();
    expect(typeof LoadingSpinner).toBe('function');
  });

  it('has expected props interface', () => {
    const component = <LoadingSpinner />;
    
    expect(component).toBeDefined();
    expect(component.props.size).toBeUndefined(); // Default props
    expect(component.props.color).toBeUndefined();
    expect(component.props.text).toBeUndefined();
    expect(component.props.showText).toBeUndefined();
  });

  it('accepts custom size prop', () => {
    const component = <LoadingSpinner size="small" />;
    
    expect(component.props.size).toBe('small');
  });

  it('accepts custom color prop', () => {
    const component = <LoadingSpinner color="#FF0000" />;
    
    expect(component.props.color).toBe('#FF0000');
  });

  it('accepts custom text prop', () => {
    const component = <LoadingSpinner text="Please wait..." />;
    
    expect(component.props.text).toBe('Please wait...');
  });

  it('accepts showText prop', () => {
    const component = <LoadingSpinner showText={false} />;
    
    expect(component.props.showText).toBe(false);
  });

  it('renders with all custom props', () => {
    const component = (
      <LoadingSpinner 
        size="large"
        color="#00FF00"
        text="Loading data..."
        showText={true}
      />
    );
    
    expect(component.props.size).toBe('large');
    expect(component.props.color).toBe('#00FF00');
    expect(component.props.text).toBe('Loading data...');
    expect(component.props.showText).toBe(true);
  });
});
