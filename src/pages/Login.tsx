import React, { useEffect, type FC } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import Cookies from 'js-cookie';
import type { RootState, AuthMethod, LoginMode } from '@/types';
import LoginPage from '../components/login/LoginPage';
import ToggleSwitch from '../components/common/ToggleSwitch';
import AuthMethodTabs from '../components/common/AuthMethodTabs';
import EmailPasswordForm from '../components/login/EmailPasswordForm';
import EmailOTPForm from '../components/login/EmailOTPForm';
import PhoneOTPForm from '../components/login/PhoneOTPForm';
import OTPVerification from '../components/login/OTPVerification';
import MFAScreen from '../components/login/MFAScreen';
import Button from '../components/common/Button';
import LanguageSwitcher from '../components/common/LanguageSwitcher';
import {
  setAuthMethod,
  setLoginMode,
  setEmail,
  setPhone,
  setOtp,
  enableOtpMode,
  setCounter,
  setNeed2FA,
  setNeedMFA,
  resetOtpState,
  resetErrors,
  resetLoginState,
  setErrorMessage,
  setOtpError,
  setAuthErr,
  setLoginAttemptsDetails,
  setInProgress,
  setStartedLogin,
  setOtpResendSuccess,
  setFailAttempt,
} from '../store/slices/loginSlice';
import {
  setUser,
  setLogoutReason,
  removeLogoutReason,
  setSignupDetails,
} from '../store/slices/authSlice';
import {
  useSendLoginOtpMutation,
  useLocalAuthenticateMutation,
  useLocalOtpLoginAuthenticateMutation,
  useLocalAuthenticateOtpMutation,
  useResendLoginOtpMutation,
  useResendOTPMutation,
  useGetRoutePreviewQuery,
} from '../store/api/authApi';
import {
  setToken,
  setUserId,
  setEmail as setStorageEmail,
  setCellPhone,
  setLogo,
  setBackground,
  setOtpUniqueId,
  setCounter as setStorageCounter,
  setMfaRequired,
  setLoginMode as setStorageLoginMode,
  getCounter,
  getOtpUniqueId,
  setJobId,
  setPackageId,
} from '../services/storage/localStorage';
import { addCountryCodeIfNotExist, removeCountryCodeIfExist } from '../services/validation/formValidator';
import { getLoginError } from '../utils/errorHandler';

const Login: FC = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { t } = useTranslation();

  // Redux state
  const authMethod = useSelector((state: RootState) => state.login.authMethod);
  const loginMode = useSelector((state: RootState) => state.login.loginMode);
  const email = useSelector((state: RootState) => state.login.email);
  const phone = useSelector((state: RootState) => state.login.phone);
  const otp = useSelector((state: RootState) => state.login.otp);
  const isOtpModeEnabled = useSelector((state: RootState) => state.login.isOtpModeEnabled);
  const isNeed2FA = useSelector((state: RootState) => state.login.isNeed2FA);
  const isNeedMFA = useSelector((state: RootState) => state.login.isNeedMFA);
  const token2FA = useSelector((state: RootState) => state.login.token2FA);
  const otpData = useSelector((state: RootState) => state.login.otpData);
  const counter = useSelector((state: RootState) => state.login.counter);
  const loginStep = useSelector((state: RootState) => state.ui.loginStep);
  const logoutReason = useSelector((state: RootState) => state.auth.logoutReason);

  // API mutations
  const [sendLoginOtp] = useSendLoginOtpMutation();
  const [localAuthenticate] = useLocalAuthenticateMutation();
  const [localOtpLoginAuthenticate] = useLocalOtpLoginAuthenticateMutation();
  const [localAuthenticateOtp] = useLocalAuthenticateOtpMutation();
  const [resendLoginOtp] = useResendLoginOtpMutation();
  const [resendOTP] = useResendOTPMutation();

  // Route-specific data
  const routeId = searchParams.get('routeId');
  const { data: routeData } = useGetRoutePreviewQuery(routeId ?? '', { skip: !routeId });

  // Initialize from URL params and localStorage
  useEffect(() => {
    // Handle URL parameters
    const mobile = searchParams.get('mobile');
    const cellPhoneParam = searchParams.get('cellPhone');
    const jobIdParam = searchParams.get('jobId');
    const packageIdParam = searchParams.get('packageId');

    if (mobile) {
      dispatch(setAuthMethod('phone'));
      dispatch(setLoginMode('otp'));
    }

    if (cellPhoneParam) {
      dispatch(setPhone(removeCountryCodeIfExist(cellPhoneParam)));
    }

    if (jobIdParam) {
      setJobId(jobIdParam);
    }

    if (packageIdParam) {
      setPackageId(packageIdParam);
    }

    // Initialize counter from localStorage
    const storedCounter = getCounter();
    if (storedCounter > 0) {
      dispatch(setCounter(storedCounter));
    }

    // Handle invited user cookie
    const invitedUser = Cookies.get('invitedUser');
    if (invitedUser) {
      try {
        const userData = JSON.parse(invitedUser);
        if (userData.email) {
          dispatch(setEmail(userData.email));
        }
        if (userData.cellPhone) {
          dispatch(setPhone(removeCountryCodeIfExist(userData.cellPhone)));
        }
        Cookies.remove('invitedUser');
      } catch (e) {
        console.error('Error parsing invitedUser cookie:', e);
      }
    }

    // Clear OTP state on reload
    setOtpUniqueId('');
    setStorageCounter(0);
    dispatch(resetOtpState());
  }, [dispatch, searchParams]);

  // Handle logout reason from localStorage
  useEffect(() => {
    const reason = localStorage.getItem('logoutReason');
    if (reason) {
      dispatch(setLogoutReason(reason));
      localStorage.removeItem('logoutReason');
    }
  }, [dispatch]);

  // Handle error from URL query parameter
  useEffect(() => {
    const errorParam = searchParams.get('error');
    if (errorParam) {
      dispatch(setAuthErr(true));
      dispatch(setLoginAttemptsDetails({
        error: decodeURIComponent(errorParam),
      }));
      // Remove error from URL
      const newParams = new URLSearchParams(searchParams);
      newParams.delete('error');
      navigate(`?${newParams.toString()}`, { replace: true });
    }
  }, [searchParams, dispatch, navigate]);

  const handleAuthMethodChange = (method: string): void => {
    dispatch(setAuthMethod(method));
    if (method === 'phone') {
      dispatch(setLoginMode('otp'));
    } else {
      dispatch(setLoginMode('password'));
    }
  };

  const handleLoginModeChange = (mode: AuthMethod): void => {
    dispatch(setLoginMode(mode as LoginMode));
  };

  const password = useSelector((state: RootState) => state.login.password);

  const handlePasswordLogin = async (): Promise<void> => {
    dispatch(setStartedLogin(true));
    dispatch(setInProgress(true));
    dispatch(resetErrors());

    try {
      const emailForServer = email.trim().toLowerCase();
      const type = authMethod === 'phone' ? 'sms' : 'email';
      const data: Record<string, string> = {
        email: emailForServer,
        password: password,
        type,
      };

      if (type === 'sms') {
        data.cellPhone = addCountryCodeIfNotExist(phone);
        delete data.email;
      }

      const result = await localAuthenticate(data).unwrap();

      // Check for 2FA/MFA requirements
      if (result.enrolled2FA) {
        dispatch(setNeed2FA({
          token2FA: result.token2FA,
          email: emailForServer,
        }));
        dispatch(setInProgress(false));
        dispatch(setStartedLogin(false));
        return;
      }

      if (result.needMFA) {
        dispatch(setNeedMFA({
          isExpireDeviceLastLogin: result.isExpireDeviceLastLogin,
          email: emailForServer,
        }));
        setMfaRequired(true);
        dispatch(setInProgress(false));
        dispatch(setStartedLogin(false));
        return;
      }

      // Success - set user and redirect to home
      await handleSuccessfulLogin(result, '/home');
    } catch (error) {
      handleLoginError(error);
    }
  };

  const handleGetOTP = async (): Promise<void> => {
    dispatch(setInProgress(true));
    dispatch(resetErrors());

    try {
      const type = authMethod === 'phone' ? 'sms' : 'email';
      const value = authMethod === 'phone'
        ? addCountryCodeIfNotExist(phone)
        : email.trim().toLowerCase();

      const lang = searchParams.get('lang');
      const data: Record<string, string> = { type, [type === 'sms' ? 'cellPhone' : 'email']: value };
      if (lang) data.lang = lang;

      const result = await sendLoginOtp(data).unwrap();

      dispatch(enableOtpMode({
        uniqueId: result.details.uniqueId,
        data: type === 'sms'
          ? removeCountryCodeIfExist(result.details.data.toString())
          : result.details.data,
      }));

      setOtpUniqueId(result.details.uniqueId);
      setStorageCounter(180);
      dispatch(setCounter(180));
      dispatch(setInProgress(false));
    } catch (error) {
      handleOTPError(error);
    }
  };

  const handleVerifyOTP = async (otpValue: string): Promise<void> => {
    dispatch(setStartedLogin(true));
    dispatch(setInProgress(true));
    dispatch(setOtpError(false));

    try {
      const type = authMethod === 'phone' ? 'sms' : 'email';
      const value = authMethod === 'phone'
        ? addCountryCodeIfNotExist(phone)
        : email.trim().toLowerCase();

      const data: Record<string, string | number> = {
        otp: parseInt(otpValue),
        type,
        [type === 'sms' ? 'cellPhone' : 'email']: value,
      };

      const result = await localOtpLoginAuthenticate(data).unwrap();

      // Check if new user - redirect to signup page to complete signup flow
      if (result.data && result.data.message === 'new_user') {
        // Store signup details in auth slice
        dispatch(setSignupDetails({
          type: type === 'email' ? 'email' : 'cellPhone',
          _id: result.data._id,
          [type === 'email' ? 'email' : 'cellPhone']: value,
          otp: parseInt(otpValue),
          jobId: result.data.jobId,
          packageId: result.data.packageId,
        }));
        // Redirect to signup page - user should complete signup there
        const lang = searchParams.get('lang') ?? 'en';
        let signupUrl = '/signup';
        const params = new URLSearchParams();
        if (routeId) params.set('routeId', routeId);
        params.set('lang', lang);
        navigate(`/signup?${params.toString()}`);
        return;
      }

      // Success - redirect to home page for auth/local/verify
      await handleSuccessfulLogin(result, '/home');
    } catch (error) {
      handleOTPError(error);
    }
  };

  const handleVerify2FA = async (otpValue: string): Promise<void> => {
    dispatch(setStartedLogin(true));
    dispatch(setInProgress(true));
    dispatch(setOtpError(false));

    try {
      let result;

      // For MFA, use /auth/local/verify endpoint
      if (isNeedMFA) {
        const type = authMethod === 'phone' ? 'sms' : 'email';
        const value = authMethod === 'phone'
          ? addCountryCodeIfNotExist(phone)
          : email.trim().toLowerCase();

        const data: Record<string, string | number> = {
          otp: parseInt(otpValue),
          type,
          [type === 'sms' ? 'cellPhone' : 'email']: value,
        };

        result = await localOtpLoginAuthenticate(data).unwrap();

        // Check if new user - redirect to signup page to complete signup flow
        if (result.data && result.data.message === 'new_user') {
          // Store signup details in auth slice
          dispatch(setSignupDetails({
            type: type === 'email' ? 'email' : 'cellPhone',
            _id: result.data._id,
            [type === 'email' ? 'email' : 'cellPhone']: value,
            otp: parseInt(otpValue),
            jobId: result.data.jobId,
            packageId: result.data.packageId,
          }));
          // Redirect to signup page - user should complete signup there
          const lang = searchParams.get('lang');
          let signupUrl = '/signup';
          if (routeId) signupUrl += `?routeId=${routeId}`;
          if (lang) signupUrl += `${routeId ? '&' : '?'}lang=${lang}`;
          navigate(signupUrl);
          return;
        }

        // Success - redirect to home page for auth/local/verify (MFA)
        await handleSuccessfulLogin(result, '/home');
      }
      // For 2FA, use /auth/validate2fa endpoint
      else if (isNeed2FA) {
        result = await localAuthenticateOtp({
          otp: otpValue,
          token2FA: token2FA,
        }).unwrap();

        // Check for password expiry
        if (result.remainingDaysForPassword === 0) {
          navigate('/changePassword');
          return;
        }

        // Success - 2FA redirects to home
        await handleSuccessfulLogin(result, '/home');
      }
    } catch (error) {
      handleOTPError(error);
    }
  };

  const handleResendOTP = async (): Promise<void> => {
    try {
      let result;

      // For MFA or regular OTP login, use resendLoginOtp endpoint
      if (isNeedMFA || (isOtpModeEnabled && !isNeed2FA)) {
        const type = authMethod === 'phone' ? 'sms' : 'email';
        const value = authMethod === 'phone'
          ? addCountryCodeIfNotExist(phone)
          : email.trim().toLowerCase();

        result = await resendLoginOtp({
          type,
          [type === 'sms' ? 'cellPhone' : 'email']: value,
        }).unwrap();
      }
      // For 2FA, use resendOTP endpoint with token2FA
      else if (isNeed2FA) {
        result = await resendOTP({ token2FA }).unwrap();
      }

      dispatch(setOtpResendSuccess(result.message ?? 'OTP resent successfully'));
      setStorageCounter(180);
      dispatch(setCounter(180));
      dispatch(setOtpError(false));

      setTimeout(() => {
        dispatch(setOtpResendSuccess(''));
      }, 5000);
    } catch (error) {
      handleOTPError(error);
    }
  };

  const handleSuccessfulLogin = async (userData: any, redirectPath: string | null = null): Promise<void> => {
    // Store user data
    dispatch(setUser(userData));
    // Note: setUser now handles localStorage and cookies storage internally
    setToken(userData.token);
    Cookies.set('token', userData.token, { domain: window.location.hostname });
    setUserId(userData._id);
    setStorageEmail(userData.email);
    setLogo(userData.logo);
    setBackground(userData.background);
    if (userData.tokenExpiry) {
      localStorage.setItem('tokenExpiry', userData.tokenExpiry.toString());
    }

    dispatch(setInProgress(false));
    dispatch(setStartedLogin(false));
    dispatch(removeLogoutReason());
    dispatch(resetLoginState());

    // Track analytics
    if (window.trackFbEvent) {
      window.trackFbEvent('Login', {
        method: isOtpModeEnabled ? 'otp' : 'password',
        type: authMethod === 'phone' ? 'sms' : 'email',
        email: userData.email,
      });
    }

    // Handle redirects
    handleRedirects(redirectPath);
  };

  const handleRedirects = (redirectPath: string | null = null): void => {
    const goToAfterLogin = Cookies.get('goToAfterLogin');
    const redirectToMetadataAsk = Cookies.get('redirectToMetadataAsk');
    const redirectAfterLogin = Cookies.get('redirectAfterLogin');
    const client = searchParams.get('client');

    if (goToAfterLogin) {
      setTimeout(() => {
        Cookies.remove('goToAfterLogin');
        window.location.href = goToAfterLogin;
      }, 1000);
    } else if (redirectToMetadataAsk) {
      setTimeout(() => {
        Cookies.remove('redirectToMetadataAsk');
        window.location.href = redirectToMetadataAsk;
      }, 1000);
    } else if (redirectAfterLogin) {
      setTimeout(() => {
        Cookies.remove('redirectAfterLogin');
        window.location.href = redirectAfterLogin;
      }, 1000);
    } else if (client) {
      // Iframe login
      window.open(`${window.location.origin}/route`, '_blank');
    } else if (redirectPath) {
      // Use provided redirect path (e.g., /home for auth/local/verify)
      navigate(redirectPath);
    } else {
      // Default redirect to home page after successful login
      navigate('/home');
    }
  };

  const handleLoginError = (error: any): void => {
    dispatch(setInProgress(false));
    dispatch(setStartedLogin(false));

    // Debug: log error structure
    console.log('Login error:', error);

    // Always set authErr to show error message
    dispatch(setAuthErr(true));

    // Handle different error structures
    let errorDetails = null;

    if (error.data) {
      // If error.data is an array, get first element
      if (Array.isArray(error.data) && error.data[0]) {
        errorDetails = error.data[0];
      }
      // If error.data is an object, use it directly
      else if (typeof error.data === 'object' && error.data !== null) {
        errorDetails = error.data;
      }
    }

    // If we have error details, store them
    if (errorDetails) {
      dispatch(setLoginAttemptsDetails(errorDetails));

      if (errorDetails.failedLoginCount !== undefined) {
        dispatch(setFailAttempt(errorDetails.failedLoginCount));
      }

      if (errorDetails.err === 'cellPhone_missing') {
        // Set error message to display on screen
        dispatch(setLoginAttemptsDetails({
          error: 'Cell phone missing. Contact admin.',
          err: 'cellPhone_missing',
        }));
        return;
      }
    } else {
      // If no structured error, create a default one
      dispatch(setLoginAttemptsDetails({
        error: error.message ?? 'An error occurred during login',
      }));
    }

    // Don't auto-dismiss - error stays until user fixes it
    // Error will be cleared when user changes email or password
  };

  const handleOTPError = (error: any): void => {
    dispatch(setInProgress(false));
    dispatch(setStartedLogin(false));
    dispatch(setOtpError(true));

    if (error.data && Array.isArray(error.data) && error.data[0]) {
      const err = error.data[0];
      dispatch(setLoginAttemptsDetails(err));
      dispatch(setErrorMessage(err.error ?? err.err));

      if (error.status === 401 || err.error === 'otp_expired' || err.err === 'otp_expired') {
        handleOtpExpired();
        return;
      }
    }
  };

  const handleOtpExpired = (showMessage: boolean = false): void => {
    dispatch(resetOtpState());
    setOtpUniqueId('');
    setStorageCounter(0);
    setMfaRequired(false);

    if (!showMessage) {
      dispatch(setLogoutReason('your_otp_has_been_expired'));
    }
  };

  const handleGoBackToLogin = (): void => {
    handleOtpExpired(true);
    dispatch(resetOtpState());
  };

  const handleForgotPassword = (): void => {
    const lang = searchParams.get('lang') ?? 'en';
    const routeId = searchParams.get('routeId');
    const params = new URLSearchParams();
    params.set('lang', lang);
    if (routeId) params.set('routeId', routeId);
    navigate(`/restorePassword?${params.toString()}`);
  };

  // Determine what to render
  const renderLoginContent = (): React.ReactNode => {
    // MFA/2FA screen
    if (isNeed2FA || isNeedMFA) {
      return (
        <MFAScreen
          onVerify={handleVerify2FA}
          onResend={handleResendOTP}
          onBack={handleGoBackToLogin}
        />
      );
    }

    // OTP verification screen
    if (isOtpModeEnabled) {
      return (
        <OTPVerification
          otpData={otpData?.data || ''}
          type={authMethod === 'phone' ? 'sms' : 'email'}
          onVerify={handleVerifyOTP}
          onResend={handleResendOTP}
          onBack={handleGoBackToLogin}
          isOtpModeEnabled={true}
        />
      );
    }

    // Initial login form
    return (
      <>
        <div className="mb-6 text-center sm:text-left">
          <h1 className="text-2xl sm:text-3xl font-bold mb-1.5 tracking-tight text-slate-900">
            {t('login.welcomeBack')}
          </h1>
          <p className="text-sm sm:text-base text-slate-500">
            {t('login.enterCredentials')}
          </p>
        </div>

        <ToggleSwitch
          active={authMethod}
          onChange={handleAuthMethodChange}
        />

        {authMethod === 'email' && (
          <AuthMethodTabs
            selected={loginMode as AuthMethod}
            onSelect={handleLoginModeChange}
          />
        )}

        <div className="min-h-[140px]">
          {authMethod === 'email' ? (
            loginMode === 'password' ? (
              <EmailPasswordForm
                onLogin={handlePasswordLogin}
                onForgotPassword={handleForgotPassword}
              />
            ) : (
              <EmailOTPForm onGetOTP={handleGetOTP} />
            )
          ) : (
            <PhoneOTPForm onGetOTP={handleGetOTP} />
          )}
        </div>

        <div className="mt-6 text-center text-sm text-slate-400">
          <div className="flex items-center gap-3 mb-4">
            <div className="h-px flex-1 bg-slate-200"></div>
            <span className="text-xs font-bold tracking-wider uppercase opacity-70">{t('login.newHere')}</span>
            <div className="h-px flex-1 bg-slate-200"></div>
          </div>
          <Button onClick={() => {
            const lang = searchParams.get('lang') ?? 'en';
            navigate(`/signup?lang=${lang}`);
          }} variant="secondary">
            {t('login.createAccount')}
          </Button>
        </div>
      </>
    );
  };

  return (
    <LoginPage
      logoUrl={routeData?.data?.logo}
      routeBackground={routeData?.data?.background}
      routeName={routeData?.data?.routeName}
      logoutReason={logoutReason}
      onRemoveLogoutReason={() => dispatch(removeLogoutReason())}
    >
      <div className="absolute top-4 right-4 z-10">
        <LanguageSwitcher />
      </div>
      {renderLoginContent()}
    </LoginPage>
  );
};

export default Login;
