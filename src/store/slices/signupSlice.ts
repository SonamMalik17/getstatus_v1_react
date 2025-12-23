import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { SignupSliceState, SignupType, SignupFormData } from '@/types/redux';
import type { JobType, PackageInfo, User, Route } from '@/types/api';

/**
 * Form field update payload
 */
interface SetFormFieldPayload {
  field: keyof SignupFormData;
  value: string | boolean;
}

/**
 * Error setting payload
 */
interface SetErrorPayload {
  field: string;
  message: string;
}

const initialState: SignupSliceState = {
  // Signup type
  signupType: 'passenger' as SignupType,

  // Form data
  formData: {},

  // Job types
  jobs: [],
  selectedJob: null,

  // Package details
  packageInfo: null,

  // Current step
  step: 1,

  // Validation errors
  errors: {},

  // Loading and success states
  loading: false,
  success: false,
  isLoading: false,
  
  // Stakeholder signup state
  previousSignupType: null,
  signupAsStakeholder: false,
  isSignupTypeStakeholder: false,
  
  // API and progress states
  apiError: null,
  signupInProgress: false,
  route: null,
  signupDetails: null,
};

const signupSlice = createSlice({
  name: 'signup',
  initialState,
  reducers: {
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.loading = action.payload;
    },
    setSignupType: (state, action: PayloadAction<SignupType>) => {
      state.signupType = action.payload;
    },
    setJobs: (state, action: PayloadAction<JobType[]>) => {
      state.jobs = action.payload;
    },
    setSelectedJob: (state, action: PayloadAction<JobType | null>) => {
      state.selectedJob = action.payload;
    },
    setPackageInfo: (state, action: PayloadAction<PackageInfo | null>) => {
      state.packageInfo = action.payload;
    },
    setStep: (state, action: PayloadAction<number>) => {
      state.step = action.payload;
    },
    setFormField: (state, action: PayloadAction<SetFormFieldPayload>) => {
      const { field, value } = action.payload;
      state.formData[field] = value;
      // Clear error when user starts typing
      if (state.errors[field]) {
        delete state.errors[field];
      }
    },
    setFormData: (state, action: PayloadAction<Partial<SignupFormData>>) => {
      state.formData = { ...state.formData, ...action.payload };
    },
    setError: (state, action: PayloadAction<SetErrorPayload>) => {
      const { field, message } = action.payload;
      state.errors[field] = message;
    },
    clearErrors: (state) => {
      state.errors = {};
    },
    setSuccess: (state, action: PayloadAction<boolean>) => {
      state.success = action.payload;
    },
    resetSignupState: (state) => {
      Object.assign(state, initialState);
    },
    setSelectedJobId: (state, action: PayloadAction<string | null>) => {
      state.selectedJobId = action.payload;
    },
    setJobName: (state, action: PayloadAction<string>) => {
      // Store job name in formData
      if (state.formData) {
        state.formData.jobTypeId = action.payload;
      }
    },
    setPackageName: (state, action: PayloadAction<string>) => {
      // Store package name in packageInfo
      if (state.packageInfo) {
        state.packageInfo.name = action.payload;
      }
    },
    setEnforcePackageTerms: (state, action: PayloadAction<boolean>) => {
      // Can be used to enforce terms acceptance
      state.formData = state.formData ?? {};
      state.formData.acceptedTerms = action.payload;
    },
    setPackageTerms: (state, action: PayloadAction<string[]>) => {
      // Store package terms
      if (state.packageInfo?.package) {
        state.packageInfo.package.terms = action.payload;
      }
    },
    setPackageId: (state, action: PayloadAction<string | null>) => {
      state.packageId = action.payload;
    },
    setPreviousSignupType: (state, action: PayloadAction<SignupType | null>) => {
      state.previousSignupType = action.payload;
    },
    setSignupAsStakeholder: (state, action: PayloadAction<boolean>) => {
      state.signupAsStakeholder = action.payload;
    },
    setApiError: (state, action: PayloadAction<string | null>) => {
      state.apiError = action.payload;
    },
    clearApiError: (state) => {
      state.apiError = null;
    },
    setSignupInProgress: (state, action: PayloadAction<boolean>) => {
      state.signupInProgress = action.payload;
    },
    setRoute: (state, action: PayloadAction<Route | null>) => {
      state.route = action.payload;
    },
    setFromMarketingPage: (state, action: PayloadAction<boolean>) => {
      state.fromMarketingPage = action.payload;
    },
    setIsSignupTypeStakeholder: (state, action: PayloadAction<boolean>) => {
      state.isSignupTypeStakeholder = action.payload;
    },
    setSignupDetails: (state, action: PayloadAction<User | null>) => {
      state.signupDetails = action.payload;
    },
    setIsLoading: (state, action: PayloadAction<boolean>) => {
      state.isLoading = action.payload;
      state.loading = action.payload; // Keep both in sync
    },
  },
});

export const {
  setLoading,
  setSignupType,
  setJobs,
  setSelectedJob,
  setPackageInfo,
  setStep,
  setFormField,
  setFormData,
  setError,
  clearErrors,
  setSuccess,
  resetSignupState,
  setSelectedJobId,
  setJobName,
  setPackageName,
  setEnforcePackageTerms,
  setPackageTerms,
  setPackageId,
  setPreviousSignupType,
  setSignupAsStakeholder,
  setApiError,
  clearApiError,
  setSignupInProgress,
  setRoute,
  setFromMarketingPage,
  setIsSignupTypeStakeholder,
  setSignupDetails,
  setIsLoading,
} = signupSlice.actions;

export default signupSlice.reducer;
