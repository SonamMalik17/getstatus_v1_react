import { createSlice } from '@reduxjs/toolkit';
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

const initialState = {
  // User data
  token: getToken() || null,
  userId: getUserId() || null,
  email: getEmail() || null,
  cellPhone: getCellPhone() || null,
  logo: getLogo() || null,
  background: getBackground() || null,
  language: 'en',
  
  // Auth status
  isAuthenticated: !!getToken(),
  isLoading: false,
  
  // Logout reason
  logoutReason: null,
  
  // Signup details (for new users)
  signupDetails: null,
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    setUser: (state, action) => {
      const userData = action.payload;
      state.token = userData.token;
      state.userId = userData._id;
      state.email = userData.email;
      state.cellPhone = userData.cellPhone;
      state.logo = userData.logo;
      state.background = userData.background;
      state.language = userData.language || 'en';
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
      state.logo = null;
      state.background = null;
      state.isAuthenticated = false;
      state.signupDetails = null;

      // Clear localStorage
      clearAuthStorage();

      // Clear cookies
      Cookies.remove('token', { domain: window.location.hostname });
    },
    setLogoutReason: (state, action) => {
      state.logoutReason = action.payload;
    },
    removeLogoutReason: (state) => {
      state.logoutReason = null;
    },
    setSignupDetails: (state, action) => {
      state.signupDetails = action.payload;
    },
    setLoading: (state, action) => {
      state.isLoading = action.payload;
    },
  },
});

export const {
  setUser,
  clearUser,
  setLogoutReason,
  removeLogoutReason,
  setSignupDetails,
  setLoading,
} = authSlice.actions;

export default authSlice.reducer;

