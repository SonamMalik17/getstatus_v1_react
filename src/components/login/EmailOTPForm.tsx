import type { FC, ChangeEvent, KeyboardEvent } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useTranslation } from 'react-i18next';
import { Mail } from 'lucide-react';
import type { RootState } from '@/types/redux';
import InputField from '../common/InputField';
import Button from '../common/Button';
import CAPTCHA from './CAPTCHA';
import { setEmail, setInvalidEmailErr } from '../../store/slices/loginSlice';
import { checkEmail } from '../../services/validation/formValidator';
import { useFailedLoginCountQuery } from '../../hooks/useFailedLoginCount';

interface EmailOTPFormProps {
  onGetOTP: () => void;
}

const EmailOTPForm: FC<EmailOTPFormProps> = ({ onGetOTP }) => {
  const dispatch = useDispatch();
  const { t } = useTranslation();
  const email = useSelector((state: RootState) => state.login.email);
  const invalidEmailErr = useSelector((state: RootState) => state.login.invalidEmailErr);
  const captchaVerified = useSelector((state: RootState) => state.login.captchaVerified);
  const failAttempt = useSelector((state: RootState) => state.login.failAttempt);
  const maxFailAttempt = useSelector((state: RootState) => state.login.maxFailAttempt);
  const inProgress = useSelector((state: RootState) => state.login.inProgress);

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

  const handleKeyPress = (e: KeyboardEvent<HTMLInputElement>): void => {
    if (e.key === 'Enter' && canGetOTP()) {
      handleGetOTP();
    }
  };

  const canGetOTP = (): boolean => {
    if (inProgress) return false;
    const trimmedEmail = email.trim();
    if (!trimmedEmail) return false;
    // Check if email is valid
    const emailError = checkEmail(trimmedEmail);
    if (emailError || invalidEmailErr) return false;
    if (failAttempt >= maxFailAttempt && !captchaVerified) return false;
    return true;
  };

  const handleGetOTP = (): void => {
    if (!canGetOTP()) return;
    onGetOTP();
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

      <div className="mb-4">
        <p className="text-sm text-slate-500">
          {t('login.otpDescription')}
        </p>
      </div>

      <CAPTCHA />

      <Button onClick={handleGetOTP} disabled={!canGetOTP()}>
        {t('login.getLoginCode')}
      </Button>
    </div>
  );
};

export default EmailOTPForm;
