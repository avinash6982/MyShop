import React, { useEffect } from 'react';
import { useDispatch } from 'react-redux';
import { AppDispatch } from '../store/store';
import { loadFavoritesAsync } from '../store/slices/favoritesSlice';

export const ReduxInitializer: React.FC = () => {
  const dispatch = useDispatch<AppDispatch>();

  useEffect(() => {
    // Load favorites from storage when app starts
    const initializeRedux = async () => {
      try {
        await dispatch(loadFavoritesAsync()).unwrap();
      } catch (error) {
        console.error('Failed to initialize favorites from storage:', error);
      }
    };

    initializeRedux();
  }, [dispatch]);

  return null; // This component doesn't render anything
};
