/**
 * Password validation utilities
 */

/**
 * Validate password
 * @param {string} password - Password to validate
 * @param {string} confirmPassword - Confirm password (optional)
 * @returns {Object} - Object with passErr and confirmPassErr
 */
export const validatePassword = (password, confirmPassword = null) => {
  const errors = {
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
 * @param {string} password - Password to validate
 * @param {string} confirmPassword - Confirm password (optional)
 * @returns {boolean} - True if validation passes
 */
export const isPasswordValid = (password, confirmPassword = null) => {
  const errors = validatePassword(password, confirmPassword);
  return !errors.passErr && !errors.confirmPassErr;
};

export default {
  validatePassword,
  isPasswordValid,
};

