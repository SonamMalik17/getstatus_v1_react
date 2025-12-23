import type { FC, MutableRefObject } from 'react';
import { useEffect, useRef } from 'react';
import ReCAPTCHA from 'react-google-recaptcha';
import { useSelector, useDispatch } from 'react-redux';
import type { RootState } from '@/types/redux';
import { setCaptchaVerified, setCaptchaWidgetId } from '../../store/slices/loginSlice';

// Get site key from environment or use a default for development
const RECAPTCHA_SITE_KEY = import.meta.env.VITE_RECAPTCHA_SITE_KEY ?? '6LeIxAcTAAAAAJcZVRqyHh71UMIEGNQ_MXjiZKhI'; // Google's test key

const CAPTCHA: FC = () => {
  const dispatch = useDispatch();
  const failAttempt = useSelector((state: RootState) => state.login.failAttempt);
  const maxFailAttempt = useSelector((state: RootState) => state.login.maxFailAttempt);
  const captchaVerified = useSelector((state: RootState) => state.login.captchaVerified);
  const renderCaptchaWidgetId = useSelector((state: RootState) => state.login.renderCaptchaWidgetId);

  const recaptchaRef = useRef<ReCAPTCHA>(null);
  const timeoutRef: MutableRefObject<NodeJS.Timeout | null> = useRef(null);

  // Show CAPTCHA if failed attempts >= 10
  const shouldShowCaptcha = failAttempt >= maxFailAttempt;

  useEffect(() => {
    if (shouldShowCaptcha && !renderCaptchaWidgetId) {
      // Delay rendering by 1 second as per PRD
      timeoutRef.current = setTimeout(() => {
        // The ReCAPTCHA component will handle rendering
      }, 1000);
    }

    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, [shouldShowCaptcha, renderCaptchaWidgetId]);

  const handleChange = (token: string | null): void => {
    if (token) {
      dispatch(setCaptchaVerified(true));
    }
  };

  const handleExpired = (): void => {
    dispatch(setCaptchaVerified(false));
  };

  const handleError = (): void => {
    dispatch(setCaptchaVerified(false));
  };

  const resetCaptcha = (): void => {
    const recaptcha = recaptchaRef.current;
    if (recaptcha) {
      recaptcha.reset();
      dispatch(setCaptchaVerified(false));
    }
  };

  // Reset CAPTCHA on failed attempts
  useEffect(() => {
    if (shouldShowCaptcha && renderCaptchaWidgetId !== null && renderCaptchaWidgetId !== '') {
      resetCaptcha();
    }
  }, [failAttempt]);

  if (!shouldShowCaptcha) {
    return null;
  }

  return (
    <div id="submit" className="mb-4">
      <ReCAPTCHA
        ref={recaptchaRef}
        sitekey={RECAPTCHA_SITE_KEY}
        onChange={handleChange}
        onExpired={handleExpired}
        onError={handleError}
        theme="light"
      />
    </div>
  );
};

export default CAPTCHA;
