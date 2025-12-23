/**
 * Signup form validation utilities
 */

import type { SignupType } from '@/types/api';

/**
 * Form data structure
 */
interface SignupFormData {
  firstName?: string;
  lastName?: string;
  businessName?: string;
  jobId?: string;
}

/**
 * Validation errors
 */
interface SignupValidationErrors {
  firstName: string | null;
  lastName: string | null;
  businessName: string | null;
  jobId: string | null;
}

/**
 * Validate first name
 * @param firstName - First name to validate
 * @returns Error message or null if valid
 */
export const validateFirstName = (firstName: string | undefined): string | null => {
  if (!firstName || !firstName.trim()) {
    return 'first_name_is_required';
  }
  if (firstName.trim().length > 20) {
    return 'first_name_max_length';
  }
  return null;
};

/**
 * Validate last name
 * @param lastName - Last name to validate
 * @param required - Whether last name is required
 * @returns Error message or null if valid
 */
export const validateLastName = (lastName: string | undefined, required: boolean = true): string | null => {
  if (required) {
    if (!lastName || !lastName.trim()) {
      return 'last_name_is_required';
    }
  }
  if (lastName && lastName.trim().length > 20) {
    return 'last_name_max_length';
  }
  return null;
};

/**
 * Validate business name
 * @param businessName - Business name to validate
 * @returns Error message or null if valid
 */
export const validateBusinessName = (businessName: string | undefined): string | null => {
  if (!businessName || !businessName.trim()) {
    return 'business_name_is_required';
  }
  return null;
};

/**
 * Validate job type selection
 * @param jobId - Job ID to validate
 * @param required - Whether job ID is required
 * @returns Error message or null if valid
 */
export const validateJobId = (jobId: string | undefined, required: boolean = true): string | null => {
  if (required && !jobId) {
    return 'job_type_is_required';
  }
  return null;
};

/**
 * Validate all signup form fields
 * @param formData - Form data object
 * @param signupType - Signup type ('passenger' | 'stakeholder' | 'org_member' | 'guest')
 * @param authType - Authentication type ('email' | 'sms')
 * @param enforcePackageTerms - Whether package terms are required
 * @param isSignupTypeStakeholder - Whether originally stakeholder
 * @param signupAsStakeholder - Whether toggled to stakeholder
 * @returns Object with error messages
 */
export const validateSignupForm = (
  formData: SignupFormData,
  signupType: SignupType,
  authType: 'email' | 'sms',
  enforcePackageTerms: boolean = false,
  isSignupTypeStakeholder: boolean = false,
  signupAsStakeholder: boolean = false
): SignupValidationErrors => {
  const errors: SignupValidationErrors = {
    firstName: null,
    lastName: null,
    businessName: null,
    jobId: null,
  };

  // First name is always required
  errors.firstName = validateFirstName(formData.firstName);

  // Last name: required for email, optional for SMS
  const lastNameRequired = authType === 'email';
  errors.lastName = validateLastName(formData.lastName, lastNameRequired);

  // Business name and job ID: required for stakeholder
  const isStakeholder = signupType === 'stakeholder' || (signupAsStakeholder && !isSignupTypeStakeholder);

  if (isStakeholder) {
    errors.businessName = validateBusinessName(formData.businessName);

    // Job ID required if toggled to stakeholder (not originally stakeholder)
    if (signupAsStakeholder && !isSignupTypeStakeholder) {
      errors.jobId = validateJobId(formData.jobId, true);
    } else if (isSignupTypeStakeholder) {
      // Originally stakeholder - job ID should be set from API
      errors.jobId = validateJobId(formData.jobId, true);
    }
  }

  return errors;
};

/**
 * Check if signup form is valid
 * @param formData - Form data object
 * @param signupType - Signup type
 * @param authType - Authentication type
 * @param agreedTerms - Whether terms are agreed
 * @param enforcePackageTerms - Whether package terms are required
 * @param enforcePackageTermsChecked - Whether package terms checkbox is checked
 * @param isSignupTypeStakeholder - Whether originally stakeholder
 * @param signupAsStakeholder - Whether toggled to stakeholder
 * @returns True if form is valid
 */
export const isSignupFormValid = (
  formData: SignupFormData,
  signupType: SignupType,
  authType: 'email' | 'sms',
  agreedTerms: boolean,
  enforcePackageTerms: boolean = false,
  enforcePackageTermsChecked: boolean = false,
  isSignupTypeStakeholder: boolean = false,
  signupAsStakeholder: boolean = false
): boolean => {
  // Terms must be agreed
  if (!agreedTerms) {
    return false;
  }

  // Package terms must be checked if required
  if (enforcePackageTerms && !enforcePackageTermsChecked) {
    return false;
  }

  // Validate all fields
  const errors = validateSignupForm(
    formData,
    signupType,
    authType,
    enforcePackageTerms,
    isSignupTypeStakeholder,
    signupAsStakeholder
  );

  // Check if any errors exist
  return !Object.values(errors).some(error => error !== null);
};

export default {
  validateFirstName,
  validateLastName,
  validateBusinessName,
  validateJobId,
  validateSignupForm,
  isSignupFormValid,
};
