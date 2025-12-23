/**
 * API endpoint constants
 */

const API_BASE = '/api';

export const ENDPOINTS = {
  // Authentication
  SEND_LOGIN_OTP: `${API_BASE}/auth/local/otp`,
  LOCAL_AUTHENTICATE: `${API_BASE}/auth/local`,
  LOCAL_OTP_LOGIN_AUTHENTICATE: `${API_BASE}/auth/local/verify`,
  LOCAL_AUTHENTICATE_OTP: `${API_BASE}/auth/validate2fa`,
  RESEND_LOGIN_OTP: `${API_BASE}/auth/local/resend`,
  RESEND_OTP: `${API_BASE}/auth/resendLoginOtp`,
  GET_FAILED_LOGIN_COUNT: `${API_BASE}/checkfailedLoginCount`,
  GET_USER_ROLE: `${API_BASE}/user/role`,
  VALIDATE_TOKEN: `${API_BASE}/validateToken`,
  EXPIRE_TOKEN: `${API_BASE}/expireToken`,

  // Route
  GET_ROUTE_PREVIEW: `${API_BASE}/route/preview`,

  // Password Reset
  ASK_FOR_RESET: `${API_BASE}/users/restorePassword`,
  RESET_PASSWORD: `${API_BASE}/users/resetPassword`,
  RESET_PASSWORD_WITH_TOKEN: `${API_BASE}/users/restore`,

  // Signup
  GET_USER_SIGNUP_DETAILS: `${API_BASE}/signup/details/user`,
  PASSENGER_SIGNUP: `${API_BASE}/self/passenger/signup`,
  STAKEHOLDER_SIGNUP: `${API_BASE}/stakeholder/signup`,
  GET_JOB_TYPES: `${API_BASE}/business/jobs`,
  GET_PACKAGE: `${API_BASE}/signup/package`,
  GET_LEGAL_URL: `${API_BASE}/users/profile/legal`, // Or hardcode
} as const;

export default ENDPOINTS;
