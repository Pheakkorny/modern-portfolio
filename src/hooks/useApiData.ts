import { useState, useEffect, useCallback, useRef } from 'react';

interface UseApiDataResult<T> {
  data: T | null;
  loading: boolean;
  error: Error | null;
  refetch: () => void;
}

/**
 * Custom hook for fetching data from API with loading and error states
 * Falls back to static data if API fails
 */
export function useApiData<T>(
  fetchFn: () => Promise<T>,
  fallbackData: T,
  enabled: boolean = true
): UseApiDataResult<T> {
  const [data, setData] = useState<T | null>(fallbackData);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<Error | null>(null);
  
  // Use a ref for fallbackData to avoid infinite loops when objects/arrays are passed inline
  const fallbackRef = useRef(fallbackData);
  useEffect(() => {
    fallbackRef.current = fallbackData;
  }, [fallbackData]);

  const fetchData = useCallback(async () => {
    if (!enabled) {
      setData(fallbackRef.current);
      setLoading(false);
      return;
    }

    try {
      setLoading(true);
      setError(null);
      const result = await fetchFn();
      setData(result);
    } catch (err) {
      console.warn('API fetch failed, using fallback data:', err);
      setError(err as Error);
      setData(fallbackRef.current);
    } finally {
      setLoading(false);
    }
  }, [fetchFn, enabled]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  const refetch = useCallback(() => {
    fetchData();
  }, [fetchData]);

  return { data, loading, error, refetch };
}

/**
 * Hook to manage API fetch with retry logic
 */
export function useApiDataWithRetry<T>(
  fetchFn: () => Promise<T>,
  fallbackData: T,
  maxRetries: number = 2,
  retryDelay: number = 1000
): UseApiDataResult<T> {
  const [data, setData] = useState<T | null>(fallbackData);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<Error | null>(null);
  const [retryCount, setRetryCount] = useState<number>(0);

  const fallbackRef = useRef(fallbackData);
  useEffect(() => {
    fallbackRef.current = fallbackData;
  }, [fallbackData]);

  const fetchData = useCallback(async (attempt: number = 0) => {
    try {
      setLoading(true);
      setError(null);
      const result = await fetchFn();
      setData(result);
      setRetryCount(0);
      setLoading(false);
    } catch (err) {
      if (attempt < maxRetries) {
        console.warn(`API fetch failed, retrying... (${attempt + 1}/${maxRetries})`);
        setRetryCount(attempt + 1);
        setTimeout(() => fetchData(attempt + 1), retryDelay);
      } else {
        console.warn('API fetch failed after retries, using fallback data:', err);
        setError(err as Error);
        setData(fallbackRef.current);
        setLoading(false);
      }
    }
  }, [fetchFn, maxRetries, retryDelay]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  const refetch = useCallback(() => {
    setRetryCount(0);
    fetchData();
  }, [fetchData]);

  return { data, loading, error, refetch };
}
