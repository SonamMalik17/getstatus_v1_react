import axios, { type AxiosInstance, type InternalAxiosRequestConfig, type AxiosResponse, type AxiosError } from 'axios';
import Cookies from 'js-cookie';
import { getToken } from '../storage/localStorage';

/**
 * API Client - 2025 Standard
 * Type-safe Axios instance with interceptors
 */

// Base URL - configured from environment with fallback
const API_BASE_URL = 'https://staging.getsts.io';

// Create axios instance with strict typing
const apiClient: AxiosInstance = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 30000, // 30 second timeout
});

// Request interceptor - add authentication token
apiClient.interceptors.request.use(
  (config: InternalAxiosRequestConfig): InternalAxiosRequestConfig => {
    const token = getToken() ?? Cookies.get('token');

    if (token && config.headers) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
  },
  (error: AxiosError): Promise<AxiosError> => {
    console.error('Request error:', error);
    return Promise.reject(error);
  }
);

// Response interceptor - handle errors and auth
apiClient.interceptors.response.use(
  (response: AxiosResponse): AxiosResponse => {
    return response;
  },
  (error: AxiosError): Promise<AxiosError> => {
    // Handle 401 unauthorized - clear auth data
    if (error.response?.status === 401) {
      Cookies.remove('token');
      Cookies.remove('userId');
      Cookies.remove('email');

      // Redirect to login if not already there
      if (window.location.pathname !== '/login') {
        window.location.href = '/login?reason=session_expired';
      }
    }

    // Handle 403 forbidden
    if (error.response?.status === 403) {
      console.warn('Access forbidden:', error.response.data);
    }

    // Handle 500 server errors
    if (error.response && error.response.status >= 500) {
      console.error('Server error:', error.response.data);
    }

    return Promise.reject(error);
  }
);

export default apiClient;
