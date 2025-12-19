import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useTranslation } from 'react-i18next';
import { Phone } from 'lucide-react';
import InputField from '../common/InputField';
import Button from '../common/Button';
import { setPhone, setInvalidCellPhoneErr } from '../../store/slices/loginSlice';
import { checkCellPhone, removeCountryCodeIfExist } from '../../services/validation/formValidator';
import { formatPhone } from '../../utils/phoneFormatter';

const PhoneOTPForm = ({ onGetOTP }) => {
  const dispatch = useDispatch();
  const { t } = useTranslation();
  const phone = useSelector((state) => state.login.phone);
  const invalidCellPhoneErr = useSelector((state) => state.login.invalidCellPhoneErr);
  const inProgress = useSelector((state) => state.login.inProgress);

  const handlePhoneChange = (e) => {
    let value = e.target.value;
    // Remove non-numeric characters except dashes
    value = value.replace(/[^\d-]/g, '');
    // Format with dash
    if (value.length > 3 && !value.includes('-')) {
      value = formatPhone(value);
    }
    dispatch(setPhone(value));
    
    // If there's an error, re-validate on change to clear it when user fixes it
    if (invalidCellPhoneErr) {
      if (value) {
        const error = checkCellPhone(value);
        if (!error) {
          // Clear error if phone becomes valid
          dispatch(setInvalidCellPhoneErr(false));
        }
      } else {
        // Clear error if phone is empty
        dispatch(setInvalidCellPhoneErr(false));
      }
    }
  };

  const handlePhoneBlur = () => {
    const error = checkCellPhone(phone);
    if (error) {
      // Set error and keep it until user fixes it
      dispatch(setInvalidCellPhoneErr(true));
    } else {
      // Clear error if phone is valid
      dispatch(setInvalidCellPhoneErr(false));
      // Format phone on blur
      const formatted = removeCountryCodeIfExist(phone);
      if (formatted !== phone) {
        dispatch(setPhone(formatted));
      }
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && canGetOTP()) {
      handleGetOTP();
    }
  };

  const canGetOTP = () => {
    if (inProgress) return false;
    if (!phone) return false;
    // Check if phone is valid
    const phoneError = checkCellPhone(phone);
    if (phoneError || invalidCellPhoneErr) return false;
    return true;
  };

  const handleGetOTP = () => {
    if (!canGetOTP()) return;
    onGetOTP();
  };

  return (
    <div className="animate-fade-in">
      <InputField
        label={t('login.mobileNumber')}
        type="tel"
        icon={Phone}
        placeholder={t('login.phonePlaceholder')}
        value={phone}
        onChange={handlePhoneChange}
        onBlur={handlePhoneBlur}
        error={invalidCellPhoneErr ? t('login.invalidPhone') : null}
        onKeyPress={handleKeyPress}
        name="cellPhone"
        id="cellPhone"
        inputMode="tel"
      />

      <div className="mb-4">
        <p className="text-sm text-slate-500">
          {t('login.phoneOtpDescription')}
        </p>
      </div>

      <Button onClick={handleGetOTP} disabled={!canGetOTP()}>
        {t('login.getLoginCode')}
      </Button>
    </div>
  );
};

export default PhoneOTPForm;

