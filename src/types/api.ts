/**
 * API Type Definitions - 2025 Standard
 * Comprehensive type safety for all API interactions
 */

/* ============================================
   Base API Types
   ============================================ */

export interface ApiResponse<T = unknown> {
  data: T;
  message?: string;
  status: number;
}

export interface ApiError {
  message: string;
  status: number;
  errors?: Record<string, string[]>;
  details?: unknown;
}

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
}

/* ============================================
   Authentication & User Types
   ============================================ */

export type AuthMethod = 'email_password' | 'email_otp' | 'phone_otp' | 'email' | 'phone' | 'password' | 'otp';
export type LoginMode = 'password' | 'otp';
export type SignupType = 'passenger' | 'stakeholder' | 'orgMember' | 'guest_user';

export interface User {
  id: string;
  email: string;
  cellPhone?: string;
  firstName?: string;
  lastName?: string;
  role?: string;
  permissions?: string[];
  createdAt: string;
  updatedAt: string;
}

export interface AuthTokens {
  token: string;
  refreshToken?: string;
  expiresAt?: string;
}

export interface AuthState {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  loading: boolean;
  error: string | null;
}

/* ============================================
   Login API Types
   ============================================ */

export interface LoginRequest {
  authMethod: AuthMethod;
  email?: string;
  cellPhone?: string;
  password?: string;
  deviceId?: string;
}

export interface LoginResponse {
  success: boolean;
  requires2FA?: boolean;
  requiresMFA?: boolean;
  userId?: string;
  token?: string;
  message?: string;
}

export interface OTPRequest {
  email?: string;
  cellPhone?: string;
  type: string;
  lang?: string;
}

export interface OTPResponse {
  success: boolean;
  message: string;
  otpSent?: boolean;
  details: {
    uniqueId: string;
    data: string | number;
  };
}

export interface OTPVerificationRequest {
  email?: string;
  cellPhone?: string;
  otp: number;
  type: string;
}

export interface OTPVerificationResponse {
  success: boolean;
  token?: string;
  userId?: string;
  message?: string;
  data?: {
    message: string;
    _id: string;
    jobId?: string;
    packageId?: string;
  };
}

export interface TwoFactorRequest {
  userId: string;
  token: string;
}

export interface TwoFactorResponse {
  success: boolean;
  finalToken?: string;
  message?: string;
}

export interface MFARequest {
  userId: string;
  deviceId: string;
  trustDevice?: boolean;
}

export interface MFAResponse {
  success: boolean;
  finalToken?: string;
  deviceTrusted?: boolean;
  message?: string;
}

/* ============================================
   Signup API Types
   ============================================ */

export interface JobType {
  id: string;
  name: string;
  description?: string;
  isActive: boolean;
}

export interface PackageInfo {
  id: string;
  name: string;
  package: {
    name: string;
    terms?: string[];
  };
  price: number;
  currency: string;
  features: string[];
  billingCycle: 'monthly' | 'yearly';
}

export interface SignupRequest {
  signupType: SignupType;
  email: string;
  password: string;
  confirmPassword: string;
  firstName?: string;
  lastName?: string;
  cellPhone?: string;
  jobTypeId?: string;
  packageId?: string;
  acceptedTerms: boolean;
  referralCode?: string;
}

export interface SignupResponse {
  success: boolean;
  userId?: string;
  token?: string;
  message?: string;
  requiresVerification?: boolean;
}

/* ============================================
   Password Management Types
   ============================================ */

export interface PasswordResetRequest {
  email: string;
}

export interface PasswordResetResponse {
  success: boolean;
  message: string;
}

export interface PasswordRestoreRequest {
  token: string;
  newPassword: string;
  confirmPassword: string;
}

export interface PasswordRestoreResponse {
  success: boolean;
  message: string;
}

export interface PasswordChangeRequest {
  currentPassword: string;
  newPassword: string;
  confirmPassword: string;
}

export interface PasswordChangeResponse {
  success: boolean;
  message: string;
}

/* ============================================
   Route & Filter Types
   ============================================ */

export interface Route {
  id: string;
  name: string;
  origin: string;
  destination: string;
  distance?: number;
  estimatedDuration?: number;
  isActive: boolean;
  createdAt: string;
}

export interface RouteFilter {
  search?: string;
  origin?: string;
  destination?: string;
  isActive?: boolean;
  page?: number;
  pageSize?: number;
}

export interface InviteRequest {
  email: string;
  role: string;
  permissions?: string[];
}

export interface InviteResponse {
  success: boolean;
  inviteId?: string;
  message?: string;
}

/* ============================================
   Type Guards
   ============================================ */

export function isApiError(error: unknown): error is ApiError {
  return (
    typeof error === 'object' &&
    error !== null &&
    'message' in error &&
    'status' in error
  );
}

export function isUser(value: unknown): value is User {
  return (
    typeof value === 'object' &&
    value !== null &&
    'id' in value &&
    'email' in value
  );
}
