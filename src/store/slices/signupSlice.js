import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  // Loading states
  isLoading: false,
  signupInProgress: false,
  
  // Signup type and toggle state
  signupType: null, // 'passenger' | 'stakeholder' | 'orgMember' | 'guest_user'
  signupAsStakeholder: false,
  previousSignupType: null,
  isSignupTypeStakeholder: false,
  
  // User and route data
  signupDetails: null, // User details from API
  route: null, // Route information
  
  // Job types
  jobs: null, // Array of job types
  selectedJobId: null,
  jobName: null,
  
  // Package details
  packageName: null,
  enforcePackageTerms: false,
  packageTerms: null,
  packageId: null,
  
  // Marketing page flow
  fromMarketingPage: false,
  
  // Form data
  formData: {
    firstName: '',
    lastName: '',
    businessName: '',
    agreedTerms: false,
    enforcePackageTerms: false,
    isOptout: false,
  },
  
  // Validation errors
  errors: {
    firstName: '',
    lastName: '',
    businessName: '',
    jobId: '',
  },
  
  // General API error message
  apiError: null,
};

const signupSlice = createSlice({
  name: 'signup',
  initialState,
  reducers: {
    setLoading: (state, action) => {
      state.isLoading = action.payload;
    },
    setSignupInProgress: (state, action) => {
      state.signupInProgress = action.payload;
    },
    setSignupType: (state, action) => {
      state.signupType = action.payload;
    },
    setSignupAsStakeholder: (state, action) => {
      state.signupAsStakeholder = action.payload;
      if (action.payload) {
        state.signupType = 'stakeholder';
      }
    },
    setPreviousSignupType: (state, action) => {
      state.previousSignupType = action.payload;
    },
    setIsSignupTypeStakeholder: (state, action) => {
      state.isSignupTypeStakeholder = action.payload;
    },
    setSignupDetails: (state, action) => {
      state.signupDetails = action.payload;
    },
    setRoute: (state, action) => {
      state.route = action.payload;
    },
    setJobs: (state, action) => {
      state.jobs = action.payload;
    },
    setSelectedJobId: (state, action) => {
      state.selectedJobId = action.payload;
    },
    setJobName: (state, action) => {
      state.jobName = action.payload;
    },
    setPackageName: (state, action) => {
      state.packageName = action.payload;
    },
    setEnforcePackageTerms: (state, action) => {
      state.enforcePackageTerms = action.payload;
    },
    setPackageTerms: (state, action) => {
      state.packageTerms = action.payload;
    },
    setPackageId: (state, action) => {
      state.packageId = action.payload;
    },
    setFromMarketingPage: (state, action) => {
      state.fromMarketingPage = action.payload;
    },
    setFormField: (state, action) => {
      const { field, value } = action.payload;
      state.formData[field] = value;
      // Clear error when user starts typing
      if (state.errors[field]) {
        state.errors[field] = '';
      }
    },
    setFormData: (state, action) => {
      state.formData = { ...state.formData, ...action.payload };
    },
    setError: (state, action) => {
      const { field, message } = action.payload;
      state.errors[field] = message;
    },
    clearErrors: (state) => {
      state.errors = {
        firstName: '',
        lastName: '',
        businessName: '',
        jobId: '',
      };
    },
    setApiError: (state, action) => {
      state.apiError = action.payload;
    },
    clearApiError: (state) => {
      state.apiError = null;
    },
    resetSignupState: (state) => {
      Object.assign(state, initialState);
    },
  },
});

export const {
  setLoading,
  setSignupInProgress,
  setSignupType,
  setSignupAsStakeholder,
  setPreviousSignupType,
  setIsSignupTypeStakeholder,
  setSignupDetails,
  setRoute,
  setJobs,
  setSelectedJobId,
  setJobName,
  setPackageName,
  setEnforcePackageTerms,
  setPackageTerms,
  setPackageId,
  setFromMarketingPage,
  setFormField,
  setFormData,
  setError,
  clearErrors,
  setApiError,
  clearApiError,
  resetSignupState,
} = signupSlice.actions;

export default signupSlice.reducer;

