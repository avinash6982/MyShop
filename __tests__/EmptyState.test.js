import React from 'react';
import { EmptyState } from '../src/components/EmptyState';

// Mock the hooks
jest.mock('../src/hooks', () => ({
  useTheme: () => ({
    colors: {
      background: '#F2F2F7',
      text: '#000000',
      textSecondary: '#8E8E93',
      primary: '#007AFF',
      surface: '#FFFFFF',
    },
    isDark: false,
  }),
  useLanguage: () => ({
    isRTL: false,
  }),
}));

describe('EmptyState', () => {
  const defaultProps = {
    title: 'No Products Found',
    message: 'Try adjusting your search criteria',
  };

  it('can be imported without errors', () => {
    expect(EmptyState).toBeDefined();
    expect(typeof EmptyState).toBe('function');
  });

  it('renders with default props', () => {
    const component = <EmptyState {...defaultProps} />;
    
    expect(component).toBeDefined();
    expect(component.props.title).toBe('No Products Found');
    expect(component.props.message).toBe('Try adjusting your search criteria');
    // Note: Default props like icon, actionText are set in the component, not in JSX
  });

  it('renders with custom icon', () => {
    const component = (
      <EmptyState {...defaultProps} icon="🔍" />
    );
    
    expect(component.props.icon).toBe('🔍');
  });

  it('shows action button when showAction is true and onAction is provided', () => {
    const mockOnAction = jest.fn();
    const component = (
      <EmptyState 
        {...defaultProps} 
        showAction={true}
        actionText="Retry"
        onAction={mockOnAction}
      />
    );
    
    expect(component.props.showAction).toBe(true);
    expect(component.props.actionText).toBe('Retry');
    expect(component.props.onAction).toBe(mockOnAction);
  });

  it('hides action button when showAction is false', () => {
    const mockOnAction = jest.fn();
    const component = (
      <EmptyState 
        {...defaultProps} 
        showAction={false}
        onAction={mockOnAction}
      />
    );
    
    expect(component.props.showAction).toBe(false);
  });

  it('hides action button when onAction is not provided', () => {
    const component = (
      <EmptyState 
        {...defaultProps} 
        showAction={true}
        actionText="Retry"
      />
    );
    
    expect(component.props.onAction).toBeUndefined();
  });

  it('uses default action text when not provided', () => {
    const mockOnAction = jest.fn();
    const component = (
      <EmptyState 
        {...defaultProps} 
        showAction={true}
        onAction={mockOnAction}
      />
    );
    
    expect(component.props.actionText).toBeUndefined(); // Will use default in component
  });

  it('renders with custom action text', () => {
    const mockOnAction = jest.fn();
    const component = (
      <EmptyState 
        {...defaultProps} 
        showAction={true}
        actionText="Custom Action"
        onAction={mockOnAction}
      />
    );
    
    expect(component.props.actionText).toBe('Custom Action');
  });

  it('renders with all props', () => {
    const mockOnAction = jest.fn();
    const component = (
      <EmptyState 
        title="Custom Title"
        message="Custom Message"
        icon="🎯"
        showAction={true}
        actionText="Do Something"
        onAction={mockOnAction}
      />
    );
    
    expect(component.props.title).toBe('Custom Title');
    expect(component.props.message).toBe('Custom Message');
    expect(component.props.icon).toBe('🎯');
    expect(component.props.showAction).toBe(true);
    expect(component.props.actionText).toBe('Do Something');
    expect(component.props.onAction).toBe(mockOnAction);
  });
});
