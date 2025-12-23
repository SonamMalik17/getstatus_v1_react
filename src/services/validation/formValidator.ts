/**
 * Form validation utilities matching PRD specifications
 */

// Email validation regex from PRD
const EMAIL_REGEX = /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;

// Phone validation regex for Israeli format from PRD
const PHONE_REGEX = /^((972|0))5\d([-]{0,1})\d{7}$/;

/**
 * Check email format
 * @param email - Email to validate
 * @returns Error message key or undefined if valid
 */
export const checkEmail = (email: string): string | undefined => {
  if (email && !EMAIL_REGEX.test(String(email).toLowerCase())) {
    return 'invalid_email_address';
  }
  return undefined;
};

/**
 * Check cell phone format (Israeli format)
 * @param cellPhone - Phone number to validate
 * @returns Error message key or undefined if valid
 */
export const checkCellPhone = (cellPhone: string): string | undefined => {
  if (cellPhone) {
    const updatedCellPhone = cellPhone.toString().replace(/-/g, "");
    if (!PHONE_REGEX.test(updatedCellPhone)) {
      return 'invalid_cellphone';
    }
  }
  return undefined;
};

/**
 * Format cell phone with dashes
 * @param cellPhone - Phone number to format
 * @returns Formatted phone number
 */
function formatCellPhone(cellPhone: string): string {
  if (!cellPhone) return cellPhone;
  const copy = cellPhone + "";
  const cleaned = copy.replace(/-/g, "");
  if (cleaned.length >= 3) {
    return [cleaned.slice(0, 3), '-', cleaned.slice(3)].join('');
  }
  return cellPhone;
}

/**
 * Remove country code if exists and format phone
 * @param cellPhone - Phone number
 * @returns Formatted phone without country code
 */
export const removeCountryCodeIfExist = (cellPhone: string): string => {
  const updatedCellPhone = (cellPhone ?? "").toString().replace(/-/g, "");
  if (!/^[0-9 -]+$/.test(updatedCellPhone)) return updatedCellPhone;
  if (+updatedCellPhone === 972) return '';

  const countryCodeRegex = /^972/;
  const isCountryCodeExist = countryCodeRegex.test(updatedCellPhone);

  if (isCountryCodeExist) {
    return formatCellPhone("0" + updatedCellPhone.replace(countryCodeRegex, ""));
  }

  if (cellPhone) {
    if (cellPhone.startsWith('05')) {
      return cellPhone[3] === '-' ? cellPhone : formatCellPhone(cellPhone);
    }
    return formatCellPhone("0" + cellPhone);
  }

  return formatCellPhone(cellPhone);
};

/**
 * Add country code if not exists
 * @param cellPhone - Phone number
 * @returns Phone number with country code
 */
export const addCountryCodeIfNotExist = (cellPhone: string): string => {
  if (!cellPhone) return '';
  const number = cellPhone.toString().replace(/-/g, "");
  if (number.startsWith('05')) {
    return number.replace('0', '972') + "";
  }
  return number + "";
};

/**
 * Check if data is email or cell phone
 * @param data - Input data
 * @returns Type detected
 */
export const checkDataIsEmailOrCellPhone = (data: string): 'sms' | 'email' => {
  const phoneRegex = /^((972)?(0)?)5\d([-]{0,1})\d{7}$/;
  const numberRegex = /^[0-9-]*$/;
  if (data.match(phoneRegex) !== null || data.match(numberRegex) !== null) return 'sms';
  return 'email';
};

/**
 * Check value for numeric only (for OTP)
 * @param event - Input event
 */
export const checkValue = (event: Event): void => {
  const target = event.target as HTMLInputElement;
  if (!/^\d+$/.test(target.value)) {
    target.value = "";
  }
};

/**
 * OTP Credential type for WebOTP API
 */
interface OTPCredential {
  code: string;
}

/**
 * Object with updateOTP callback
 */
interface OTPObject {
  updateOTP: (otp: OTPCredential) => void;
}

/**
 * Retrieve OTP using WebOTP API
 * @param object - Object with updateOTP callback
 */
export const retrieveOtp = (object: OTPObject): void => {
  if ('OTPCredential' in window) {
    const ac = new AbortController();
    navigator.credentials.get({
      otp: { transport: ['sms'] },
      signal: ac.signal
    } as CredentialRequestOptions).then((otp) => {
      if (otp) {
        object.updateOTP(otp as OTPCredential);
      }
    }).catch((err: unknown) => {
      console.error("Failed to retrieve OTP:", err);
    });
  } else {
    console.error("WebOTP API not supported on this browser.");
  }
};

export default {
  checkEmail,
  checkCellPhone,
  removeCountryCodeIfExist,
  addCountryCodeIfNotExist,
  checkDataIsEmailOrCellPhone,
  checkValue,
  retrieveOtp,
};
