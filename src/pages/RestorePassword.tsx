import React, { useEffect, useState, type FC, type ChangeEvent, type KeyboardEvent } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Mail, ArrowLeft } from 'lucide-react';
import type { RootState } from '@/types';
import LoginPage from '../components/login/LoginPage';
import InputField from '../components/common/InputField';
import Button from '../components/common/Button';
import LanguageSwitcher from '../components/common/LanguageSwitcher';
import { setEmail, setInvalidEmailErr, setLoginAttemptsDetails, setAuthErr } from '../store/slices/loginSlice';
import { checkEmail } from '../services/validation/formValidator';
import { useAskForResetMutation } from '../store/api/authApi';
import { getLoginErrorMessage } from '../utils/errorHandler';
import { useGetRoutePreviewQuery } from '../store/api/authApi';

const ISRAEL_CITY_IMG = "https://images.unsplash.com/photo-1544971587-b842c27f8e14?q=80&w=1975&auto=format&fit=crop";

const RestorePassword: FC = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { t } = useTranslation();
  const [success, setSuccess] = useState<boolean>(false);
  const [error, setError] = useState<string>('');
  const [failed, setFailed] = useState<boolean>(false);

  const email = useSelector((state: RootState) => state.login.email);
  const invalidEmailErr = useSelector((state: RootState) => state.login.invalidEmailErr);
  const authErr = useSelector((state: RootState) => state.login.authErr);
  const loginAttemptsDetails = useSelector((state: RootState) => state.login.loginAttemptsDetails);
  const routeId = searchParams.get('routeId');
  const lang = searchParams.get('lang') ?? 'en';

  const [askForReset, { isLoading }] = useAskForResetMutation();
  const { data: routeData } = useGetRoutePreviewQuery(routeId ?? '', { skip: !routeId });

  useEffect(() => {
    dispatch(setAuthErr(false));
    dispatch(setLoginAttemptsDetails(null));
    setFailed(false);
    setError('');
    setSuccess(false);
  }, [dispatch]);

  const handleEmailChange = (e: ChangeEvent<HTMLInputElement>): void => {
    const value = e.target.value;
    dispatch(setEmail(value));

    if (invalidEmailErr) {
      const trimmedValue = value.trim();
      if (trimmedValue) {
        const emailError = checkEmail(trimmedValue);
        if (!emailError) {
          dispatch(setInvalidEmailErr(false));
        }
      } else {
        dispatch(setInvalidEmailErr(false));
      }
    }

    if (authErr || failed) {
      dispatch(setAuthErr(false));
      setFailed(false);
    }
  };

  const handleEmailBlur = (): void => {
    const trimmedEmail = email.trim();
    if (trimmedEmail) {
      const emailError = checkEmail(trimmedEmail);
      if (emailError) {
        dispatch(setInvalidEmailErr(true));
      } else {
        dispatch(setInvalidEmailErr(false));
        if (trimmedEmail !== email) {
          dispatch(setEmail(trimmedEmail));
        }
      }
    } else {
      dispatch(setInvalidEmailErr(false));
    }
  };

  const handleRestorePassword = async (): Promise<void> => {
    if (invalidEmailErr) return;
    if (!email || !email.trim()) {
      setFailed(true);
      setTimeout(() => setFailed(false), 1000);
      return;
    }

    const trimmedEmail = email.trim().toLowerCase();
    dispatch(setAuthErr(false));
    setFailed(false);
    setError('');
    setSuccess(false);

    try {
      const result = await askForReset({ type: 'email', email: trimmedEmail }).unwrap();

      if (result.message === 'reset_email_send_limit_exceeded') {
        setError('reset_email_send_limit_exceeded');
      } else if (result.message === 'otp_sent_successfully') {
        // Show success message - OTP was sent, user should check email/SMS
        setSuccess(true);
      } else {
        // Default success - password reset link sent
        setSuccess(true);
      }
    } catch (err: any) {
      console.error('Restore password error:', err);
      if (err.data && Array.isArray(err.data) && err.data[0]) {
        dispatch(setLoginAttemptsDetails(err.data[0]));
      }
      setFailed(true);
    }
  };

  const handleKeyPress = (e: KeyboardEvent<HTMLInputElement>): void => {
    if (e.key === 'Enter' && canRestore()) {
      handleRestorePassword();
    }
  };

  const canRestore = (): boolean => {
    if (isLoading) return false;
    const trimmedEmail = email.trim();
    if (!trimmedEmail) return false;
    const emailError = checkEmail(trimmedEmail);
    if (emailError || invalidEmailErr) return false;
    return true;
  };

  return (
    <LoginPage
      logoUrl={routeData?.data?.logo}
      routeBackground={routeData?.data?.background}
      routeName={routeData?.data?.routeName}
    >
      <div className="absolute top-4 right-4 z-10">
        <LanguageSwitcher />
      </div>
      <div className="w-full max-w-md">
        {success && (
          <div className="mb-6 p-4 border border-green-200 bg-green-50 rounded-xl">
            <p className="text-sm text-green-700 font-medium mb-4">
              {t('restorePassword.resetInstructionsSent')}
            </p>
            <button
              onClick={() => {
                const params = new URLSearchParams();
                params.set('lang', lang);
                if (routeId) params.set('routeId', routeId);
                navigate(`/login?${params.toString()}`);
              }}
              className="text-sm font-semibold text-blue-600 hover:text-blue-800 hover:underline"
            >
              <ArrowLeft size={14} className="inline mr-1" />
              {t('restorePassword.backToLogin')}
            </button>
          </div>
        )}

        {error && (
          <div className="mb-6 p-4 border border-red-200 bg-red-50 rounded-xl">
            <p className="text-sm text-red-700">
              {error === 'reset_email_send_limit_exceeded'
                ? t('restorePassword.emailSendLimitExceeded')
                : error}
            </p>
          </div>
        )}

        {!success && !error && (
          <>
            <div className="mb-8 text-center sm:text-left">
              <h1 className="text-3xl font-bold mb-2 tracking-tight text-slate-900">
                {t('restorePassword.resetPassword')}
              </h1>
              <p className="text-slate-500">
                {t('restorePassword.enterEmail')}
              </p>
            </div>

            <InputField
              label={t('restorePassword.emailAddress')}
              type="email"
              icon={Mail}
              placeholder={t('restorePassword.emailPlaceholder')}
              value={email}
              onChange={handleEmailChange}
              onBlur={handleEmailBlur}
              error={invalidEmailErr ? t('restorePassword.invalidEmail') : null}
              onKeyPress={handleKeyPress}
              name="email"
              id="email"
              autoFocus
            />

            {failed && (
              <div className="mt-2 text-sm text-red-500">
                {getLoginErrorMessage(loginAttemptsDetails)}
              </div>
            )}

            <div className="mt-6">
              <Button onClick={handleRestorePassword} disabled={!canRestore()}>
                {isLoading ? t('restorePassword.sending') : t('restorePassword.continue')}
              </Button>
            </div>

            {!routeId && !success && (
              <div className="mt-6 text-center">
                <button
                  onClick={() => {
                    const params = new URLSearchParams();
                    params.set('lang', lang);
                    navigate(`/login?${params.toString()}`);
                  }}
                  className="text-sm font-semibold text-blue-600 hover:text-blue-800 hover:underline"
                >
                  <ArrowLeft size={14} className="inline mr-1" />
                  {t('restorePassword.backToLogin')}
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </LoginPage>
  );
};

export default RestorePassword;
