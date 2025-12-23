import type { FC, ChangeEvent, KeyboardEvent } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useTranslation } from 'react-i18next';
import { Mail, Lock, Eye, EyeOff } from 'lucide-react';
import type { RootState } from '@/types/redux';
import InputField from '../common/InputField';
import Button from '../common/Button';
import CAPTCHA from './CAPTCHA';
import { setEmail, setPassword, setInvalidEmailErr, setAuthErr } from '../../store/slices/loginSlice';
import { toggleShowPassword } from '../../store/slices/uiSlice';
import { checkEmail } from '../../services/validation/formValidator';
import { useFailedLoginCountQuery } from '../../hooks/useFailedLoginCount';
import { getLoginErrorMessage } from '../../utils/errorHandler';

interface EmailPasswordFormProps {
  onLogin: () => void;
  onForgotPassword: () => void;
}

const EmailPasswordForm: FC<EmailPasswordFormProps> = ({ onLogin, onForgotPassword }) => {
  const dispatch = useDispatch();
  const { t } = useTranslation();
  const email = useSelector((state: RootState) => state.login.email);
  const password = useSelector((state: RootState) => state.login.password);
  const showPassword = useSelector((state: RootState) => state.ui.showPassword);
  const invalidEmailErr = useSelector((state: RootState) => state.login.invalidEmailErr);
  const authErr = useSelector((state: RootState) => state.login.authErr);
  const loginAttemptsDetails = useSelector((state: RootState) => state.login.loginAttemptsDetails);
  const captchaVerified = useSelector((state: RootState) => state.login.captchaVerified);
  const failAttempt = useSelector((state: RootState) => state.login.failAttempt);
  const maxFailAttempt = useSelector((state: RootState) => state.login.maxFailAttempt);
  const inProgress = useSelector((state: RootState) => state.login.inProgress);
  const startedLogin = useSelector((state: RootState) => state.login.startedLogin);

  // Check failed login count on email blur
  const { captchaSiteKey } = useFailedLoginCountQuery(email, !!email);

  const handleEmailChange = (e: ChangeEvent<HTMLInputElement>): void => {
    const value = e.target.value;
    dispatch(setEmail(value));

    // If there's an error, re-validate on change to clear it when user fixes it
    if (invalidEmailErr) {
      const trimmedValue = value.trim();
      if (trimmedValue) {
        const error = checkEmail(trimmedValue);
        if (!error) {
          // Clear error if email becomes valid
          dispatch(setInvalidEmailErr(false));
        }
      } else {
        // Clear error if email is empty
        dispatch(setInvalidEmailErr(false));
      }
    }

    if (authErr) {
      dispatch(setAuthErr(false));
    }
  };

  const handleEmailBlur = (): void => {
    const trimmedEmail = email.trim();
    if (trimmedEmail) {
      const error = checkEmail(trimmedEmail);
      if (error) {
        // Set error and keep it until user fixes it
        dispatch(setInvalidEmailErr(true));
      } else {
        // Clear error if email is valid
        dispatch(setInvalidEmailErr(false));
        // Update email with trimmed value
        if (trimmedEmail !== email) {
          dispatch(setEmail(trimmedEmail));
        }
      }
    } else {
      // Clear error if email is empty
      dispatch(setInvalidEmailErr(false));
    }
  };

  const handlePasswordChange = (e: ChangeEvent<HTMLInputElement>): void => {
    dispatch(setPassword(e.target.value));
    if (authErr) {
      dispatch(setAuthErr(false));
    }
  };

  const handleKeyPress = (e: KeyboardEvent<HTMLInputElement>): void => {
    if (e.key === 'Enter' && canLogin()) {
      handleLogin();
    }
  };

  const canLogin = (): boolean => {
    if (startedLogin || inProgress) return false;
    const trimmedEmail = email.trim();
    if (!trimmedEmail) return false;
    // Check if email is valid
    const emailError = checkEmail(trimmedEmail);
    if (emailError || invalidEmailErr) return false;
    if (!password) return false;
    if (failAttempt >= maxFailAttempt && !captchaVerified) return false;
    return true;
  };

  const handleLogin = (): void => {
    if (!canLogin()) return;
    onLogin();
  };

  return (
    <div className="animate-fade-in">
      <InputField
        label={t('login.emailAddress')}
        type="email"
        icon={Mail}
        placeholder={t('login.emailPlaceholder')}
        value={email}
        onChange={handleEmailChange}
        onBlur={handleEmailBlur}
        error={invalidEmailErr ? t('login.invalidEmail') : undefined}
        onKeyPress={handleKeyPress}
        name="email"
        id="email"
      />

      <div className="mb-3">
        <label className="block text-xs font-bold uppercase tracking-wider mb-1.5 text-slate-500">
          {t('common.password')}
        </label>
        <div className="relative group">
          <div className="absolute top-1/2 -translate-y-1/2 transition-colors duration-300 text-slate-400 group-focus-within:text-blue-600 input-icon">
            <Lock size={20} />
          </div>
          <input
            type={showPassword ? 'text' : 'password'}
            value={password}
            onChange={handlePasswordChange}
            onKeyPress={handleKeyPress}
            placeholder="••••••••"
            name="password"
            id="password"
            className={`
              w-full px-4 py-3 rounded-xl outline-none transition-all duration-300 border password-input
              ${authErr ? 'border-red-500 bg-red-50' : 'bg-slate-50 border-slate-200'}
              text-slate-900 placeholder-slate-400
              focus:bg-white focus:border-blue-500 focus:shadow-[0_0_0_4px_rgba(59,130,246,0.1)]
            `}
          />
          <button
            type="button"
            onClick={() => dispatch(toggleShowPassword())}
            className="absolute top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 transition-colors password-toggle"
          >
            {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
          </button>
        </div>
      </div>

      <div className="flex justify-end mb-4">
        <button
          onClick={onForgotPassword}
          className="text-xs font-semibold hover:underline text-blue-600 hover:text-blue-800"
        >
          {t('login.forgotPassword')}
        </button>
      </div>

      <CAPTCHA />

      {authErr && (
        <div className="mb-3 p-3 bg-red-50 border border-red-200 rounded-xl">
          <p className="text-sm text-red-600 font-medium">
            {getLoginErrorMessage(loginAttemptsDetails) ?? t('login.invalidEmailOrPassword')}
          </p>
        </div>
      )}

      <Button onClick={handleLogin} disabled={!canLogin()}>
        {t('login.logIn')}
      </Button>
    </div>
  );
};

export default EmailPasswordForm;
