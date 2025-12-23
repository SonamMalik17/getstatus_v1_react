import React, { useEffect, useState, type FC, type ChangeEvent, type KeyboardEvent } from 'react';
import { useDispatch } from 'react-redux';
import { useNavigate, useParams, useSearchParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Lock, Eye, EyeOff, Check } from 'lucide-react';
import LoginPage from '../components/login/LoginPage';
import InputField from '../components/common/InputField';
import Button from '../components/common/Button';
import LanguageSwitcher from '../components/common/LanguageSwitcher';
import { validatePassword } from '../services/validation/passwordValidator';
import { useResetPasswordMutation, useGetUserByResetTokenQuery } from '../store/api/authApi';
import { useGetRoutePreviewQuery } from '../store/api/authApi';
import { setUser } from '../store/slices/authSlice';

const ResetPassword: FC = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { restoreToken } = useParams<{ restoreToken: string }>();
  const [searchParams] = useSearchParams();
  const { t } = useTranslation();
  const [password, setPassword] = useState<string>('');
  const [confirmPassword, setConfirmPassword] = useState<string>('');
  const [showPassword, setShowPassword] = useState<boolean>(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState<boolean>(false);
  const [passErr, setPassErr] = useState<string>('');
  const [confirmPassErr, setConfirmPassErr] = useState<string>('');
  const [error, setError] = useState<string>('');
  const [used, setUsed] = useState<boolean>(false);
  const [success, setSuccess] = useState<boolean>(false);

  const routeId = searchParams.get('routeId');
  const lang = searchParams.get('lang') ?? 'en';

  const [resetPassword, { isLoading }] = useResetPasswordMutation();
  const { data: userData, isLoading: isLoadingUser } = useGetUserByResetTokenQuery(
    restoreToken ?? '',
    { skip: !restoreToken }
  );
  const { data: routeData } = useGetRoutePreviewQuery(routeId ?? '', { skip: !routeId });

  useEffect(() => {
    if (userData?.user?.email) {
      // User data loaded, can show email if needed
    }
  }, [userData]);

  const handlePasswordChange = (e: ChangeEvent<HTMLInputElement>): void => {
    const value = e.target.value;
    setPassword(value);

    if (passErr || confirmPassErr) {
      const errors = validatePassword(value, confirmPassword);
      setPassErr(errors.passErr);
      setConfirmPassErr(errors.confirmPassErr);
    }

    if (error || used) {
      setError('');
      setUsed(false);
    }
  };

  const handleConfirmPasswordChange = (e: ChangeEvent<HTMLInputElement>): void => {
    const value = e.target.value;
    setConfirmPassword(value);

    if (passErr || confirmPassErr) {
      const errors = validatePassword(password, value);
      setPassErr(errors.passErr);
      setConfirmPassErr(errors.confirmPassErr);
    }

    if (error || used) {
      setError('');
      setUsed(false);
    }
  };

  const handlePasswordBlur = (): void => {
    const errors = validatePassword(password, confirmPassword);
    setPassErr(errors.passErr);
    setConfirmPassErr(errors.confirmPassErr);
  };

  const handleConfirmPasswordBlur = (): void => {
    const errors = validatePassword(password, confirmPassword);
    setPassErr(errors.passErr);
    setConfirmPassErr(errors.confirmPassErr);
  };

  const handleKeyPress = (e: KeyboardEvent<HTMLInputElement>): void => {
    if (e.key === 'Enter' && canReset()) {
      handleResetPassword();
    }
  };

  const handleResetPassword = async (): Promise<void> => {
    const errors = validatePassword(password, confirmPassword);
    if (errors.passErr || errors.confirmPassErr) {
      setPassErr(errors.passErr);
      setConfirmPassErr(errors.confirmPassErr);
      return;
    }

    setError('');
    setUsed(false);

    try {
      const result = await resetPassword({
        password,
        restoreToken: restoreToken ?? undefined
      }).unwrap();

      setSuccess(true);

      if (result.user?.token) {
        // User is logged in - set user data and redirect
        dispatch(setUser({
          token: result.user.token,
          _id: result.user._id,
          email: result.user.email,
          logo: result.user.logo,
          background: result.user.background,
          language: lang,
        }));
        navigate('/home');
      } else {
        // No token - redirect to login with message
        const params = new URLSearchParams();
        params.set('lang', lang);
        params.set('logoutReason', 'password_reset');
        navigate(`/login?${params.toString()}`);
      }
    } catch (err: any) {
      console.error('Reset password error:', err);
      if (err.data && Array.isArray(err.data) && err.data[0]) {
        const errorData = err.data[0];
        if (errorData.reason === 'Used') {
          setUsed(true);
        } else {
          setError(errorData.error ?? errorData.err ?? t('resetPassword.errorOccurred'));
        }
      } else {
        setError(t('resetPassword.errorOccurred'));
      }
    }
  };

  const canReset = (): boolean => {
    if (isLoading || isLoadingUser) return false;
    if (!password || !confirmPassword) return false;
    if (passErr || confirmPassErr) return false;
    return true;
  };

  if (isLoadingUser && restoreToken) {
    return (
      <LoginPage
        logoUrl={routeData?.data?.logo}
        routeBackground={routeData?.data?.background}
        routeName={routeData?.data?.routeName}
      >
        <div className="w-full max-w-md text-center">
          <p className="text-slate-500">{t('common.loading')}</p>
        </div>
      </LoginPage>
    );
  }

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
        <div className="mb-8 text-center">
          <h1 className="text-3xl font-bold mb-2 tracking-tight text-slate-900">
            {t('resetPassword.newPassword')}
          </h1>
          <p className="text-slate-500">
            {userData?.user?.email
              ? t('resetPassword.enterNewPasswordFor', { email: userData.user.email })
              : t('resetPassword.enterNewPassword')}
          </p>
        </div>

        {success && (
          <div className="mb-6 p-4 border border-green-200 bg-green-50 rounded-xl">
            <p className="text-sm text-green-700">
              {t('resetPassword.passwordResetSuccess')}
            </p>
          </div>
        )}

        {error && (
          <div className="mb-6 p-4 border border-red-200 bg-red-50 rounded-xl">
            <p className="text-sm text-red-700">{error}</p>
          </div>
        )}

        {used && (
          <div className="mb-6 p-4 border border-red-200 bg-red-50 rounded-xl">
            <p className="text-sm text-red-700 mb-2">
              {t('resetPassword.resetLinkUsed')}
            </p>
            <button
              onClick={() => {
                const params = new URLSearchParams();
                params.set('lang', lang);
                if (routeId) params.set('routeId', routeId);
                navigate(`/restorePassword?${params.toString()}`);
              }}
              className="text-sm font-semibold text-blue-600 hover:text-blue-800 hover:underline"
            >
              {t('resetPassword.requestNewReset')}
            </button>
          </div>
        )}

        {!success && (
          <>
            <div className="mb-4">
              <label className="block text-xs font-bold uppercase tracking-wider mb-2 text-slate-500">
                {t('resetPassword.newPasswordLabel')}
              </label>
              <div className="relative group">
                <div className="absolute left-3.5 top-1/2 -translate-y-1/2 transition-colors duration-300 text-slate-400 group-focus-within:text-blue-600">
                  <Lock size={20} />
                </div>
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={handlePasswordChange}
                  onBlur={handlePasswordBlur}
                  onKeyPress={handleKeyPress}
                  placeholder={t('resetPassword.enterNewPasswordPlaceholder')}
                  name="password"
                  id="password"
                  className={`
                    w-full px-4 py-3.5 pl-11 pr-11 rounded-xl outline-none transition-all duration-300 border
                    ${passErr ? 'border-red-500 bg-red-50' : 'bg-slate-50 border-slate-200'}
                    text-slate-900 placeholder-slate-400
                    focus:bg-white focus:border-blue-500 focus:shadow-[0_0_0_4px_rgba(59,130,246,0.1)]
                  `}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 transition-colors"
                >
                  {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                </button>
              </div>
              {passErr && (
                <div className="mt-1 text-sm text-red-500">{passErr}</div>
              )}
            </div>

            <div className="mb-6">
              <label className="block text-xs font-bold uppercase tracking-wider mb-2 text-slate-500">
                {t('resetPassword.confirmPasswordLabel')}
              </label>
              <div className="relative group">
                <div className="absolute left-3.5 top-1/2 -translate-y-1/2 transition-colors duration-300 text-slate-400 group-focus-within:text-blue-600">
                  <Lock size={20} />
                </div>
                <input
                  type={showConfirmPassword ? 'text' : 'password'}
                  value={confirmPassword}
                  onChange={handleConfirmPasswordChange}
                  onBlur={handleConfirmPasswordBlur}
                  onKeyPress={handleKeyPress}
                  placeholder={t('resetPassword.confirmNewPasswordPlaceholder')}
                  name="confirmPassword"
                  id="confirmPassword"
                  className={`
                    w-full px-4 py-3.5 pl-11 pr-11 rounded-xl outline-none transition-all duration-300 border
                    ${confirmPassErr ? 'border-red-500 bg-red-50' : 'bg-slate-50 border-slate-200'}
                    text-slate-900 placeholder-slate-400
                    focus:bg-white focus:border-blue-500 focus:shadow-[0_0_0_4px_rgba(59,130,246,0.1)]
                  `}
                />
                <button
                  type="button"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 transition-colors"
                >
                  {showConfirmPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                </button>
              </div>
              {confirmPassErr && (
                <div className="mt-1 text-sm text-red-500">{confirmPassErr}</div>
              )}
            </div>

            <Button onClick={handleResetPassword} disabled={!canReset()}>
              {isLoading ? t('resetPassword.resetting') : <>{t('resetPassword.continue')} <Check size={18} /></>}
            </Button>
          </>
        )}
      </div>
    </LoginPage>
  );
};

export default ResetPassword;
