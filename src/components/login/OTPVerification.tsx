import type { FC } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useTranslation } from 'react-i18next';
import { ArrowLeft, Check } from 'lucide-react';
import type { RootState } from '@/types/redux';
import OTPInput from '../common/OTPInput';
import Button from '../common/Button';
import { setOtp, setOtpError } from '../../store/slices/loginSlice';
import useOTPTimer from '../../hooks/useOTPTimer';
import useWebOTP from '../../hooks/useWebOTP';

interface OTPVerificationProps {
  otpData: string;
  type: string;
  onVerify: (otp: string) => void;
  onResend: () => void;
  onBack?: () => void;
  isOtpModeEnabled?: boolean;
}

const OTPVerification: FC<OTPVerificationProps> = ({
  otpData,
  type,
  onVerify,
  onResend,
  onBack,
  isOtpModeEnabled = true
}) => {
  const dispatch = useDispatch();
  const { t } = useTranslation();
  const otp = useSelector((state: RootState) => state.login.otp);
  const otpError = useSelector((state: RootState) => state.login.otpError);
  const startedLogin = useSelector((state: RootState) => state.login.startedLogin);
  const { formattedCounter, counter } = useOTPTimer();

  // Auto-retrieve OTP from SMS if supported
  useWebOTP((otpCode: string) => {
    dispatch(setOtp(otpCode));
    if (otpCode.length === 6) {
      setTimeout(() => onVerify(otpCode), 100);
    }
  });

  const handleOtpChange = (value: string): void => {
    dispatch(setOtp(value));
    if (otpError) {
      dispatch(setOtpError(false));
    }
  };

  const handleOtpComplete = (value: string): void => {
    if (value.length === 6 && !startedLogin) {
      onVerify(value);
    }
  };

  const canVerify = (): boolean => {
    if (startedLogin) return false;
    if (otp.length !== 6) return false;
    if (otpError) return false;
    if (counter < 1 && !isOtpModeEnabled) return false;
    return true;
  };

  const handleVerify = (): void => {
    if (!canVerify()) return;
    onVerify(otp);
  };

  const handleResend = (): void => {
    if (counter >= 1) return;
    onResend();
  };

  return (
    <div className="animate-fade-in">
      {onBack && (
        <button
          onClick={onBack}
          className="mb-6 flex items-center gap-2 text-sm font-semibold transition-colors text-slate-500 hover:text-slate-900"
        >
          <div className="p-1.5 rounded-full transition-colors bg-slate-100 hover:bg-slate-200">
            <ArrowLeft size={14} />
          </div>
          {t('common.back')}
        </button>
      )}

      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2 tracking-tight text-slate-900">
          {isOtpModeEnabled ? t('login.enterCode') : t('login.enterOtp')}
        </h1>
        <p className="text-slate-500">
          {isOtpModeEnabled ? (
            <>
              {t('login.codeSentTo')} <span className="font-semibold text-blue-500">{otpData}</span>
            </>
          ) : (
            <>
              {t('login.sentTo')} <span className="font-semibold text-blue-500">{otpData}</span>
            </>
          )}
        </p>
      </div>

      <OTPInput
        value={otp}
        onChange={handleOtpChange}
        onComplete={handleOtpComplete}
        disabled={startedLogin}
        error={otpError ? 'error' : undefined}
      />

      <div className="flex justify-end mb-4">
        <span className="text-sm text-slate-500">{formattedCounter}</span>
      </div>

      {otpError && (
        <div className="mb-4 text-sm text-red-500">
          {t('login.otpVerificationFailed')}
        </div>
      )}

      <div className="flex gap-3 mb-4">
        <Button onClick={handleVerify} disabled={!canVerify()}>
          {t('common.continue')} <Check size={18} />
        </Button>
        {counter < 1 && (
          <Button onClick={handleResend} variant="secondary">
            {t('login.resendCode')}
          </Button>
        )}
      </div>

      {onBack && (
        <div className="text-center">
          <button
            onClick={onBack}
            className="text-sm font-semibold hover:underline text-blue-600"
          >
            {t('login.goBackToLogin')}
          </button>
        </div>
      )}
    </div>
  );
};

export default OTPVerification;
