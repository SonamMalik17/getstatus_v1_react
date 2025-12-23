/**
 * LocalStorage helper functions for token, user data, and OTP state management
 */

const STORAGE_KEYS = {
  TOKEN: 'token',
  USER_ID: '_id',
  EMAIL: 'email',
  CELL_PHONE: 'cellPhone',
  LOGO: 'logo',
  BACKGROUND: 'background',
  OTP_UNIQUE_ID: 'otpUniqueId',
  COUNTER: 'counter',
  MFA_REQUIRED: 'mfaRequired',
  LOGIN_MODE: 'loginMode',
  LOGOUT_REASON: 'logoutReason',
  TOKEN_EXPIRY: 'tokenExpiry',
  JOB_ID: 'jobId',
  PACKAGE_ID: 'packageId',
} as const;

/**
 * Get value from localStorage
 * @param key - Storage key
 * @returns Stored value or null
 */
export const getStorageItem = (key: string): string | null => {
  try {
    return localStorage.getItem(key);
  } catch (error) {
    console.error(`Error getting ${key} from localStorage:`, error);
    return null;
  }
};

/**
 * Set value in localStorage
 * @param key - Storage key
 * @param value - Value to store
 */
export const setStorageItem = (key: string, value: string | null | undefined): void => {
  try {
    if (value === null || value === undefined) {
      localStorage.removeItem(key);
    } else {
      localStorage.setItem(key, value);
    }
  } catch (error) {
    console.error(`Error setting ${key} in localStorage:`, error);
  }
};

/**
 * Remove value from localStorage
 * @param key - Storage key
 */
export const removeStorageItem = (key: string): void => {
  try {
    localStorage.removeItem(key);
  } catch (error) {
    console.error(`Error removing ${key} from localStorage:`, error);
  }
};

/**
 * Clear all authentication-related storage
 */
export const clearAuthStorage = (): void => {
  Object.values(STORAGE_KEYS).forEach(key => {
    removeStorageItem(key);
  });
};

// Token helpers
export const getToken = (): string | null => getStorageItem(STORAGE_KEYS.TOKEN);
export const setToken = (token: string): void => setStorageItem(STORAGE_KEYS.TOKEN, token);
export const removeToken = (): void => removeStorageItem(STORAGE_KEYS.TOKEN);

// User data helpers
export const getUserId = (): string | null => getStorageItem(STORAGE_KEYS.USER_ID);
export const setUserId = (id: string): void => setStorageItem(STORAGE_KEYS.USER_ID, id);

export const getEmail = (): string | null => getStorageItem(STORAGE_KEYS.EMAIL);
export const setEmail = (email: string): void => setStorageItem(STORAGE_KEYS.EMAIL, email);

export const getCellPhone = (): string | null => getStorageItem(STORAGE_KEYS.CELL_PHONE);
export const setCellPhone = (phone: string): void => setStorageItem(STORAGE_KEYS.CELL_PHONE, phone);

export const getLogo = (): string | null => getStorageItem(STORAGE_KEYS.LOGO);
export const setLogo = (logo: string): void => setStorageItem(STORAGE_KEYS.LOGO, logo);

export const getBackground = (): string | null => getStorageItem(STORAGE_KEYS.BACKGROUND);
export const setBackground = (background: string): void => setStorageItem(STORAGE_KEYS.BACKGROUND, background);

// OTP state helpers
export const getOtpUniqueId = (): string | null => getStorageItem(STORAGE_KEYS.OTP_UNIQUE_ID);
export const setOtpUniqueId = (id: string): void => setStorageItem(STORAGE_KEYS.OTP_UNIQUE_ID, id);
export const removeOtpUniqueId = (): void => removeStorageItem(STORAGE_KEYS.OTP_UNIQUE_ID);

export const getCounter = (): number => {
  const counter = getStorageItem(STORAGE_KEYS.COUNTER);
  return counter !== null ? parseInt(counter, 10) : 0;
};
export const setCounter = (counter: number): void => setStorageItem(STORAGE_KEYS.COUNTER, counter.toString());
export const removeCounter = (): void => removeStorageItem(STORAGE_KEYS.COUNTER);

// MFA helpers
export const getMfaRequired = (): boolean => getStorageItem(STORAGE_KEYS.MFA_REQUIRED) === 'true';
export const setMfaRequired = (required: boolean): void => setStorageItem(STORAGE_KEYS.MFA_REQUIRED, required ? 'true' : 'false');
export const removeMfaRequired = (): void => removeStorageItem(STORAGE_KEYS.MFA_REQUIRED);

// Login mode helpers
export const getLoginMode = (): string | null => getStorageItem(STORAGE_KEYS.LOGIN_MODE);
export const setLoginMode = (mode: string): void => setStorageItem(STORAGE_KEYS.LOGIN_MODE, mode);
export const removeLoginMode = (): void => removeStorageItem(STORAGE_KEYS.LOGIN_MODE);

// Logout reason helpers
export const getLogoutReason = (): string | null => getStorageItem(STORAGE_KEYS.LOGOUT_REASON);
export const setLogoutReason = (reason: string): void => setStorageItem(STORAGE_KEYS.LOGOUT_REASON, reason);
export const removeLogoutReason = (): void => removeStorageItem(STORAGE_KEYS.LOGOUT_REASON);

// Token expiry helpers
export const getTokenExpiry = (): number => {
  const expiry = getStorageItem(STORAGE_KEYS.TOKEN_EXPIRY);
  return expiry !== null ? parseInt(expiry, 10) : 0;
};
export const setTokenExpiry = (expiry: number): void => setStorageItem(STORAGE_KEYS.TOKEN_EXPIRY, expiry.toString());
export const removeTokenExpiry = (): void => removeStorageItem(STORAGE_KEYS.TOKEN_EXPIRY);

// Job/Package helpers
export const getJobId = (): string | null => getStorageItem(STORAGE_KEYS.JOB_ID);
export const setJobId = (id: string): void => setStorageItem(STORAGE_KEYS.JOB_ID, id);

export const getPackageId = (): string | null => getStorageItem(STORAGE_KEYS.PACKAGE_ID);
export const setPackageId = (id: string): void => setStorageItem(STORAGE_KEYS.PACKAGE_ID, id);

export default {
  getStorageItem,
  setStorageItem,
  removeStorageItem,
  clearAuthStorage,
  getToken,
  setToken,
  removeToken,
  getUserId,
  setUserId,
  getEmail,
  setEmail,
  getCellPhone,
  setCellPhone,
  getLogo,
  setLogo,
  getBackground,
  setBackground,
  getOtpUniqueId,
  setOtpUniqueId,
  removeOtpUniqueId,
  getCounter,
  setCounter,
  removeCounter,
  getMfaRequired,
  setMfaRequired,
  removeMfaRequired,
  getLoginMode,
  setLoginMode,
  removeLoginMode,
  getLogoutReason,
  setLogoutReason,
  removeLogoutReason,
  getTokenExpiry,
  setTokenExpiry,
  removeTokenExpiry,
  getJobId,
  setJobId,
  getPackageId,
  setPackageId,
};
