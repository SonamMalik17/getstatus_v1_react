/**
 * Password validation utilities
 */

/**
 * Password validation errors
 */
interface PasswordValidationErrors {
  passErr: string;
  confirmPassErr: string;
}

/**
 * Validate password
 * @param password - Password to validate
 * @param confirmPassword - Confirm password (optional)
 * @returns Object with passErr and confirmPassErr
 */
export const validatePassword = (password: string, confirmPassword: string | null = null): PasswordValidationErrors => {
  const errors: PasswordValidationErrors = {
    passErr: '',
    confirmPassErr: '',
  };

  // Password validation
  if (!password) {
    errors.passErr = 'Password is required';
  } else if (password.length < 6) {
    errors.passErr = 'Password must be at least 6 characters';
  } else if (password.length > 20) {
    errors.passErr = 'Password must be at most 20 characters';
  }

  // Confirm password validation
  if (confirmPassword !== null) {
    if (!confirmPassword) {
      errors.confirmPassErr = 'Please confirm your password';
    } else if (confirmPassword !== password) {
      errors.confirmPassErr = 'Passwords do not match';
    }
  }

  return errors;
};

/**
 * Check if password validation passes
 * @param password - Password to validate
 * @param confirmPassword - Confirm password (optional)
 * @returns True if validation passes
 */
export const isPasswordValid = (password: string, confirmPassword: string | null = null): boolean => {
  const errors = validatePassword(password, confirmPassword);
  return !errors.passErr && !errors.confirmPassErr;
};

export default {
  validatePassword,
  isPasswordValid,
};
