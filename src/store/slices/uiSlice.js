import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  selectedTab: 0, // 0 = email, 1 = SMS
  loginStep: 1, // 1: Input, 2: OTP Verification, 3: MFA
  showPassword: false,
};

const uiSlice = createSlice({
  name: 'ui',
  initialState,
  reducers: {
    setSelectedTab: (state, action) => {
      state.selectedTab = action.payload;
    },
    setLoginStep: (state, action) => {
      state.loginStep = action.payload;
    },
    toggleShowPassword: (state) => {
      state.showPassword = !state.showPassword;
    },
  },
});

export const {
  setSelectedTab,
  setLoginStep,
  toggleShowPassword,
} = uiSlice.actions;

export default uiSlice.reducer;

