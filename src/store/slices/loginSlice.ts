import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import {
  getOtpUniqueId,
  getCounter,
  getMfaRequired,
  getEmail,
  getCellPhone
} from '../../services/storage/localStorage';
import type { LoginSliceState, AuthMethod, LoginMode } from '@/types/redux';

/**
 * Enable OTP mode payload
 */
interface EnableOtpModePayload {
  data: string;
  uniqueId: string;
}

/**
 * Set 2FA payload
 */
interface Set2FAPayload {
  token2FA: string;
  email?: string;
}

/**
 * Set MFA payload
 */
interface SetMFAPayload {
  isExpireDeviceLastLogin?: boolean;
  email?: string;
}

/**
 * Login attempts details
 */
interface LoginAttemptsDetails {
  isLocked?: boolean;
  type?: 'temporary' | 'permanent';
  lockedUntil?: string | Date;
  pendingAttempts?: number;
  error?: string;
  err?: string;
}

const initialState: LoginSliceState = {
  // Login method state
  authMethod: 'email_password' as AuthMethod,
  loginMode: 'password' as LoginMode,

  // Form data
  email: getEmail() ?? '',
  cellPhone: getCellPhone() ?? '',
  phone: getCellPhone() ?? '', // alias for cellPhone
  password: '',
  otp: '',

  // OTP state
  counter: getCounter(),
  isOtpModeEnabled: false,
  otpData: {
    data: '',
    uniqueId: '',
  },

  // Failed attempts
  failedCount: 0,
  failAttempt: 0,
  maxFailAttempt: 10,
  showCaptcha: false,
  captchaVerified: false,
  renderCaptchaWidgetId: null,

  // MFA/2FA state
  requires2FA: false,
  requiresMFA: getMfaRequired(),
  isNeed2FA: false,
  isNeedMFA: false,
  isExpireDeviceLastLogin: false,
  twoFAToken: '',
  deviceId: '',

  // Error states
  otpError: null,
  authErr: null,
  errorMessage: null,
  invalidEmailErr: null,
  invalidCellPhoneErr: null,
  loading: false,

  // Progress states
  inProgress: false,
  startedLogin: false,
  loginAttemptsDetails: null,
};

const loginSlice = createSlice({
  name: 'login',
  initialState,
  reducers: {
    setAuthMethod: (state, action: PayloadAction<AuthMethod>) => {
      state.authMethod = action.payload;
    },
    setLoginMode: (state, action: PayloadAction<LoginMode>) => {
      state.loginMode = action.payload;
    },
    setEmail: (state, action: PayloadAction<string>) => {
      state.email = action.payload;
    },
    setPhone: (state, action: PayloadAction<string>) => {
      state.cellPhone = action.payload;
      state.phone = action.payload; // Keep both in sync
    },
    setPassword: (state, action: PayloadAction<string>) => {
      state.password = action.payload;
    },
    setOtp: (state, action: PayloadAction<string>) => {
      state.otp = action.payload;
    },
    enableOtpMode: (state, action: PayloadAction<EnableOtpModePayload>) => {
      state.loginMode = 'otp';
      state.counter = 180;
      state.isOtpModeEnabled = true;
      state.otpData = {
        data: action.payload.data,
        uniqueId: action.payload.uniqueId,
      };
    },
    setCounter: (state, action: PayloadAction<number>) => {
      state.counter = action.payload;
    },
    decrementCounter: (state) => {
      if (state.counter > 0) {
        state.counter -= 1;
      }
    },
    setNeed2FA: (state, action: PayloadAction<Set2FAPayload>) => {
      state.requires2FA = true;
      state.twoFAToken = action.payload.token2FA;
      if (action.payload.email) {
        state.email = action.payload.email;
      }
      state.counter = 180;
    },
    setNeedMFA: (state, action: PayloadAction<SetMFAPayload>) => {
      state.requiresMFA = true;
      if (action.payload.email) {
        state.email = action.payload.email;
      }
      state.counter = 180;
    },
    setFailAttempt: (state, action: PayloadAction<number>) => {
      state.failedCount = action.payload;
      state.showCaptcha = action.payload >= 10;
    },
    setCaptchaVerified: (state, action: PayloadAction<boolean>) => {
      state.showCaptcha = !action.payload;
    },
    setErrorMessage: (state, action: PayloadAction<string | null>) => {
      state.errorMessage = action.payload;
    },
    setOtpError: (state, action: PayloadAction<string | null>) => {
      state.otpError = action.payload;
    },
    setAuthErr: (state, action: PayloadAction<string | null>) => {
      state.authErr = action.payload;
    },
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.loading = action.payload;
    },
    setInProgress: (state, action: PayloadAction<boolean>) => {
      state.inProgress = action.payload;
    },
    setStartedLogin: (state, action: PayloadAction<boolean>) => {
      state.startedLogin = action.payload;
    },
    setLoginAttemptsDetails: (state, action: PayloadAction<LoginAttemptsDetails | null>) => {
      state.loginAttemptsDetails = action.payload;
    },
    setOtpResendSuccess: (state, action: PayloadAction<string>) => {
      // Store success message in errorMessage for display
      state.errorMessage = action.payload || null;
    },
    resetOtpState: (state) => {
      state.loginMode = 'password';
      state.requires2FA = false;
      state.requiresMFA = false;
      state.otp = '';
      state.counter = 0;
      state.twoFAToken = '';
      state.otpError = null;
      state.isOtpModeEnabled = false;
      state.otpData = {
        data: '',
        uniqueId: '',
      };
    },
    resetErrors: (state) => {
      state.errorMessage = null;
      state.otpError = null;
      state.authErr = null;
    },
    resetLoginState: (state) => {
      state.password = '';
      state.otp = {
        email: '',
        cellPhone: '',
        otp: '',
      };
      state.loading = false;
      state.showCaptcha = false;
    },
    setInvalidEmailErr: (state, action: PayloadAction<boolean | string>) => {
      state.invalidEmailErr = typeof action.payload === 'string' ? action.payload : (action.payload ? 'Invalid email' : null);
    },
    setInvalidCellPhoneErr: (state, action: PayloadAction<boolean | string>) => {
      state.invalidCellPhoneErr = typeof action.payload === 'string' ? action.payload : (action.payload ? 'Invalid phone number' : null);
    },
    setCaptchaWidgetId: (state, action: PayloadAction<string | null>) => {
      state.renderCaptchaWidgetId = action.payload;
    },
  },
});

export const {
  setAuthMethod,
  setLoginMode,
  setEmail,
  setPhone,
  setPassword,
  setOtp,
  enableOtpMode,
  setCounter,
  decrementCounter,
  setNeed2FA,
  setNeedMFA,
  setFailAttempt,
  setCaptchaVerified,
  setErrorMessage,
  setOtpError,
  setAuthErr,
  setLoading,
  setInProgress,
  setStartedLogin,
  setLoginAttemptsDetails,
  setOtpResendSuccess,
  resetOtpState,
  resetErrors,
  resetLoginState,
  setInvalidEmailErr,
  setInvalidCellPhoneErr,
  setCaptchaWidgetId,
} = loginSlice.actions;

export default loginSlice.reducer;
