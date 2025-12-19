import { useEffect, useRef } from 'react';

/**
 * Custom hook for WebOTP API auto-retrieval
 * Automatically retrieves OTP from SMS if supported
 */
export const useWebOTP = (onOTPReceived) => {
  const abortControllerRef = useRef(null);

  useEffect(() => {
    if (!onOTPReceived) return;

    // Check if WebOTP API is supported
    if ('OTPCredential' in window) {
      abortControllerRef.current = new AbortController();

      navigator.credentials
        .get({
          otp: { transport: ['sms'] },
          signal: abortControllerRef.current.signal,
        })
        .then((otp) => {
          if (otp && otp.code) {
            onOTPReceived(otp.code);
          }
        })
        .catch((err) => {
          // User cancelled or error occurred - this is expected
          if (err.name !== 'AbortError') {
            console.error('Failed to retrieve OTP:', err);
          }
        });
    }

    return () => {
      // Abort the request when component unmounts
      if (abortControllerRef.current) {
        abortControllerRef.current.abort();
      }
    };
  }, [onOTPReceived]);

  return {
    isSupported: 'OTPCredential' in window,
  };
};

export default useWebOTP;

