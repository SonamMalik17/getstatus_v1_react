import React, { useEffect, useRef } from 'react';
import ReCAPTCHA from 'react-google-recaptcha';
import { useSelector, useDispatch } from 'react-redux';
import { setCaptchaVerified, setCaptchaWidgetId } from '../../store/slices/loginSlice';

// Get site key from environment or use a default for development
const RECAPTCHA_SITE_KEY = import.meta.env.VITE_RECAPTCHA_SITE_KEY || '6LeIxAcTAAAAAJcZVRqyHh71UMIEGNQ_MXjiZKhI'; // Google's test key

const CAPTCHA = () => {
  const dispatch = useDispatch();
  const failAttempt = useSelector((state) => state.login.failAttempt);
  const maxFailAttempt = useSelector((state) => state.login.maxFailAttempt);
  const captchaVerified = useSelector((state) => state.login.captchaVerified);
  const renderCaptchaWidgetId = useSelector((state) => state.login.renderCaptchaWidgetId);
  
  const recaptchaRef = useRef(null);
  const timeoutRef = useRef(null);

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

  const handleChange = (token) => {
    if (token) {
      dispatch(setCaptchaVerified(true));
    }
  };

  const handleExpired = () => {
    dispatch(setCaptchaVerified(false));
  };

  const handleError = () => {
    dispatch(setCaptchaVerified(false));
  };

  const resetCaptcha = () => {
    if (recaptchaRef.current) {
      recaptchaRef.current.reset();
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

