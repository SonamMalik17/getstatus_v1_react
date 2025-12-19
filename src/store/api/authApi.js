import { createApi } from '@reduxjs/toolkit/query/react';
import apiClient from '../../services/api/client';
import ENDPOINTS from '../../services/api/endpoints';

export const authApi = createApi({
  reducerPath: 'authApi',
  baseQuery: () => ({ data: null }), // Not used, we use queryFn instead
  tagTypes: ['Auth', 'User'],
  endpoints: (builder) => ({
    // Send login OTP
    sendLoginOtp: builder.mutation({
      queryFn: async (data) => {
        try {
          const result = await apiClient.post(ENDPOINTS.SEND_LOGIN_OTP, data);
          return { data: result.data };
        } catch (error) {
          return {
            error: {
              status: error.response?.status,
              data: error.response?.data || error.message,
            },
          };
        }
      },
    }),
    
    // Password authentication
    localAuthenticate: builder.mutation({
      queryFn: async (data) => {
        try {
          const result = await apiClient.post(ENDPOINTS.LOCAL_AUTHENTICATE, data);
          return { data: result.data };
        } catch (error) {
          return {
            error: {
              status: error.response?.status,
              data: error.response?.data || error.message,
            },
          };
        }
      },
    }),
    
    // OTP login authentication
    localOtpLoginAuthenticate: builder.mutation({
      queryFn: async (data) => {
        try {
          const result = await apiClient.post(ENDPOINTS.LOCAL_OTP_LOGIN_AUTHENTICATE, data);
          return { data: result.data };
        } catch (error) {
          return {
            error: {
              status: error.response?.status,
              data: error.response?.data || error.message,
            },
          };
        }
      },
    }),
    
    // 2FA OTP authentication
    localAuthenticateOtp: builder.mutation({
      queryFn: async (data) => {
        try {
          const result = await apiClient.post(ENDPOINTS.LOCAL_AUTHENTICATE_OTP, data);
          return { data: result.data };
        } catch (error) {
          return {
            error: {
              status: error.response?.status,
              data: error.response?.data || error.message,
            },
          };
        }
      },
    }),
    
    // Resend login OTP
    resendLoginOtp: builder.mutation({
      queryFn: async (data) => {
        try {
          const result = await apiClient.post(ENDPOINTS.RESEND_LOGIN_OTP, data);
          return { data: result.data };
        } catch (error) {
          return {
            error: {
              status: error.response?.status,
              data: error.response?.data || error.message,
            },
          };
        }
      },
    }),
    
    // Resend 2FA OTP
    resendOTP: builder.mutation({
      queryFn: async (data) => {
        try {
          const result = await apiClient.post(ENDPOINTS.RESEND_OTP, data);
          return { data: result.data };
        } catch (error) {
          return {
            error: {
              status: error.response?.status,
              data: error.response?.data || error.message,
            },
          };
        }
      },
    }),
    
    // Get failed login count
    getUserFailedLoginCount: builder.query({
      queryFn: async (email) => {
        try {
          const result = await apiClient.get(`${ENDPOINTS.GET_FAILED_LOGIN_COUNT}?email=${encodeURIComponent(email)}`);
          return { data: result.data };
        } catch (error) {
          return {
            error: {
              status: error.response?.status,
              data: error.response?.data || error.message,
            },
          };
        }
      },
    }),
    
    // Get user role (for analytics)
    getUserRole: builder.query({
      queryFn: async () => {
        try {
          const result = await apiClient.get(ENDPOINTS.GET_USER_ROLE);
          return { data: result.data };
        } catch (error) {
          return {
            error: {
              status: error.response?.status,
              data: error.response?.data || error.message,
            },
          };
        }
      },
    }),
    
    // Validate token
    validateToken: builder.query({
      queryFn: async () => {
        try {
          const result = await apiClient.get(ENDPOINTS.VALIDATE_TOKEN);
          return { data: result.data };
        } catch (error) {
          return {
            error: {
              status: error.response?.status,
              data: error.response?.data || error.message,
            },
          };
        }
      },
    }),
    
    // Get route preview
    getRoutePreview: builder.query({
      queryFn: async (routeId) => {
        try {
          const result = await apiClient.get(`${ENDPOINTS.GET_ROUTE_PREVIEW}/${routeId}`);
          return { data: result.data };
        } catch (error) {
          return {
            error: {
              status: error.response?.status,
              data: error.response?.data || error.message,
            },
          };
        }
      },
    }),
    
    // Ask for password reset
    askForReset: builder.mutation({
      queryFn: async (data) => {
        try {
          const result = await apiClient.post(ENDPOINTS.ASK_FOR_RESET, data);
          return { data: result.data };
        } catch (error) {
          return {
            error: {
              status: error.response?.status,
              data: error.response?.data || error.message,
            },
          };
        }
      },
    }),
    
    // Reset password
    resetPassword: builder.mutation({
      queryFn: async ({ password, restoreToken }) => {
        try {
          const url = restoreToken 
            ? `${ENDPOINTS.RESET_PASSWORD_WITH_TOKEN}/${restoreToken}`
            : ENDPOINTS.RESET_PASSWORD;
          const result = await apiClient.post(url, { password });
          return { data: result.data };
        } catch (error) {
          return {
            error: {
              status: error.response?.status,
              data: error.response?.data || error.message,
            },
          };
        }
      },
    }),
    
    // Get user by reset token (uses same endpoint as reset with GET)
    getUserByResetToken: builder.query({
      queryFn: async (restoreToken) => {
        try {
          const result = await apiClient.get(`${ENDPOINTS.RESET_PASSWORD_WITH_TOKEN}/${restoreToken}`);
          return { data: result.data };
        } catch (error) {
          return {
            error: {
              status: error.response?.status,
              data: error.response?.data || error.message,
            },
          };
        }
      },
    }),
    
    // Get user signup details
    getUserForSignup: builder.query({
      queryFn: async (userId) => {
        try {
          const result = await apiClient.get(`${ENDPOINTS.GET_USER_SIGNUP_DETAILS}/${userId}`);
          return { data: result.data };
        } catch (error) {
          return {
            error: {
              status: error.response?.status,
              data: error.response?.data || error.message,
            },
          };
        }
      },
    }),
    
    // Passenger signup
    passengerSignup: builder.mutation({
      queryFn: async (data) => {
        try {
          const result = await apiClient.post(ENDPOINTS.PASSENGER_SIGNUP, data);
          return { data: result.data };
        } catch (error) {
          return {
            error: {
              status: error.response?.status,
              data: error.response?.data || error.message,
            },
          };
        }
      },
    }),
    
    // Stakeholder signup
    stakeholderSignup: builder.mutation({
      queryFn: async (data) => {
        try {
          const result = await apiClient.post(ENDPOINTS.STAKEHOLDER_SIGNUP, data);
          return { data: result.data };
        } catch (error) {
          return {
            error: {
              status: error.response?.status,
              data: error.response?.data || error.message,
            },
          };
        }
      },
    }),
    
    // Get job types
    getAllJobTypes: builder.query({
      queryFn: async (query = '') => {
        try {
          const url = query ? `${ENDPOINTS.GET_JOB_TYPES}?${query}=true` : ENDPOINTS.GET_JOB_TYPES;
          const result = await apiClient.get(url);
          // Extract data array from response: {success: true, data: [...]}
          const jobsData = result.data?.data || result.data || [];
          return { data: jobsData };
        } catch (error) {
          return {
            error: {
              status: error.response?.status,
              data: error.response?.data || error.message,
            },
          };
        }
      },
    }),
    
    // Get package details
    getPackage: builder.query({
      queryFn: async (packageId) => {
        try {
          const result = await apiClient.get(`${ENDPOINTS.GET_PACKAGE}/${packageId}`);
          return { data: result.data };
        } catch (error) {
          return {
            error: {
              status: error.response?.status,
              data: error.response?.data || error.message,
            },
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

