import type { FC } from 'react';
import { useSelector } from 'react-redux';
import { useTranslation } from 'react-i18next';
import type { RootState } from '@/types/redux';
import OTPVerification from './OTPVerification';

interface MFAScreenProps {
  onVerify: (otp: string) => void;
  onResend: () => void;
  onBack?: () => void;
}

const MFAScreen: FC<MFAScreenProps> = ({ onVerify, onResend, onBack }) => {
  const { t } = useTranslation();
  const otpData = useSelector((state: RootState) => state.login.otpData);
  const isNeedMFA = useSelector((state: RootState) => state.login.isNeedMFA);
  const isNeed2FA = useSelector((state: RootState) => state.login.isNeed2FA);
  const isExpireDeviceLastLogin = useSelector((state: RootState) => state.login.isExpireDeviceLastLogin);
  const isOtpModeEnabled = useSelector((state: RootState) => state.login.isOtpModeEnabled);

  const getMessage = (): string => {
    if (isExpireDeviceLastLogin) {
      return t('login.lastLoginExpired');
    }
    if (isNeedMFA) {
      return t('login.mfaRequired');
    }
    if (isNeed2FA) {
      return t('login.twoFactorRequired');
    }
    return t('login.verifyIdentity');
  };

  return (
    <div>
      {isNeedMFA && (
        <div className="mb-6 text-center text-slate-600">
          <p className="text-sm">{getMessage()}</p>
        </div>
      )}
      <OTPVerification
        otpData={otpData}
        type={isOtpModeEnabled ? 'email' : 'email'}
        onVerify={onVerify}
        onResend={onResend}
        onBack={onBack}
        isOtpModeEnabled={isOtpModeEnabled}
      />
    </div>
  );
};

export default MFAScreen;
