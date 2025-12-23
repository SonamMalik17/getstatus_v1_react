import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { UISliceState } from '@/types/redux';

const initialState: UISliceState = {
  selectedTab: '0', // '0' = email, '1' = SMS
  loginStep: 1, // 1: Input, 2: OTP Verification, 3: MFA
  showPassword: false,
  theme: 'light',
  language: 'en',
  sidebarOpen: false,
  modalOpen: false,
  notifications: [],
};

const uiSlice = createSlice({
  name: 'ui',
  initialState,
  reducers: {
    setSelectedTab: (state, action: PayloadAction<string>) => {
      state.selectedTab = action.payload;
    },
    setLoginStep: (state, action: PayloadAction<number>) => {
      state.loginStep = action.payload;
    },
    toggleShowPassword: (state) => {
      state.showPassword = !state.showPassword;
    },
    setTheme: (state, action: PayloadAction<'light' | 'dark'>) => {
      state.theme = action.payload;
    },
    setLanguage: (state, action: PayloadAction<'en' | 'he'>) => {
      state.language = action.payload;
    },
    toggleSidebar: (state) => {
      state.sidebarOpen = !state.sidebarOpen;
    },
    setModalOpen: (state, action: PayloadAction<boolean>) => {
      state.modalOpen = action.payload;
    },
  },
});

export const {
  setSelectedTab,
  setLoginStep,
  toggleShowPassword,
  setTheme,
  setLanguage,
  toggleSidebar,
  setModalOpen,
} = uiSlice.actions;

export default uiSlice.reducer;
