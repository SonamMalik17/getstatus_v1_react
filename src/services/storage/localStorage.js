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
};

/**
 * Get value from localStorage
 * @param {string} key - Storage key
 * @returns {string|null} - Stored value or null
 */
export const getStorageItem = (key) => {
  try {
    return localStorage.getItem(key);
  } catch (error) {
    console.error(`Error getting ${key} from localStorage:`, error);
    return null;
  }
};

/**
 * Set value in localStorage
 * @param {string} key - Storage key
 * @param {string} value - Value to store
 */
export const setStorageItem = (key, value) => {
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
 * @param {string} key - Storage key
 */
export const removeStorageItem = (key) => {
  try {
    localStorage.removeItem(key);
  } catch (error) {
    console.error(`Error removing ${key} from localStorage:`, error);
  }
};

/**
 * Clear all authentication-related storage
 */
export const clearAuthStorage = () => {
  Object.values(STORAGE_KEYS).forEach(key => {
    removeStorageItem(key);
  });
};

// Token helpers
export const getToken = () => getStorageItem(STORAGE_KEYS.TOKEN);
export const setToken = (token) => setStorageItem(STORAGE_KEYS.TOKEN, token);
export const removeToken = () => removeStorageItem(STORAGE_KEYS.TOKEN);

// User data helpers
export const getUserId = () => getStorageItem(STORAGE_KEYS.USER_ID);
export const setUserId = (id) => setStorageItem(STORAGE_KEYS.USER_ID, id);

export const getEmail = () => getStorageItem(STORAGE_KEYS.EMAIL);
export const setEmail = (email) => setStorageItem(STORAGE_KEYS.EMAIL, email);

export const getCellPhone = () => getStorageItem(STORAGE_KEYS.CELL_PHONE);
export const setCellPhone = (phone) => setStorageItem(STORAGE_KEYS.CELL_PHONE, phone);

export const getLogo = () => getStorageItem(STORAGE_KEYS.LOGO);
export const setLogo = (logo) => setStorageItem(STORAGE_KEYS.LOGO, logo);

export const getBackground = () => getStorageItem(STORAGE_KEYS.BACKGROUND);
export const setBackground = (background) => setStorageItem(STORAGE_KEYS.BACKGROUND, background);

// OTP state helpers
export const getOtpUniqueId = () => getStorageItem(STORAGE_KEYS.OTP_UNIQUE_ID);
export const setOtpUniqueId = (id) => setStorageItem(STORAGE_KEYS.OTP_UNIQUE_ID, id);
export const removeOtpUniqueId = () => removeStorageItem(STORAGE_KEYS.OTP_UNIQUE_ID);

export const getCounter = () => {
  const counter = getStorageItem(STORAGE_KEYS.COUNTER);
  return counter ? parseInt(counter, 10) : 0;
};
export const setCounter = (counter) => setStorageItem(STORAGE_KEYS.COUNTER, counter.toString());
export const removeCounter = () => removeStorageItem(STORAGE_KEYS.COUNTER);

// MFA helpers
export const getMfaRequired = () => getStorageItem(STORAGE_KEYS.MFA_REQUIRED) === 'true';
export const setMfaRequired = (required) => setStorageItem(STORAGE_KEYS.MFA_REQUIRED, required ? 'true' : 'false');
export const removeMfaRequired = () => removeStorageItem(STORAGE_KEYS.MFA_REQUIRED);

// Login mode helpers
export const getLoginMode = () => getStorageItem(STORAGE_KEYS.LOGIN_MODE);
export const setLoginMode = (mode) => setStorageItem(STORAGE_KEYS.LOGIN_MODE, mode);
export const removeLoginMode = () => removeStorageItem(STORAGE_KEYS.LOGIN_MODE);

// Logout reason helpers
export const getLogoutReason = () => getStorageItem(STORAGE_KEYS.LOGOUT_REASON);
export const setLogoutReason = (reason) => setStorageItem(STORAGE_KEYS.LOGOUT_REASON, reason);
export const removeLogoutReason = () => removeStorageItem(STORAGE_KEYS.LOGOUT_REASON);

// Token expiry helpers
export const getTokenExpiry = () => {
  const expiry = getStorageItem(STORAGE_KEYS.TOKEN_EXPIRY);
  return expiry ? parseInt(expiry, 10) : 0;
};
export const setTokenExpiry = (expiry) => setStorageItem(STORAGE_KEYS.TOKEN_EXPIRY, expiry.toString());
export const removeTokenExpiry = () => removeStorageItem(STORAGE_KEYS.TOKEN_EXPIRY);

// Job/Package helpers
export const getJobId = () => getStorageItem(STORAGE_KEYS.JOB_ID);
export const setJobId = (id) => setStorageItem(STORAGE_KEYS.JOB_ID, id);

export const getPackageId = () => getStorageItem(STORAGE_KEYS.PACKAGE_ID);
export const setPackageId = (id) => setStorageItem(STORAGE_KEYS.PACKAGE_ID, id);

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

