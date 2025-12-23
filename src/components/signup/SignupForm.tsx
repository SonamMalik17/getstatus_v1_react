import React, { type FC, type ChangeEvent } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useTranslation } from 'react-i18next';
import { User, Briefcase, Users, Settings, Check } from 'lucide-react';
import type { RootState } from '@/types';
import InputField from '../common/InputField';
import Button from '../common/Button';
import JobTypeSelect from './JobTypeSelect';
import RoleSelector from './RoleSelector';
import {
  setFormField,
  setSignupAsStakeholder,
  setPreviousSignupType,
  setError,
  clearErrors,
  setJobs,
  setSelectedJobId,
  setJobName,
} from '../../store/slices/signupSlice';
import { useGetAllJobTypesQuery } from '../../store/api/authApi';
import { validateSignupForm, isSignupFormValid } from '../../services/validation/signupValidator';

interface SignupFormProps {
  onSignup: () => void;
  legalUrl: string;
}

const SignupForm: FC<SignupFormProps> = ({ onSignup, legalUrl }) => {
  const dispatch = useDispatch();
  const { t } = useTranslation();

  const signupType = useSelector((state: RootState) => state.signup.signupType);
  const signupAsStakeholder = useSelector((state: RootState) => state.signup.signupAsStakeholder);
  const previousSignupType = useSelector((state: RootState) => state.signup.previousSignupType);
  const isSignupTypeStakeholder = useSelector((state: RootState) => state.signup.isSignupTypeStakeholder);
  const signupDetails = useSelector((state: RootState) => state.signup.signupDetails);
  const formData = useSelector((state: RootState) => state.signup.formData);
  const selectedJobId = useSelector((state: RootState) => state.signup.selectedJobId);
  const enforcePackageTerms = useSelector((state: RootState) => state.signup.enforcePackageTerms);
  const packageTerms = useSelector((state: RootState) => state.signup.packageTerms);
  const packageName = useSelector((state: RootState) => state.signup.packageName);
  const signupInProgress = useSelector((state: RootState) => state.signup.signupInProgress);
  const errors = useSelector((state: RootState) => state.signup.errors);
  const jobs = useSelector((state: RootState) => state.signup.jobs);
  const language = useSelector((state: RootState) => state.auth.language) ?? 'en';

  const authType = signupDetails?.type === 'email' ? 'email' : 'sms';
  const isStakeholder = signupType === 'stakeholder' || (signupAsStakeholder && !isSignupTypeStakeholder);
  const showToggleButton = !isSignupTypeStakeholder && authType === 'email';
  const showJobTypeSelect = isStakeholder && (!isSignupTypeStakeholder || signupAsStakeholder);

  // Fetch job types when toggling to stakeholder
  const { data: jobsData, isLoading: isLoadingJobs } = useGetAllJobTypesQuery(
    signupAsStakeholder ? 'isBecomeStakeholder' : '',
    { skip: !signupAsStakeholder && !isSignupTypeStakeholder }
  );

  React.useEffect(() => {
    // Ensure jobsData is an array (API returns {success: true, data: [...]})
    const jobsArray = Array.isArray(jobsData) ? jobsData : (jobsData?.data ?? []);

    if (jobsArray && jobsArray.length > 0 && !jobs) {
      dispatch(setJobs(jobsArray));
    }
  }, [jobsData, jobs, dispatch]);

  const handleToggleToStakeholder = (): void => {
    dispatch(setSignupAsStakeholder(true));
    dispatch(setPreviousSignupType(signupType));
    // Jobs will be fetched via useGetAllJobTypesQuery
  };

  const handleFieldChange = (field: string, value: string | boolean): void => {
    dispatch(setFormField({ field, value }));
    // Clear error when user starts typing
    if (errors[field]) {
      dispatch(setError({ field, message: '' }));
    }
  };

  const handleFieldBlur = (field: string): void => {
    // Validate on blur
    const validationErrors = validateSignupForm(
      formData,
      signupType,
      authType,
      enforcePackageTerms,
      isSignupTypeStakeholder,
      signupAsStakeholder
    );

    if (validationErrors[field]) {
      dispatch(setError({ field, message: validationErrors[field] }));
    }
  };

  const canSignup = isSignupFormValid(
    formData,
    signupType,
    authType,
    formData.agreedTerms,
    enforcePackageTerms,
    formData.enforcePackageTerms,
    isSignupTypeStakeholder,
    signupAsStakeholder
  ) && !signupInProgress;

  return (
    <div className="space-y-6">
      {/* Toggle to Stakeholder Button */}
      {showToggleButton && (
        <div className="mb-6">
          <button
            onClick={handleToggleToStakeholder}
            disabled={signupInProgress}
            className="flex items-center gap-2 px-4 py-2 mx-auto bg-white border border-blue-500 text-blue-500 rounded-lg font-bold hover:bg-blue-50 transition-colors disabled:opacity-50"
          >
            <div className="relative">
              <Users size={18} />
              <Settings
                size={10}
                className="absolute -bottom-0.5 -right-0.5 bg-white rounded-full p-0.5"
              />
            </div>
            <span>{t('signup.signUpAs')} {previousSignupType ? t(`signup.types.${previousSignupType}`) : t('signup.types.stakeholder')}</span>
          </button>
        </div>
      )}

      {/* OR Divider */}
      {showToggleButton && (
        <div className="relative flex items-center my-6">
          <div className="flex-1 border-t border-slate-200"></div>
          <span className="px-4 text-sm text-slate-400 bg-white z-10">{t('signup.or')}</span>
          <div className="flex-1 border-t border-slate-200"></div>
        </div>
      )}

      {/* Form Fields */}
      <div className="space-y-4">
        {/* First Name */}
        <InputField
          label={t('signup.firstName')}
          icon={User}
          placeholder={t('signup.enterFirstName')}
          value={formData.firstName}
          onChange={(e: ChangeEvent<HTMLInputElement>) => handleFieldChange('firstName', e.target.value)}
          onBlur={() => handleFieldBlur('firstName')}
          error={errors.firstName ? t(`signup.errors.${errors.firstName}`) : null}
          disabled={signupInProgress}
          maxLength={20}
        />

        {/* Last Name */}
        <InputField
          label={t('signup.lastName')}
          icon={User}
          placeholder={t('signup.enterLastName')}
          value={formData.lastName}
          onChange={(e: ChangeEvent<HTMLInputElement>) => handleFieldChange('lastName', e.target.value)}
          onBlur={() => handleFieldBlur('lastName')}
          error={errors.lastName ? t(`signup.errors.${errors.lastName}`) : null}
          disabled={signupInProgress}
          maxLength={20}
        />

        {/* Business Name (Stakeholder only) */}
        {isStakeholder && (
          <InputField
            label={t('signup.businessName')}
            icon={Briefcase}
            placeholder={t('signup.enterBusinessName')}
            value={formData.businessName}
            onChange={(e: ChangeEvent<HTMLInputElement>) => handleFieldChange('businessName', e.target.value)}
            onBlur={() => handleFieldBlur('businessName')}
            error={errors.businessName ? t(`signup.errors.${errors.businessName}`) : null}
            disabled={signupInProgress}
          />
        )}

        {/* Role Selector (Stakeholder only, conditional) */}
        {showJobTypeSelect && (
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider mb-3 text-slate-500">
              {t('signup.selectRole')}
            </label>
            <RoleSelector
              jobs={jobs ?? jobsData}
              selectedJobId={selectedJobId}
              onSelect={() => {
                // Clear jobId error if exists
                if (errors.jobId) {
                  dispatch(setError({ field: 'jobId', message: '' }));
                }
              }}
              disabled={signupInProgress || isLoadingJobs}
            />
            {errors.jobId && (
              <div className="mt-1 text-sm text-red-500">{t(`signup.errors.${errors.jobId}`)}</div>
            )}
          </div>
        )}
      </div>

      {/* Checkboxes */}
      <div className="space-y-4 mt-6">
        {/* Terms Checkbox */}
        <div className="flex items-start gap-3 p-4 rounded-xl transition-all bg-slate-50 border border-slate-100 hover:border-blue-200 hover:bg-white">
          <input
            type="checkbox"
            id="agreedTerms"
            checked={formData.agreedTerms}
            onChange={(e: ChangeEvent<HTMLInputElement>) => handleFieldChange('agreedTerms', e.target.checked)}
            disabled={signupInProgress}
            className="mt-1 w-4 h-4 rounded border-slate-300 text-blue-600 focus:ring-blue-500 cursor-pointer"
          />
          <label htmlFor="agreedTerms" className="text-sm leading-relaxed cursor-pointer text-slate-600">
            {t('signup.iHaveRead')}{' '}
            <a href={legalUrl ?? '#'} target="_blank" rel="noopener noreferrer" className="underline decoration-dotted font-medium hover:text-blue-500">
              {t('signup.systemTerms')}
            </a>
          </label>
        </div>

        {/* Package Terms Checkbox (conditional) */}
        {enforcePackageTerms && packageTerms && (
          <div className="flex items-start gap-3 p-4 rounded-xl transition-all bg-slate-50 border border-slate-100 hover:border-blue-200 hover:bg-white">
            <input
              type="checkbox"
              id="enforcePackageTerms"
              checked={formData.enforcePackageTerms}
              onChange={(e: ChangeEvent<HTMLInputElement>) => handleFieldChange('enforcePackageTerms', e.target.checked)}
              disabled={signupInProgress}
              className="mt-1 w-4 h-4 rounded border-slate-300 text-blue-600 focus:ring-blue-500 cursor-pointer"
            />
            <label htmlFor="enforcePackageTerms" className="text-sm leading-relaxed cursor-pointer text-slate-600">
              {t('signup.iHaveRead')}{' '}
              <a href={packageTerms} target="_blank" rel="noopener noreferrer" className="underline decoration-dotted font-medium hover:text-blue-500">
                {t('signup.packageTerms')}
              </a>
              {' '}{t('signup.forPackage')} {packageName}
            </label>
          </div>
        )}

        {/* Marketing Opt-out Checkbox */}
        <div className="flex items-start gap-3 p-4 rounded-xl transition-all bg-slate-50 border border-slate-100 hover:border-blue-200 hover:bg-white">
          <input
            type="checkbox"
            id="isOptout"
            checked={formData.isOptout}
            onChange={(e: ChangeEvent<HTMLInputElement>) => handleFieldChange('isOptout', e.target.checked)}
            disabled={signupInProgress}
            className="mt-1 w-4 h-4 rounded border-slate-300 text-blue-600 focus:ring-blue-500 cursor-pointer"
          />
          <label htmlFor="isOptout" className="text-sm leading-relaxed cursor-pointer text-slate-600">
            {t('signup.marketingOptOut')}
          </label>
        </div>
      </div>

      {/* Signup Button */}
      <div className="mt-6">
        <Button onClick={onSignup} disabled={!canSignup}>
          {signupInProgress ? t('signup.signingUp') : <>{t('signup.signUp')} <Check size={18} /></>}
        </Button>
      </div>
    </div>
  );
};

export default SignupForm;
