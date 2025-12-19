import { useCallback, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useGetUserFailedLoginCountQuery } from '../store/api/authApi';
import { setFailAttempt } from '../store/slices/loginSlice';

/**
 * Custom hook to fetch failed login count and trigger CAPTCHA if needed
 * Should be called on email blur
 */
export const useFailedLoginCount = () => {
  const dispatch = useDispatch();
  const failAttempt = useSelector((state) => state.login.failAttempt);
  const maxFailAttempt = useSelector((state) => state.login.maxFailAttempt);

  const checkFailedLoginCount = useCallback((email) => {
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
export const useFailedLoginCountQuery = (email, enabled = false) => {
  const dispatch = useDispatch();
  const { data, isLoading, error } = useGetUserFailedLoginCountQuery(email, {
    skip: !enabled || !email,
  });

  // Update Redux state when data is received
  useEffect(() => {
    if (data) {
      dispatch(setFailAttempt(data.failedLoginCount || 0));
      
      // If failed attempts >= 10, prepare for CAPTCHA
      if (data.failedLoginCount >= 10 && data.captchaSiteKey) {
        // CAPTCHA widget ID will be set when component renders it
        // This just indicates we need to show CAPTCHA
      }
    }
  }, [data, dispatch]);

  return {
    failedLoginCount: data?.failedLoginCount || 0,
    captchaSiteKey: data?.captchaSiteKey,
    isLoading,
    error,
  };
};

export default useFailedLoginCount;

