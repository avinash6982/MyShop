import { useState, useEffect, useCallback } from 'react';
import { fetchProducts } from '../utils/api';

interface ApiStatus {
  isOnline: boolean;
  isConnected: boolean;
  lastCheck: Date | null;
  responseTime: number | null;
  errorCount: number;
  retryCount: number;
}

interface UseApiStatusReturn {
  status: ApiStatus;
  checkConnection: () => Promise<boolean>;
  resetErrorCount: () => void;
  isHealthy: boolean;
}

export const useApiStatus = (): UseApiStatusReturn => {
  const [status, setStatus] = useState<ApiStatus>({
    isOnline: navigator.onLine !== undefined ? navigator.onLine : true,
    isConnected: false,
    lastCheck: null,
    responseTime: null,
    errorCount: 0,
    retryCount: 0,
  });

  // Check API connection
  const checkConnection = useCallback(async (): Promise<boolean> => {
    const startTime = Date.now();
    
    try {
      // Test with a small API call
      await fetchProducts();
      
      const responseTime = Date.now() - startTime;
      
      setStatus(prev => ({
        ...prev,
        isConnected: true,
        lastCheck: new Date(),
        responseTime,
        errorCount: 0, // Reset error count on success
      }));
      
      return true;
    } catch (error) {
      const responseTime = Date.now() - startTime;
      
      setStatus(prev => ({
        ...prev,
        isConnected: false,
        lastCheck: new Date(),
        responseTime,
        errorCount: prev.errorCount + 1,
        retryCount: prev.retryCount + 1,
      }));
      
      return false;
    }
  }, []);

  // Reset error count
  const resetErrorCount = useCallback(() => {
    setStatus(prev => ({
      ...prev,
      errorCount: 0,
      retryCount: 0,
    }));
  }, []);

  // Check if API is healthy (low error rate and recent successful checks)
  const isHealthy = status.isConnected && status.errorCount < 3;

  // Monitor online/offline status
  useEffect(() => {
    const handleOnline = () => {
      setStatus(prev => ({ ...prev, isOnline: true }));
      // Check connection when coming back online
      checkConnection();
    };

    const handleOffline = () => {
      setStatus(prev => ({ 
        ...prev, 
        isOnline: false, 
        isConnected: false 
      }));
    };

    // Add event listeners
    if (typeof window !== 'undefined') {
      window.addEventListener('online', handleOnline);
      window.addEventListener('offline', handleOffline);
    }

    // Initial connection check
    checkConnection();

    // Periodic health check (every 30 seconds)
    const healthCheckInterval = setInterval(() => {
      if (status.isOnline) {
        checkConnection();
      }
    }, 30000);

    return () => {
      if (typeof window !== 'undefined') {
        window.removeEventListener('online', handleOnline);
        window.removeEventListener('offline', handleOffline);
      }
      clearInterval(healthCheckInterval);
    };
  }, [checkConnection, status.isOnline]);

  return {
    status,
    checkConnection,
    resetErrorCount,
    isHealthy,
  };
};
