import React, { useEffect, useState, type FC } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate, useParams, useSearchParams } from 'react-router-dom';
import Cookies from 'js-cookie';
import { store } from '../store';
import type { RootState, SignupType } from '@/types';
import LoginPage from '../components/login/LoginPage';
import SignupHeader from '../components/signup/SignupHeader';
import SignupForm from '../components/signup/SignupForm';
import SignupTypeSelector from '../components/signup/SignupTypeSelector';
import {
  setLoading,
  setSignupType,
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
  setFormData,
  setPreviousSignupType,
  setIsSignupTypeStakeholder,
  setSignupAsStakeholder,
  setSignupInProgress,
  setApiError,
  clearApiError,
  resetSignupState,
} from '../store/slices/signupSlice';
import { setUser, setSignupDetails as setAuthSignupDetails } from '../store/slices/authSlice';
import {
  useGetUserForSignupQuery,
  usePassengerSignupMutation,
  useStakeholderSignupMutation,
  useGetAllJobTypesQuery,
  useGetPackageQuery,
  useGetRoutePreviewQuery,
} from '../store/api/authApi';
import { addCountryCodeIfNotExist } from '../services/validation/formValidator';
import { setStorageItem } from '../services/storage/localStorage';
import logoImage from '../assets/logo.png';

const LEGAL_URL = 'http://www.getStatus.online/legal';
const DEFAULT_LOGO = logoImage;

console.log('PassengerSignup');
const PassengerSignup: FC = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { userId } = useParams<{ userId: string }>();
  const [searchParams] = useSearchParams();

  const authSignupDetails = useSelector((state: RootState) => state.auth.signupDetails);
  const signupType = useSelector((state: RootState) => state.signup.signupType);
  const isLoading = useSelector((state: RootState) => state.signup.isLoading);
  const signupInProgress = useSelector((state: RootState) => state.signup.signupInProgress);
  const route = useSelector((state: RootState) => state.signup.route);
  const fromMarketingPage = useSelector((state: RootState) => state.signup.fromMarketingPage);
  const packageId = useSelector((state: RootState) => state.signup.packageId);
  const jobs = useSelector((state: RootState) => state.signup.jobs);
  const language = useSelector((state: RootState) => state.auth.language) ?? 'en';
  const apiError = useSelector((state: RootState) => state.signup.apiError);

  // Store backend default type
  const [backendDefaultType, setBackendDefaultType] = useState<SignupType | null>(null);

  // Fetch user signup details - only fetch if we have userId and authSignupDetails
  const { data: userData, isLoading: isLoadingUser, error: userError } = useGetUserForSignupQuery(
    userId ?? '',
    { skip: !userId || !authSignupDetails }
  );

  // Fetch route preview if routeId exists
  const routeId = searchParams.get('routeId');
  const { data: routeData } = useGetRoutePreviewQuery(routeId ?? '', { skip: !routeId });

  // Fetch package if from marketing page
  const { data: packageData } = useGetPackageQuery(
    packageId ?? '',
    { skip: !fromMarketingPage || !packageId }
  );

  // Signup mutations
  const [passengerSignup] = usePassengerSignupMutation();
  const [stakeholderSignup] = useStakeholderSignupMutation();

  // Initialize signup data - validate after a delay to allow Redux state to update
  useEffect(() => {
    // Don't validate if we don't have userId yet
    if (!userId) {
      return;
    }

    // Skip validation if signup is in progress
    if (signupInProgress) {
      return;
    }

    // If we already have valid authSignupDetails, validate immediately
    if (authSignupDetails && authSignupDetails._id && authSignupDetails.otp) {
      // Validate immediately if data is already available
      if (authSignupDetails._id !== userId) {
        console.warn('Signup validation failed: userId mismatch', {
          signupDetailsId: authSignupDetails._id,
          userId
        });
        // navigate('/login');
        return;
      }

      const type = authSignupDetails.type;
      if (!type || !['email', 'cellPhone'].includes(type)) {
        console.warn('Signup validation failed: Invalid type', type);
        // navigate('/login');
        return;
      }

      // Check for marketing page flow (jobId/packageId)
      if (authSignupDetails.jobId && authSignupDetails.packageId) {
        dispatch(setFromMarketingPage(true));
        dispatch(setPackageId(authSignupDetails.packageId));
        setStorageItem('packageId', authSignupDetails.packageId);
        if (authSignupDetails.jobId) {
          setStorageItem('jobId', authSignupDetails.jobId);
        }
      }
      return; // Data is valid, no need to wait
    }

    // Wait a bit for authSignupDetails to be set (navigation might happen before Redux state update)
    const timer = setTimeout(() => {
      // Only redirect if we still don't have the data after waiting
      if (!authSignupDetails || !authSignupDetails._id || !authSignupDetails.otp) {
        console.warn('Signup validation failed: Missing signupDetails after delay', authSignupDetails);
        // navigate('/login');
        return;
      }

      // Validate the data we received
      if (authSignupDetails._id !== userId) {
        console.warn('Signup validation failed: userId mismatch', {
          signupDetailsId: authSignupDetails._id,
          userId
        });
        // navigate('/login');
        return;
      }

      const type = authSignupDetails.type;
      if (!type || !['email', 'cellPhone'].includes(type)) {
        console.warn('Signup validation failed: Invalid type', type);
        // navigate('/login');
        return;
      }

      // Check for marketing page flow (jobId/packageId)
      if (authSignupDetails.jobId && authSignupDetails.packageId) {
        dispatch(setFromMarketingPage(true));
        dispatch(setPackageId(authSignupDetails.packageId));
        setStorageItem('packageId', authSignupDetails.packageId);
        if (authSignupDetails.jobId) {
          setStorageItem('jobId', authSignupDetails.jobId);
        }
      }
    }, 500); // Wait 500ms for Redux state to update after navigation

    return () => clearTimeout(timer);
  }, [userId, authSignupDetails, signupInProgress, navigate, dispatch]);

  // Handle user data response
  useEffect(() => {
    if (userData) {
      dispatch(setLoading(false));

      const response = userData;
      const type = response.type as SignupType;

      if (!(['passenger', 'stakeholder', 'orgMember', 'guest_user'] as SignupType[]).includes(type) || !response.user) {
        // navigate('/login');
        return;
      }

      // Use backend response type as default
      const defaultSignupType = type;

      // Store backend default type for signup type selector
      setBackendDefaultType(defaultSignupType);

      dispatch(setSignupType(defaultSignupType));
      dispatch(setSignupDetails(response.user));
      dispatch(setRoute(response.route));

      // If backend returned stakeholder, set the stakeholder flags
      if (defaultSignupType === 'stakeholder') {
        dispatch(setIsSignupTypeStakeholder(true));
      }

      const authType = authSignupDetails.type === 'email' ? 'email' : 'sms';
      const medium = authType === 'email' ? 'email' : 'cellPhone';

      // Set form data - merge with existing formData to preserve any user input
      const state = store.getState();
      const existingFormData = state.signup.formData;
      const newFormData = {
        ...existingFormData,
        _id: response.user._id,
        type: authType,
        otp: authSignupDetails.otp,
        country: 'IL',
        language: language,
        [medium]: authType === 'email'
          ? response.user.email
          : addCountryCodeIfNotExist(response.user.cellPhone),
      };
      dispatch(setFormData(newFormData));

      // Handle stakeholder - check if current signup type is stakeholder
      const currentSignupType = store.getState().signup.signupType;
      const isStakeholderType = currentSignupType === 'stakeholder';

      if (isStakeholderType) {
        dispatch(setIsSignupTypeStakeholder(true));
        const invite = response.stakeholderInvite;

        if (fromMarketingPage && invite?.jobId?._id === authSignupDetails.jobId) {
          // Package will be loaded via useGetPackageQuery
          if (packageData?.package) {
            const pkg = packageData.package;
            dispatch(setPackageName(pkg.name));
            if (pkg.needToAcceptServiceTerms) {
              dispatch(setEnforcePackageTerms(true));
              dispatch(setPackageTerms(pkg.packageTerms));
            }
          }
        }

        if (invite) {
          setJobAndPackageDetails(invite);
        }
      }
    }
  }, [userData, dispatch, navigate, authSignupDetails, fromMarketingPage, packageId, packageData, language]);

  // Handle package data from marketing page
  useEffect(() => {
    if (packageData?.package && fromMarketingPage) {
      const pkg = packageData.package;
      dispatch(setPackageName(pkg.name));
      if (pkg.needToAcceptServiceTerms) {
        dispatch(setEnforcePackageTerms(true));
        dispatch(setPackageTerms(pkg.packageTerms));
      }
    }
  }, [packageData, fromMarketingPage, dispatch]);

  // Handle errors
  useEffect(() => {
    if (userError) {
      dispatch(setLoading(false));
      // Show error and redirect to login
      // navigate('/login');
    }
  }, [userError, navigate, dispatch]);

  const setJobAndPackageDetails = (invite: any): void => {
    if (invite.package) {
      dispatch(setPackageName(invite.package.name));
      if (invite.package.needToAcceptServiceTerms) {
        dispatch(setEnforcePackageTerms(true));
        dispatch(setPackageTerms(invite.package.packageTerms));
      }
    }

    const isDirectionLtr = language === 'en';
    const jobName = isDirectionLtr ? invite.jobId.name_en : invite.jobId.name_he;
    dispatch(setJobName(jobName));
    dispatch(setSelectedJobId(invite.jobId._id));
    dispatch(setFormData({ jobId: invite.jobId._id, businessName: invite.name }));
  };

  // Load jobs when needed
  const { data: jobsData } = useGetAllJobTypesQuery(
    signupType === 'stakeholder' ? 'isBecomeStakeholder' : '',
    { skip: signupType !== 'stakeholder' }
  );

  useEffect(() => {
    // Ensure jobsData is an array (API returns {success: true, data: [...]})
    const jobsArray = Array.isArray(jobsData) ? jobsData : (jobsData?.data ?? []);

    if (jobsArray && jobsArray.length > 0 && !jobs) {
      dispatch(setJobs(jobsArray));

      // If from marketing page, select the job
      if (fromMarketingPage && authSignupDetails?.jobId) {
        const job = jobsArray.find((j: any) => j._id === authSignupDetails.jobId);
        if (job) {
          dispatch(setSelectedJobId(job._id));
          const isDirectionLtr = language === 'en';
          dispatch(setJobName(isDirectionLtr ? job.name_en : job.name_he));
          dispatch(setFormData({ jobId: job._id }));
        }
      } else if (jobsArray.length > 0 && signupType === 'stakeholder') {
        // Select first job by default for stakeholder
        const firstJob = jobsArray[0];
        dispatch(setSelectedJobId(firstJob._id));
        const isDirectionLtr = language === 'en';
        dispatch(setJobName(isDirectionLtr ? firstJob.name_en : firstJob.name_he));
        dispatch(setFormData({ jobId: firstJob._id }));
      }
    }
  }, [jobsData, jobs, dispatch, fromMarketingPage, authSignupDetails, language, signupType]);

  const handleSignup = async (): Promise<void> => {
    // Clear any previous API errors
    dispatch(clearApiError());

    // Validate authSignupDetails still exists before proceeding
    if (!authSignupDetails || !authSignupDetails._id || !authSignupDetails.otp) {
      console.error('Signup failed: Missing signupDetails');
      dispatch(setApiError('Session expired. Please try logging in again.'));
      return;
    }

    const state = store.getState();
    const formData = state.signup.formData;
    const signupType = state.signup.signupType;
    const signupAsStakeholder = state.signup.signupAsStakeholder;
    const isSignupTypeStakeholder = state.signup.isSignupTypeStakeholder;
    const enforcePackageTerms = state.signup.enforcePackageTerms;
    const packageId = state.signup.packageId;

    const isStakeholder = signupType === 'stakeholder' || (signupAsStakeholder && !isSignupTypeStakeholder);

    dispatch(setSignupInProgress(true));

    try {
      let result;

      // Ensure formData has required fields from authSignupDetails
      const submitData = {
        ...formData,
        _id: authSignupDetails._id,
        otp: authSignupDetails.otp,
        type: authSignupDetails.type === 'email' ? 'email' : 'sms',
        country: formData.country ?? 'IL',
        language: formData.language ?? language,
      };

      if (isStakeholder) {
        // Validate stakeholder can't use SMS
        if (submitData.type !== 'email') {
          dispatch(setApiError('Stakeholder signup not supported with cell phone'));
          dispatch(setSignupInProgress(false));
          return;
        }

        const stakeholderData = {
          ...submitData,
          enforcePackageTerms: enforcePackageTerms ? formData.enforcePackageTerms : false,
        };

        if (packageId) {
          stakeholderData.packageId = packageId;
        }

        result = await stakeholderSignup(stakeholderData).unwrap();

        if (result.success) {
          await handleSignupSuccess(result.user);
          if (result.defaultPaymentFailed) {
            dispatch(setApiError('Default payment failed'));
          }
        }
      } else {
        result = await passengerSignup(submitData).unwrap();
        await handleSignupSuccess(result);
      }
    } catch (error: any) {
      console.error('Signup error:', error);
      dispatch(setSignupInProgress(false));
      const errorMessage = error?.data?.[0]?.err ?? error?.data?.[0]?.error ?? error?.data?.[0]?.reason ?? 'An error occurred during signup. Please try again.';
      dispatch(setApiError(errorMessage));
    }
  };

  const handleSignupSuccess = async (userData: any): Promise<void> => {
    dispatch(setSignupInProgress(false));

    // Set user in auth slice
    dispatch(setUser({
      token: userData.token,
      _id: userData._id,
      email: userData.email,
      cellPhone: userData.cellPhone,
      logo: userData.logo,
      background: userData.background,
      language: userData.language ?? language,
    }));

    // Clear signup details
    dispatch(setAuthSignupDetails(null));
    dispatch(resetSignupState());

    // Analytics tracking (if available)
    if (window.trackFbEvent) {
      window.trackFbEvent('signup', {
        type: signupType,
        data: userData,
      });
    }

    // Handle redirects (priority order)
    const goToAfterLogin = Cookies.get('goToAfterLogin');
    const redirectToMetadataAsk = Cookies.get('redirectToMetadataAsk');
    const redirectAfterLogin = Cookies.get('redirectAfterLogin');

    if (goToAfterLogin) {
      Cookies.remove('goToAfterLogin');
      setTimeout(() => {
        window.location.href = goToAfterLogin;
      }, 1000);
    } else if (redirectToMetadataAsk) {
      Cookies.remove('redirectToMetadataAsk');
      setTimeout(() => {
        window.location.href = redirectToMetadataAsk;
      }, 1000);
    } else if (redirectAfterLogin) {
      Cookies.remove('redirectAfterLogin');
      setTimeout(() => {
        window.location.href = redirectAfterLogin;
      }, 1000);
    } else {
      // Redirect to /home after successful signup
      navigate('/home');
    }
  };

  // #region agent log
  React.useEffect(() => {
    fetch('http://127.0.0.1:7242/ingest/d57ba6ec-8082-4a1b-9772-e8a721049554', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ location: 'PassengerSignup.tsx:470', message: 'Rendering check', data: { hasAuthSignupDetails: !!authSignupDetails, isLoadingUser, isLoading, willShowLoading: !authSignupDetails || isLoadingUser || isLoading }, timestamp: Date.now(), sessionId: 'debug-session', runId: 'run1', hypothesisId: 'E' }) }).catch(() => { });
  }, [authSignupDetails, isLoadingUser, isLoading]);
  // #endregion
  if (!authSignupDetails || isLoadingUser || isLoading) {
    return (
      <LoginPage
        logoUrl={routeData?.data?.logo ?? DEFAULT_LOGO}
        routeBackground={routeData?.data?.background}
        routeName={routeData?.data?.routeName}
      >
        <div className="w-full max-w-md text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-slate-500">Loading...</p>
        </div>
      </LoginPage>
    );
  }

  const logoUrl = route?.logo ?? routeData?.data?.logo ?? DEFAULT_LOGO;
  const routeBackground = route?.background ?? routeData?.data?.background;
  const authType = authSignupDetails?.type === 'email' ? 'email' : 'sms';

  const handleSignupTypeChange = (newType: SignupType): void => {
    dispatch(setSignupType(newType));

    // Reset stakeholder-specific state if switching away from stakeholder
    if (newType !== 'stakeholder') {
      dispatch(setSignupAsStakeholder(false));
      dispatch(setIsSignupTypeStakeholder(false));
      dispatch(setSelectedJobId(null));
      dispatch(setJobName(null));
      dispatch(setPackageName(null));
      dispatch(setEnforcePackageTerms(false));
      dispatch(setPackageTerms(null));
      dispatch(setPackageId(null));
      // Clear business name and jobId from form data
      const currentFormData = store.getState().signup.formData;
      dispatch(setFormData({ ...currentFormData, businessName: '', jobId: '' }));
    } else {
      // Switching to stakeholder
      dispatch(setIsSignupTypeStakeholder(true));
      dispatch(setSignupAsStakeholder(true));
      dispatch(setPreviousSignupType(signupType));
    }
  };

  return (
    <LoginPage
      logoUrl={logoUrl}
      routeBackground={routeBackground}
      routeName={route?.name ?? routeData?.data?.routeName}
    >
      <div className="w-full max-w-md">
        <SignupHeader logoUrl={logoUrl} defaultLogo={DEFAULT_LOGO} />
        <SignupTypeSelector
          selectedType={signupType}
          onSelect={handleSignupTypeChange}
          disabled={signupInProgress}
          authType={authType}
          backendType={backendDefaultType ?? signupType} // Pass the backend default type
        />
        {apiError && (
          <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-xl">
            <div className="flex justify-between items-start">
              <p className="text-sm text-red-700 font-medium">{apiError}</p>
              <button
                onClick={() => dispatch(clearApiError())}
                className="text-red-500 hover:text-red-700 ml-2"
                aria-label="Close error"
              >
                ×
              </button>
            </div>
          </div>
        )}
        <SignupForm onSignup={handleSignup} legalUrl={LEGAL_URL} />
      </div>
    </LoginPage>
  );
};

export default PassengerSignup;
