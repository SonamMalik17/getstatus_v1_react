import React, { useEffect, type FC } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import type { RootState } from '@/types';
import LoginPage from '../components/login/LoginPage';
import ToggleSwitch from '../components/common/ToggleSwitch';
import EmailOTPForm from '../components/login/EmailOTPForm';
import PhoneOTPForm from '../components/login/PhoneOTPForm';
import OTPVerification from '../components/login/OTPVerification';
import Button from '../components/common/Button';
import LanguageSwitcher from '../components/common/LanguageSwitcher';
import {
  setAuthMethod,
  setEmail,
  setPhone,
  setOtp,
  enableOtpMode,
  setCounter,
  resetOtpState,
  resetErrors,
  setOtpError,
  setInProgress,
  setStartedLogin,
  setOtpResendSuccess,
} from '../store/slices/loginSlice';
import { setSignupDetails } from '../store/slices/authSlice';
import {
  useSendLoginOtpMutation,
  useLocalOtpLoginAuthenticateMutation,
  useResendLoginOtpMutation,
  useGetRoutePreviewQuery,
} from '../store/api/authApi';
import {
  setOtpUniqueId,
  setCounter as setStorageCounter,
  getCounter,
  getOtpUniqueId,
} from '../services/storage/localStorage';
import { addCountryCodeIfNotExist, removeCountryCodeIfExist } from '../services/validation/formValidator';

const Signup: FC = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { t } = useTranslation();

  // Redux state
  const authMethod = useSelector((state: RootState) => state.login.authMethod);
  const email = useSelector((state: RootState) => state.login.email);
  const phone = useSelector((state: RootState) => state.login.phone);
  const otp = useSelector((state: RootState) => state.login.otp);
  const isOtpModeEnabled = useSelector((state: RootState) => state.login.isOtpModeEnabled);
  const otpData = useSelector((state: RootState) => state.login.otpData);
  const counter = useSelector((state: RootState) => state.login.counter);
  const inProgress = useSelector((state: RootState) => state.login.inProgress);
  const startedLogin = useSelector((state: RootState) => state.login.startedLogin);
  const otpError = useSelector((state: RootState) => state.login.otpError);
  const otpResendSuccess = useSelector((state: RootState) => state.login.otpResendSuccess);

  // API mutations
  const [sendLoginOtp] = useSendLoginOtpMutation();
  const [localOtpLoginAuthenticate] = useLocalOtpLoginAuthenticateMutation();
  const [resendLoginOtp] = useResendLoginOtpMutation();

  // Route-specific data
  const routeId = searchParams.get('routeId');
  const { data: routeData } = useGetRoutePreviewQuery(routeId ?? '', { skip: !routeId });

  // Initialize - reset state on mount
  useEffect(() => {
    dispatch(resetOtpState());
    dispatch(resetErrors());

    // Restore counter and uniqueId from localStorage if available
    const savedCounter = getCounter();
    const savedUniqueId = getOtpUniqueId();
    if (savedCounter > 0 && savedUniqueId) {
      dispatch(setCounter(savedCounter));
      dispatch(enableOtpMode({
        uniqueId: savedUniqueId,
        data: authMethod === 'phone'
          ? removeCountryCodeIfExist(phone)
          : email,
      }));
    }
  }, []);

  const handleAuthMethodChange = (method: string): void => {
    dispatch(setAuthMethod(method));
    dispatch(resetOtpState());
    dispatch(resetErrors());
  };

  const handleOTPError = (error: any): void => {
    dispatch(setInProgress(false));
    dispatch(setStartedLogin(false));
    dispatch(setOtpError(true));

    if (error?.data) {
      console.error('OTP Error:', error.data);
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

      // For signup, we expect new_user response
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
        navigate(`/passengerSignup/${result.data._id}`);
        return;
      }

      // If not new_user, show error and redirect to login (user already exists)
      const lang = searchParams.get('lang') ?? 'en';
      // Set error message in login state before redirecting
      navigate(`/login?lang=${lang}&error=${encodeURIComponent(t('signup.accountExists'))}`);
    } catch (error) {
      handleOTPError(error);
    }
  };

  const handleResendOTP = async (): Promise<void> => {
    if (counter >= 1) return;

    dispatch(setInProgress(true));
    dispatch(setOtpResendSuccess(false));

    try {
      const type = authMethod === 'phone' ? 'sms' : 'email';
      const value = authMethod === 'phone'
        ? addCountryCodeIfNotExist(phone)
        : email.trim().toLowerCase();

      const uniqueId = getOtpUniqueId();
      if (!uniqueId) {
        throw new Error('No unique ID found');
      }

      const lang = searchParams.get('lang');
      const data: Record<string, string> = {
        uniqueId,
        type,
        [type === 'sms' ? 'cellPhone' : 'email']: value,
      };
      if (lang) data.lang = lang;

      await resendLoginOtp(data).unwrap();

      setStorageCounter(180);
      dispatch(setCounter(180));
      dispatch(setOtpResendSuccess(true));
      dispatch(setInProgress(false));

      // Clear success message after 3 seconds
      setTimeout(() => {
        dispatch(setOtpResendSuccess(false));
      }, 3000);
    } catch (error) {
      handleOTPError(error);
    }
  };

  const handleBack = (): void => {
    dispatch(resetOtpState());
    dispatch(resetErrors());
  };

  const renderSignupContent = (): React.ReactNode => {
    // Show OTP verification if OTP mode is enabled
    if (isOtpModeEnabled) {
      return (
        <OTPVerification
          otpData={otpData}
          type={authMethod}
          onVerify={handleVerifyOTP}
          onResend={handleResendOTP}
          onBack={handleBack}
          isOtpModeEnabled={true}
        />
      );
    }

    // Show email or phone form based on auth method
    return (
      <div className="animate-fade-in">
        <div className="mb-8 text-center sm:text-left">
          <h1 className="text-3xl font-bold mb-2 tracking-tight text-slate-900">
            {t('signup.createAccount')}
          </h1>
          <p className="text-slate-500">
            {t('signup.getStarted')}
          </p>
        </div>

        <ToggleSwitch
          active={authMethod}
          onChange={handleAuthMethodChange}
        />

        {authMethod === 'email' ? (
          <EmailOTPForm onGetOTP={handleGetOTP} />
        ) : (
          <PhoneOTPForm onGetOTP={handleGetOTP} />
        )}

        <div className="mt-8 text-center text-sm text-slate-400">
          <p>
            {t('signup.alreadyHaveAccount')}{' '}
            <button
              onClick={() => {
                const lang = searchParams.get('lang') ?? 'en';
                navigate(`/login?lang=${lang}`);
              }}
              className="font-bold hover:underline text-blue-600"
            >
              {t('signup.logIn')}
            </button>
          </p>
        </div>
      </div>
    );
  };

  const logoUrl = routeData?.data?.logo;
  const routeBackground = routeData?.data?.background;
  const routeName = routeData?.data?.routeName;

  return (
    <LoginPage
      logoUrl={logoUrl}
      routeBackground={routeBackground}
      routeName={routeName}
    >
      <div className="absolute top-4 right-4 z-10">
        <LanguageSwitcher />
      </div>
      <div className="w-full max-w-md">
        {renderSignupContent()}
      </div>
    </LoginPage>
  );
};

export default Signup;
