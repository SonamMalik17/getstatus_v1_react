import { useEffect, useRef } from 'react';

/**
 * OTP Credential type for WebOTP API
 */
interface OTPCredential extends Credential {
  code: string;
}

/**
 * Custom hook for WebOTP API auto-retrieval
 * Automatically retrieves OTP from SMS if supported
 */
export const useWebOTP = (onOTPReceived: ((code: string) => void) | null): { isSupported: boolean } => {
  const abortControllerRef = useRef<AbortController | null>(null);

  useEffect(() => {
    if (!onOTPReceived) return;

    // Check if WebOTP API is supported
    if ('OTPCredential' in window) {
      abortControllerRef.current = new AbortController();

      navigator.credentials
        .get({
          otp: { transport: ['sms'] },
          signal: abortControllerRef.current.signal,
        } as CredentialRequestOptions)
        .then((otp) => {
          if (otp && 'code' in otp) {
            const otpCredential = otp as OTPCredential;
            if (otpCredential.code) {
              onOTPReceived(otpCredential.code);
            }
          }
        })
        .catch((err: unknown) => {
          // User cancelled or error occurred - this is expected
          if (err instanceof Error && err.name !== 'AbortError') {
            console.error('Failed to retrieve OTP:', err);
          }
        });
    }

    return () => {
      // Abort the request when component unmounts
      if (abortControllerRef.current !== null) {
        abortControllerRef.current.abort();
      }
    };
  }, [onOTPReceived]);

  return {
    isSupported: 'OTPCredential' in window,
  };
};

export default useWebOTP;
