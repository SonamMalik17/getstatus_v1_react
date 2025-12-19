import React from 'react';
import { useSelector } from 'react-redux';
import { useTranslation } from 'react-i18next';
import OTPVerification from './OTPVerification';

const MFAScreen = ({ onVerify, onResend, onBack }) => {
  const { t } = useTranslation();
  const otpData = useSelector((state) => state.login.otpData);
  const isNeedMFA = useSelector((state) => state.login.isNeedMFA);
  const isNeed2FA = useSelector((state) => state.login.isNeed2FA);
  const isExpireDeviceLastLogin = useSelector((state) => state.login.isExpireDeviceLastLogin);
  const isOtpModeEnabled = useSelector((state) => state.login.isOtpModeEnabled);

  const getMessage = () => {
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

