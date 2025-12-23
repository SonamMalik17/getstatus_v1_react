import { configureStore } from '@reduxjs/toolkit';
import authReducer from './slices/authSlice';
import loginReducer from './slices/loginSlice';
import uiReducer from './slices/uiSlice';
import signupReducer from './slices/signupSlice';
import { authApi } from './api/authApi';
import type { RootState } from '@/types/redux';

export const store = configureStore({
  reducer: {
    auth: authReducer,
    login: loginReducer,
    ui: uiReducer,
    signup: signupReducer,
    [authApi.reducerPath]: authApi.reducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(authApi.middleware),
});

// Infer the `AppDispatch` type from the store itself
export type AppDispatch = typeof store.dispatch;

// Export RootState type (already defined in types/redux.ts)
export type { RootState };
