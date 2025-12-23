import { createApi } from '@reduxjs/toolkit/query/react';
import { type AxiosError } from 'axios';
import apiClient from '../../services/api/client';
import ENDPOINTS from '../../services/api/endpoints';
import type {
  LoginRequest,
  LoginResponse,
  OTPRequest,
  OTPResponse,
  OTPVerificationRequest,
  OTPVerificationResponse,
  TwoFactorRequest,
  TwoFactorResponse,
  PasswordResetRequest,
  PasswordResetResponse,
  PasswordRestoreRequest,
  PasswordRestoreResponse,
  SignupRequest,
  SignupResponse,
  JobType,
  PackageInfo,
  User,
} from '@/types/api';

/**
 * Failed login count response
 */
interface FailedLoginCountResponse {
  failedLoginCount: number;
  captchaSiteKey?: string;
}

/**
 * User role response
 */
interface UserRoleResponse {
  role: string;
  permissions?: string[];
}

/**
 * Token validation response
 */
interface TokenValidationResponse {
  valid: boolean;
  userId?: string;
  email?: string;
}

/**
 * Route preview response
 */
interface RoutePreviewResponse {
  id: string;
  name: string;
  origin: string;
  destination: string;
  distance?: number;
  estimatedDuration?: number;
}

/**
 * Password reset payload
 */
interface ResetPasswordPayload {
  password: string;
  restoreToken?: string;
}

/**
 * Generic API error
 */
interface ApiErrorResponse {
  status: number;
  data: unknown;
}

export const authApi = createApi({
  reducerPath: 'authApi',
  baseQuery: () => ({ data: null }), // Not used, we use queryFn instead
  tagTypes: ['Auth', 'User'],
  endpoints: (builder) => ({
    // Send login OTP
    sendLoginOtp: builder.mutation<OTPResponse, OTPRequest>({
      queryFn: async (data) => {
        try {
          const result = await apiClient.post<OTPResponse>(ENDPOINTS.SEND_LOGIN_OTP, data);
          return { data: result.data };
        } catch (error) {
          const axiosError = error as AxiosError;
          return {
            error: {
              status: axiosError.response?.status ?? 500,
              data: axiosError.response?.data ?? axiosError.message,
            } as ApiErrorResponse,
          };
        }
      },
    }),

    // Password authentication
    localAuthenticate: builder.mutation<LoginResponse, LoginRequest>({
      queryFn: async (data) => {
        try {
          const result = await apiClient.post<LoginResponse>(ENDPOINTS.LOCAL_AUTHENTICATE, data);
          return { data: result.data };
        } catch (error) {
          const axiosError = error as AxiosError;
          return {
            error: {
              status: axiosError.response?.status ?? 500,
              data: axiosError.response?.data ?? axiosError.message,
            } as ApiErrorResponse,
          };
        }
      },
    }),

    // OTP login authentication
    localOtpLoginAuthenticate: builder.mutation<OTPVerificationResponse, OTPVerificationRequest>({
      queryFn: async (data) => {
        try {
          const result = await apiClient.post<OTPVerificationResponse>(ENDPOINTS.LOCAL_OTP_LOGIN_AUTHENTICATE, data);
          return { data: result.data };
        } catch (error) {
          const axiosError = error as AxiosError;
          return {
            error: {
              status: axiosError.response?.status ?? 500,
              data: axiosError.response?.data ?? axiosError.message,
            } as ApiErrorResponse,
          };
        }
      },
    }),

    // 2FA OTP authentication
    localAuthenticateOtp: builder.mutation<TwoFactorResponse, TwoFactorRequest>({
      queryFn: async (data) => {
        try {
          const result = await apiClient.post<TwoFactorResponse>(ENDPOINTS.LOCAL_AUTHENTICATE_OTP, data);
          return { data: result.data };
        } catch (error) {
          const axiosError = error as AxiosError;
          return {
            error: {
              status: axiosError.response?.status ?? 500,
              data: axiosError.response?.data ?? axiosError.message,
            } as ApiErrorResponse,
          };
        }
      },
    }),

    // Resend login OTP
    resendLoginOtp: builder.mutation<OTPResponse, OTPRequest>({
      queryFn: async (data) => {
        try {
          const result = await apiClient.post<OTPResponse>(ENDPOINTS.RESEND_LOGIN_OTP, data);
          return { data: result.data };
        } catch (error) {
          const axiosError = error as AxiosError;
          return {
            error: {
              status: axiosError.response?.status ?? 500,
              data: axiosError.response?.data ?? axiosError.message,
            } as ApiErrorResponse,
          };
        }
      },
    }),

    // Resend 2FA OTP
    resendOTP: builder.mutation<OTPResponse, OTPRequest>({
      queryFn: async (data) => {
        try {
          const result = await apiClient.post<OTPResponse>(ENDPOINTS.RESEND_OTP, data);
          return { data: result.data };
        } catch (error) {
          const axiosError = error as AxiosError;
          return {
            error: {
              status: axiosError.response?.status ?? 500,
              data: axiosError.response?.data ?? axiosError.message,
            } as ApiErrorResponse,
          };
        }
      },
    }),

    // Get failed login count
    getUserFailedLoginCount: builder.query<FailedLoginCountResponse, string>({
      queryFn: async (email) => {
        try {
          const result = await apiClient.get<FailedLoginCountResponse>(`${ENDPOINTS.GET_FAILED_LOGIN_COUNT}?email=${encodeURIComponent(email)}`);
          return { data: result.data };
        } catch (error) {
          const axiosError = error as AxiosError;
          return {
            error: {
              status: axiosError.response?.status ?? 500,
              data: axiosError.response?.data ?? axiosError.message,
            } as ApiErrorResponse,
          };
        }
      },
    }),

    // Get user role (for analytics)
    getUserRole: builder.query<UserRoleResponse, void>({
      queryFn: async () => {
        try {
          const result = await apiClient.get<UserRoleResponse>(ENDPOINTS.GET_USER_ROLE);
          return { data: result.data };
        } catch (error) {
          const axiosError = error as AxiosError;
          return {
            error: {
              status: axiosError.response?.status ?? 500,
              data: axiosError.response?.data ?? axiosError.message,
            } as ApiErrorResponse,
          };
        }
      },
    }),

    // Validate token
    validateToken: builder.query<TokenValidationResponse, void>({
      queryFn: async () => {
        try {
          const result = await apiClient.get<TokenValidationResponse>(ENDPOINTS.VALIDATE_TOKEN);
          return { data: result.data };
        } catch (error) {
          const axiosError = error as AxiosError;
          return {
            error: {
              status: axiosError.response?.status ?? 500,
              data: axiosError.response?.data ?? axiosError.message,
            } as ApiErrorResponse,
          };
        }
      },
    }),

    // Get route preview
    getRoutePreview: builder.query<RoutePreviewResponse, string>({
      queryFn: async (routeId) => {
        try {
          const result = await apiClient.get<RoutePreviewResponse>(`${ENDPOINTS.GET_ROUTE_PREVIEW}/${routeId}`);
          return { data: result.data };
        } catch (error) {
          const axiosError = error as AxiosError;
          return {
            error: {
              status: axiosError.response?.status ?? 500,
              data: axiosError.response?.data ?? axiosError.message,
            } as ApiErrorResponse,
          };
        }
      },
    }),

    // Ask for password reset
    askForReset: builder.mutation<PasswordResetResponse, PasswordResetRequest>({
      queryFn: async (data) => {
        try {
          const result = await apiClient.post<PasswordResetResponse>(ENDPOINTS.ASK_FOR_RESET, data);
          return { data: result.data };
        } catch (error) {
          const axiosError = error as AxiosError;
          return {
            error: {
              status: axiosError.response?.status ?? 500,
              data: axiosError.response?.data ?? axiosError.message,
            } as ApiErrorResponse,
          };
        }
      },
    }),

    // Reset password
    resetPassword: builder.mutation<PasswordRestoreResponse, ResetPasswordPayload>({
      queryFn: async ({ password, restoreToken }) => {
        try {
          const url = restoreToken !== undefined
            ? `${ENDPOINTS.RESET_PASSWORD_WITH_TOKEN}/${restoreToken}`
            : ENDPOINTS.RESET_PASSWORD;
          const result = await apiClient.post<PasswordRestoreResponse>(url, { password });
          return { data: result.data };
        } catch (error) {
          const axiosError = error as AxiosError;
          return {
            error: {
              status: axiosError.response?.status ?? 500,
              data: axiosError.response?.data ?? axiosError.message,
            } as ApiErrorResponse,
          };
        }
      },
    }),

    // Get user by reset token (uses same endpoint as reset with GET)
    getUserByResetToken: builder.query<User, string>({
      queryFn: async (restoreToken) => {
        try {
          const result = await apiClient.get<User>(`${ENDPOINTS.RESET_PASSWORD_WITH_TOKEN}/${restoreToken}`);
          return { data: result.data };
        } catch (error) {
          const axiosError = error as AxiosError;
          return {
            error: {
              status: axiosError.response?.status ?? 500,
              data: axiosError.response?.data ?? axiosError.message,
            } as ApiErrorResponse,
          };
        }
      },
    }),

    // Get user signup details
    getUserForSignup: builder.query<User, string>({
      queryFn: async (userId) => {
        try {
          const result = await apiClient.get<User>(`${ENDPOINTS.GET_USER_SIGNUP_DETAILS}/${userId}`);
          return { data: result.data };
        } catch (error) {
          const axiosError = error as AxiosError;
          return {
            error: {
              status: axiosError.response?.status ?? 500,
              data: axiosError.response?.data ?? axiosError.message,
            } as ApiErrorResponse,
          };
        }
      },
    }),

    // Passenger signup
    passengerSignup: builder.mutation<SignupResponse, SignupRequest>({
      queryFn: async (data) => {
        try {
          const result = await apiClient.post<SignupResponse>(ENDPOINTS.PASSENGER_SIGNUP, data);
          return { data: result.data };
        } catch (error) {
          const axiosError = error as AxiosError;
          return {
            error: {
              status: axiosError.response?.status ?? 500,
              data: axiosError.response?.data ?? axiosError.message,
            } as ApiErrorResponse,
          };
        }
      },
    }),

    // Stakeholder signup
    stakeholderSignup: builder.mutation<SignupResponse, SignupRequest>({
      queryFn: async (data) => {
        try {
          const result = await apiClient.post<SignupResponse>(ENDPOINTS.STAKEHOLDER_SIGNUP, data);
          return { data: result.data };
        } catch (error) {
          const axiosError = error as AxiosError;
          return {
            error: {
              status: axiosError.response?.status ?? 500,
              data: axiosError.response?.data ?? axiosError.message,
            } as ApiErrorResponse,
          };
        }
      },
    }),

    // Get job types
    getAllJobTypes: builder.query<JobType[], string | undefined>({
      queryFn: async (query = '') => {
        try {
          const url = query !== '' ? `${ENDPOINTS.GET_JOB_TYPES}?${query}=true` : ENDPOINTS.GET_JOB_TYPES;
          const result = await apiClient.get<{ success: boolean; data: JobType[] } | JobType[]>(url);
          // Extract data array from response: {success: true, data: [...]}
          const jobsData = ('data' in result.data) ? (result.data.data ?? []) : (result.data ?? []);
          return { data: jobsData };
        } catch (error) {
          const axiosError = error as AxiosError;
          return {
            error: {
              status: axiosError.response?.status ?? 500,
              data: axiosError.response?.data ?? axiosError.message,
            } as ApiErrorResponse,
          };
        }
      },
    }),

    // Get package details
    getPackage: builder.query<PackageInfo, string>({
      queryFn: async (packageId) => {
        try {
          const result = await apiClient.get<PackageInfo>(`${ENDPOINTS.GET_PACKAGE}/${packageId}`);
          return { data: result.data };
        } catch (error) {
          const axiosError = error as AxiosError;
          return {
            error: {
              status: axiosError.response?.status ?? 500,
              data: axiosError.response?.data ?? axiosError.message,
            } as ApiErrorResponse,
          };
        }
      },
    }),
  }),
});

export const {
  useSendLoginOtpMutation,
  useLocalAuthenticateMutation,
  useLocalOtpLoginAuthenticateMutation,
  useLocalAuthenticateOtpMutation,
  useResendLoginOtpMutation,
  useResendOTPMutation,
  useGetUserFailedLoginCountQuery,
  useGetUserRoleQuery,
  useValidateTokenQuery,
  useGetRoutePreviewQuery,
  useAskForResetMutation,
  useResetPasswordMutation,
  useGetUserByResetTokenQuery,
  useGetUserForSignupQuery,
  usePassengerSignupMutation,
  useStakeholderSignupMutation,
  useGetAllJobTypesQuery,
  useGetPackageQuery,
} = authApi;

export default authApi;
