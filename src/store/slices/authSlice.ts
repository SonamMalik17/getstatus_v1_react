import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import Cookies from 'js-cookie';
import {
  getToken,
  getUserId,
  getEmail,
  getCellPhone,
  getLogo,
  getBackground,
  setToken,
  setUserId,
  setEmail,
  setCellPhone,
  setLogo,
  setBackground,
  clearAuthStorage
} from '../../services/storage/localStorage';
import type { AuthSliceState, SignupDetails } from '@/types/redux';

/**
 * User data payload for setUser action
 */
interface UserPayload {
  token: string;
  _id: string;
  email: string;
  cellPhone?: string;
  logo?: string;
  background?: string;
  language?: string;
}

const initialState: AuthSliceState = {
  // User data
  token: getToken(),
  userId: getUserId(),
  email: getEmail(),
  cellPhone: getCellPhone(),
  user: null,

  // Auth status
  isAuthenticated: getToken() !== null,
  language: 'en',
  logoutReason: null,
  loading: false,
  error: null,

  // Signup details (for new users)
  signupDetails: null,
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    setUser: (state, action: PayloadAction<UserPayload>) => {
      const userData = action.payload;
      state.token = userData.token;
      state.userId = userData._id;
      state.email = userData.email;
      state.cellPhone = userData.cellPhone ?? null;
      state.isAuthenticated = true;

      // Save to localStorage
      setToken(userData.token);
      setUserId(userData._id);
      setEmail(userData.email);
      if (userData.cellPhone) setCellPhone(userData.cellPhone);
      if (userData.logo) setLogo(userData.logo);
      if (userData.background) setBackground(userData.background);

      // Save token to cookies (for consistency with login flow)
      Cookies.set('token', userData.token, { domain: window.location.hostname });
    },
    clearUser: (state) => {
      state.token = null;
      state.userId = null;
      state.email = null;
      state.cellPhone = null;
      state.user = null;
      state.isAuthenticated = false;
      state.signupDetails = null;

      // Clear localStorage
      clearAuthStorage();

      // Clear cookies
      Cookies.remove('token', { domain: window.location.hostname });
    },
    setSignupDetails: (state, action: PayloadAction<SignupDetails>) => {
      state.signupDetails = action.payload;
    },
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.loading = action.payload;
    },
    setError: (state, action: PayloadAction<string | null>) => {
      state.error = action.payload;
    },
    setLogoutReason: (state, action: PayloadAction<string>) => {
      state.logoutReason = action.payload;
    },
    removeLogoutReason: (state) => {
      state.logoutReason = null;
    },
  },
});

export const {
  setUser,
  clearUser,
  setSignupDetails,
  setLoading,
  setError,
  setLogoutReason,
  removeLogoutReason,
} = authSlice.actions;

export default authSlice.reducer;
