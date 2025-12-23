/**
 * Error handling and message formatting utilities
 */

/**
 * Login attempt details from backend
 */
interface LoginDetails {
  error?: string;
  err?: string;
  isLocked?: boolean;
  type?: 'temporary' | 'permanent';
  lockedUntil?: string | Date;
  pendingAttempts?: number;
}

/**
 * Translation function type
 */
type TranslateFunction = (key: string, params?: Record<string, string | number>) => string;

/**
 * Format time period for temporary account locks
 * @param futureDate - Future date when account unlocks
 * @returns Formatted time period
 */
export const getTimeWithText = (futureDate: string | Date): string => {
  const minutesDifference = Math.ceil((new Date(futureDate).getTime() - new Date().getTime()) / 60000);

  if (minutesDifference >= 60) {
    const hours = Math.floor(minutesDifference / 60);
    const remainingMinutes = minutesDifference % 60;

    return remainingMinutes === 0
      ? `${hours} hours`
      : `${hours} hours ${remainingMinutes} minutes`;
  } else {
    return `${minutesDifference} minutes`;
  }
};

/**
 * Format counter as MM:SS
 * @param counter - Counter in seconds
 * @returns Formatted time (MM:SS)
 */
export const formatCounter = (counter: number): string => {
  if (counter > 0) {
    const m = Math.floor(counter % 3600 / 60);
    const s = Math.floor(counter % 3600 % 60);
    return `0${m}:${s > 9 ? s : '0' + s}`;
  } else {
    return `00:00`;
  }
};

/**
 * Handle locked account error messages
 * @param loginDetails - Login attempt details
 * @param translate - Translation function
 * @returns Error message or null
 */
export const handleLockedAccount = (
  loginDetails: LoginDetails | null | undefined,
  translate: TranslateFunction
): string | null => {
  if (!loginDetails || !loginDetails.isLocked) return null;

  if (loginDetails.type === 'temporary' && loginDetails.lockedUntil) {
    const timePeriod = getTimeWithText(loginDetails.lockedUntil);
    return translate('temporarily_locked', { timePeriod });
  }

  if (loginDetails.type === 'permanent') {
    return translate('permanently_locked');
  }

  return null;
};

/**
 * Get login error message with context (simple version without translation)
 * @param loginDetails - Login attempt details from backend
 * @returns Error message
 */
export const getLoginErrorMessage = (loginDetails: LoginDetails | null | undefined): string => {
  if (!loginDetails) {
    return 'Invalid email or password';
  }

  // Check for specific error messages
  if (loginDetails.error) {
    return loginDetails.error;
  }

  if (loginDetails.err === 'cellPhone_missing') {
    return 'Cell phone missing. Contact admin.';
  }

  // Check for locked account first (highest priority)
  if (loginDetails.isLocked) {
    if (loginDetails.type === 'temporary' && loginDetails.lockedUntil) {
      const timePeriod = getTimeWithText(loginDetails.lockedUntil);
      return `Account temporarily locked. Please try again in ${timePeriod}.`;
    }
    if (loginDetails.type === 'permanent') {
      return 'Account permanently locked. Please contact support.';
    }
    return 'Account is locked. Please contact support.';
  }

  // Check for pending attempts (remaining attempts before lock)
  // Only show if account is not already locked
  if (loginDetails.pendingAttempts !== undefined && loginDetails.pendingAttempts !== null) {
    if (loginDetails.pendingAttempts === 0) {
      return 'Invalid email or password. Account will be locked after this attempt.';
    } else if (loginDetails.pendingAttempts === 1) {
      return 'Invalid email or password. 1 attempt remaining before account is locked.';
    } else if (loginDetails.pendingAttempts > 1) {
      return `Invalid email or password. ${loginDetails.pendingAttempts} attempts remaining before account is locked.`;
    }
  }

  // Default error message
  return 'Invalid email or password';
};

/**
 * Get login error message with context
 * @param defaultError - Default error key
 * @param loginDetails - Login attempt details
 * @param translate - Translation function
 * @returns Translated error message
 */
export const getLoginError = (
  defaultError: string,
  loginDetails: LoginDetails | null | undefined,
  translate: TranslateFunction
): string => {
  if (loginDetails) {
    // Check for pending attempts
    if (loginDetails.pendingAttempts) {
      return translate(defaultError, {
        remainingAttempts: loginDetails.pendingAttempts
      });
    }

    // Check for locked account
    const lockedAccountError = handleLockedAccount(loginDetails, translate);
    if (lockedAccountError) {
      return lockedAccountError;
    }
  }

  return translate(defaultError ?? 'internal_error');
};

export default {
  getTimeWithText,
  formatCounter,
  handleLockedAccount,
  getLoginError,
  getLoginErrorMessage,
};
