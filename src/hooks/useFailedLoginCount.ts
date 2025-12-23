import { useCallback, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useGetUserFailedLoginCountQuery } from '../store/api/authApi';
import { setFailAttempt } from '../store/slices/loginSlice';
import type { RootState } from '@/types/redux';

/**
 * Return type for useFailedLoginCount hook
 */
interface UseFailedLoginCountReturn {
  failAttempt: number;
  maxFailAttempt: number;
  checkFailedLoginCount: (email: string) => void;
}

/**
 * Return type for useFailedLoginCountQuery hook
 */
interface UseFailedLoginCountQueryReturn {
  failedLoginCount: number;
  captchaSiteKey: string | undefined;
  isLoading: boolean;
  error: unknown;
}

/**
 * Custom hook to fetch failed login count and trigger CAPTCHA if needed
 * Should be called on email blur
 */
export const useFailedLoginCount = (): UseFailedLoginCountReturn => {
  const dispatch = useDispatch();
  const failAttempt = useSelector((state: RootState) => state.login.failedCount);
  const maxFailAttempt = 10; // From PRD - hardcoded max attempts

  const checkFailedLoginCount = useCallback((email: string): void => {
    // Only check if email is valid format
    const emailRegex = /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
    if (!email || !emailRegex.test(String(email).toLowerCase())) {
      return;
    }

    // The query will be triggered by the component using the hook
    // This is just a helper to get the data
  }, []);

  return {
    failAttempt,
    maxFailAttempt,
    checkFailedLoginCount,
  };
};

/**
 * Hook to use the failed login count query
 */
export const useFailedLoginCountQuery = (email: string, enabled: boolean = false): UseFailedLoginCountQueryReturn => {
  const dispatch = useDispatch();
  const { data, isLoading, error } = useGetUserFailedLoginCountQuery(email, {
    skip: !enabled || !email,
  });

  // Update Redux state when data is received
  useEffect(() => {
    if (data) {
      dispatch(setFailAttempt(data.failedLoginCount ?? 0));

      // If failed attempts >= 10, prepare for CAPTCHA
      if ((data.failedLoginCount ?? 0) >= 10 && data.captchaSiteKey) {
        // CAPTCHA widget ID will be set when component renders it
        // This just indicates we need to show CAPTCHA
      }
    }
  }, [data, dispatch]);

  return {
    failedLoginCount: data?.failedLoginCount ?? 0,
    captchaSiteKey: data?.captchaSiteKey,
    isLoading,
    error,
  };
};

export default useFailedLoginCount;
