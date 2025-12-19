/**
 * Signup form validation utilities
 */

/**
 * Validate first name
 * @param {string} firstName - First name to validate
 * @returns {string|null} - Error message or null if valid
 */
export const validateFirstName = (firstName) => {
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
 * @param {string} lastName - Last name to validate
 * @param {boolean} required - Whether last name is required
 * @returns {string|null} - Error message or null if valid
 */
export const validateLastName = (lastName, required = true) => {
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
 * @param {string} businessName - Business name to validate
 * @returns {string|null} - Error message or null if valid
 */
export const validateBusinessName = (businessName) => {
  if (!businessName || !businessName.trim()) {
    return 'business_name_is_required';
  }
  return null;
};

/**
 * Validate job type selection
 * @param {string} jobId - Job ID to validate
 * @param {boolean} required - Whether job ID is required
 * @returns {string|null} - Error message or null if valid
 */
export const validateJobId = (jobId, required = true) => {
  if (required && !jobId) {
    return 'job_type_is_required';
  }
  return null;
};

/**
 * Validate all signup form fields
 * @param {Object} formData - Form data object
 * @param {string} signupType - Signup type ('passenger' | 'stakeholder' | 'orgMember' | 'guest_user')
 * @param {string} authType - Authentication type ('email' | 'sms')
 * @param {boolean} enforcePackageTerms - Whether package terms are required
 * @param {boolean} isSignupTypeStakeholder - Whether originally stakeholder
 * @param {boolean} signupAsStakeholder - Whether toggled to stakeholder
 * @returns {Object} - Object with error messages
 */
export const validateSignupForm = (
  formData,
  signupType,
  authType,
  enforcePackageTerms = false,
  isSignupTypeStakeholder = false,
  signupAsStakeholder = false
) => {
  const errors = {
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
 * @param {Object} formData - Form data object
 * @param {string} signupType - Signup type
 * @param {string} authType - Authentication type
 * @param {boolean} agreedTerms - Whether terms are agreed
 * @param {boolean} enforcePackageTerms - Whether package terms are required
 * @param {boolean} enforcePackageTermsChecked - Whether package terms checkbox is checked
 * @param {boolean} isSignupTypeStakeholder - Whether originally stakeholder
 * @param {boolean} signupAsStakeholder - Whether toggled to stakeholder
 * @returns {boolean} - True if form is valid
 */
export const isSignupFormValid = (
  formData,
  signupType,
  authType,
  agreedTerms,
  enforcePackageTerms = false,
  enforcePackageTermsChecked = false,
  isSignupTypeStakeholder = false,
  signupAsStakeholder = false
) => {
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

