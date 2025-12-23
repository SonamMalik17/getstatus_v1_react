/**
 * Redux State Type Definitions - 2025 Standard
 * Type-safe state management with strict typing
 */

import type {
  AuthMethod,
  LoginMode,
  SignupType,
  User,
  JobType,
  PackageInfo,
  Route,
} from './api';

// Re-export types for convenience
export type { AuthMethod, LoginMode, SignupType, User, JobType, PackageInfo };

/* ============================================
   Auth Slice State
   ============================================ */

export interface SignupDetails {
  email: string;
  cellPhone: string;
  password: string;
  signupType: SignupType;
}

export interface AuthSliceState {
  token: string | null;
  userId: string | null;
  email: string | null;
  cellPhone: string | null;
  isAuthenticated: boolean;
  user: User | null;
  signupDetails: SignupDetails | null;
  language: string;
  logoutReason: string | null;
  loading: boolean;
  error: string | null;
}

/* ============================================
   Login Slice State
   ============================================ */

export interface OTPState {
  data: string;
  uniqueId: string;
}

export interface LoginAttemptsDetails {
  isLocked?: boolean;
  type?: 'temporary' | 'permanent';
  lockedUntil?: string | Date;
  pendingAttempts?: number;
  error?: string;
  err?: string;
}

export interface LoginSliceState {
  authMethod: AuthMethod;
  loginMode: LoginMode;
  email: string;
  cellPhone: string;
  phone: string; // alias for cellPhone
  password: string;
  otp: string;
  otpData: OTPState;
  counter: number;
  failedCount: number;
  failAttempt: number;
  maxFailAttempt: number;
  showCaptcha: boolean;
  captchaVerified: boolean;
  renderCaptchaWidgetId: string | null;
  requires2FA: boolean;
  requiresMFA: boolean;
  isNeed2FA: boolean;
  isNeedMFA: boolean;
  isExpireDeviceLastLogin: boolean;
  isOtpModeEnabled: boolean;
  twoFAToken: string;
  deviceId: string;
  otpError: string | null;
  authErr: string | null;
  errorMessage: string | null;
  invalidEmailErr: string | null;
  invalidCellPhoneErr: string | null;
  loginAttemptsDetails: LoginAttemptsDetails | null;
  inProgress: boolean;
  startedLogin: boolean;
  loading: boolean;
}

/* ============================================
   Signup Slice State
   ============================================ */

export interface SignupFormData {
  email: string;
  password: string;
  confirmPassword: string;
  firstName: string;
  lastName: string;
  cellPhone: string;
  jobTypeId: string;
  jobId: string; // alias for jobTypeId
  packageId: string;
  acceptedTerms: boolean;
  referralCode: string;
}

export interface SignupSliceState {
  signupType: SignupType;
  formData: Partial<SignupFormData>;
  jobs: JobType[];
  selectedJob: JobType | null;
  selectedJobId: string | null;
  packageInfo: PackageInfo | null;
  packageId: string | null;
  fromMarketingPage: boolean;
  step: number;
  errors: Record<string, string>;
  loading: boolean;
  success: boolean;
  previousSignupType: SignupType | null;
  signupAsStakeholder: boolean;
  apiError: string | null;
  signupInProgress: boolean;
  route: Route | null;
  isSignupTypeStakeholder: boolean;
  signupDetails: User | null;
  isLoading: boolean;
}

/* ============================================
   UI Slice State
   ============================================ */

export interface UISliceState {
  selectedTab: string;
  loginStep: number;
  showPassword: boolean;
  theme: 'light' | 'dark';
  language: 'en' | 'he';
  sidebarOpen: boolean;
  modalOpen: boolean;
  notifications: Notification[];
}

export interface Notification {
  id: string;
  type: 'success' | 'error' | 'warning' | 'info';
  message: string;
  duration?: number;
  timestamp: number;
}

/* ============================================
   Root State
   ============================================ */

export interface RootState {
  auth: AuthSliceState;
  login: LoginSliceState;
  signup: SignupSliceState;
  ui: UISliceState;
}

/* ============================================
   Redux Action Payload Types
   ============================================ */

export interface SetUserPayload {
  userId: string;
  email: string;
  token: string;
}

export interface SetSignupDetailsPayload {
  email: string;
  cellPhone: string;
  password: string;
  signupType: SignupType;
}

export interface SetErrorPayload {
  error: string;
}

export interface SetOTPPayload {
  field: keyof OTPState;
  value: string;
}

export interface SetFormDataPayload {
  field: keyof SignupFormData;
  value: string | boolean;
}

export interface SetFormErrorPayload {
  field: string;
  error: string;
}

/* ============================================
   Thunk Return Types
   ============================================ */

export interface ThunkConfig {
  state: RootState;
  rejectValue: string;
}
