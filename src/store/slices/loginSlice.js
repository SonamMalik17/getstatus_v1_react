import { createSlice } from '@reduxjs/toolkit';
import { 
  getOtpUniqueId, 
  getCounter, 
  getMfaRequired,
  getEmail,
  getCellPhone 
} from '../../services/storage/localStorage';

const initialState = {
  // Login method state
  authMethod: 'email', // 'email' | 'phone'
  loginMode: 'password', // 'password' | 'otp'
  
  // Form data
  email: getEmail() || '',
  phone: getCellPhone() || '',
  password: '',
  otp: '',
  
  // OTP state
  isOtpModeEnabled: false,
  otpData: '',
  counter: getCounter() || 0,
  otpUniqueId: getOtpUniqueId() || null,
  
  // MFA/2FA state
  isNeed2FA: false,
  isNeedMFA: getMfaRequired() || false,
  isExpireDeviceLastLogin: false,
  token2FA: null,
  
  // Failed attempts
  failAttempt: 0,
  maxFailAttempt: 10,
  captchaVerified: false,
  renderCaptchaWidgetId: null,
  
  // Error states
  errorMessage: '',
  otpError: false,
  authErr: false,
  invalidEmailErr: false,
  invalidCellPhoneErr: false,
  loginAttemptsDetails: null,
  
  // UI state
  inProgress: false,
  startedLogin: false,
  otpResendSuccess: '',
};

const loginSlice = createSlice({
  name: 'login',
  initialState,
  reducers: {
    setAuthMethod: (state, action) => {
      state.authMethod = action.payload;
    },
    setLoginMode: (state, action) => {
      state.loginMode = action.payload;
    },
    setEmail: (state, action) => {
      state.email = action.payload;
    },
    setPhone: (state, action) => {
      state.phone = action.payload;
    },
    setPassword: (state, action) => {
      state.password = action.payload;
    },
    setOtp: (state, action) => {
      state.otp = action.payload;
    },
    enableOtpMode: (state, action) => {
      state.isOtpModeEnabled = true;
      // Don't set isNeed2FA here - that's only for password login requiring 2FA
      state.otpData = action.payload.data;
      state.otpUniqueId = action.payload.uniqueId;
      state.counter = 180;
    },
    setCounter: (state, action) => {
      state.counter = action.payload;
    },
    decrementCounter: (state) => {
      if (state.counter > 0) {
        state.counter -= 1;
      }
    },
    setNeed2FA: (state, action) => {
      state.isNeed2FA = true;
      state.token2FA = action.payload.token2FA;
      state.otpData = action.payload.email || state.email;
      state.counter = 180;
    },
    setNeedMFA: (state, action) => {
      state.isNeedMFA = true;
      state.isExpireDeviceLastLogin = action.payload.isExpireDeviceLastLogin || false;
      state.isOtpModeEnabled = true;
      state.otpData = action.payload.email || state.email;
      state.counter = 180;
    },
    setFailAttempt: (state, action) => {
      state.failAttempt = action.payload;
    },
    setCaptchaVerified: (state, action) => {
      state.captchaVerified = action.payload;
    },
    setCaptchaWidgetId: (state, action) => {
      state.renderCaptchaWidgetId = action.payload;
    },
    setErrorMessage: (state, action) => {
      state.errorMessage = action.payload;
    },
    setOtpError: (state, action) => {
      state.otpError = action.payload;
    },
    setAuthErr: (state, action) => {
      state.authErr = action.payload;
    },
    setInvalidEmailErr: (state, action) => {
      state.invalidEmailErr = action.payload;
    },
    setInvalidCellPhoneErr: (state, action) => {
      state.invalidCellPhoneErr = action.payload;
    },
    setLoginAttemptsDetails: (state, action) => {
      state.loginAttemptsDetails = action.payload;
    },
    setInProgress: (state, action) => {
      state.inProgress = action.payload;
    },
    setStartedLogin: (state, action) => {
      state.startedLogin = action.payload;
    },
    setOtpResendSuccess: (state, action) => {
      state.otpResendSuccess = action.payload;
    },
    resetOtpState: (state) => {
      state.isOtpModeEnabled = false;
      state.isNeed2FA = false;
      state.isNeedMFA = false;
      state.otpData = '';
      state.counter = 0;
      state.otpUniqueId = null;
      state.token2FA = null;
      state.otp = '';
      state.otpError = false;
      state.otpResendSuccess = '';
    },
    resetErrors: (state) => {
      state.errorMessage = '';
      state.otpError = false;
      state.authErr = false;
      state.invalidEmailErr = false;
      state.invalidCellPhoneErr = false;
      state.loginAttemptsDetails = null;
    },
    resetLoginState: (state) => {
      state.password = '';
      state.otp = '';
      state.startedLogin = false;
      state.inProgress = false;
      state.captchaVerified = false;
      state.renderCaptchaWidgetId = null;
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
  setCaptchaWidgetId,
  setErrorMessage,
  setOtpError,
  setAuthErr,
  setInvalidEmailErr,
  setInvalidCellPhoneErr,
  setLoginAttemptsDetails,
  setInProgress,
  setStartedLogin,
  setOtpResendSuccess,
  resetOtpState,
  resetErrors,
  resetLoginState,
} = loginSlice.actions;

export default loginSlice.reducer;

