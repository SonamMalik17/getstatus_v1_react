/**
 * Phone number formatting utilities
 */

/**
 * Format phone number with dashes (05X-XXXXXXX)
 * @param {string} phone - Phone number
 * @returns {string} - Formatted phone number
 */
export const formatPhone = (phone) => {
  if (!phone) return phone;
  const cleaned = phone.replace(/-/g, "");
  if (cleaned.length >= 3) {
    return [cleaned.slice(0, 3), '-', cleaned.slice(3)].join('');
  }
  return phone;
};

/**
 * Remove all formatting from phone number
 * @param {string} phone - Phone number
 * @returns {string} - Clean phone number
 */
export const cleanPhone = (phone) => {
  if (!phone) return phone;
  return phone.replace(/-/g, "").replace(/\s/g, "");
};

export default {
  formatPhone,
  cleanPhone,
};

