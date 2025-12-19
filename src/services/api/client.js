import axios from 'axios';
import Cookies from 'js-cookie';
import { getToken } from '../storage/localStorage';

// Base URL - should be configured from environment
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'https://staging.getsts.io';

// Create axios instance
const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor - add token to requests
apiClient.interceptors.request.use(
  (config) => {
    const token = getToken() || Cookies.get('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor - handle errors
apiClient.interceptors.response.use(
  (response) => {
    return response;
  },
  (error) => {
    // Handle 401 unauthorized
    if (error.response?.status === 401) {
      // Clear auth data
      Cookies.remove('token');
      // Could dispatch logout action here
    }
    return Promise.reject(error);
  }
);

export default apiClient;

