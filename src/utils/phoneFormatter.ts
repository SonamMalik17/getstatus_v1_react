/**
 * Phone number formatting utilities
 */

/**
 * Format phone number with dashes (05X-XXXXXXX)
 * @param phone - Phone number
 * @returns Formatted phone number
 */
export const formatPhone = (phone: string): string => {
  if (!phone) return phone;
  const cleaned = phone.replace(/-/g, "");
  if (cleaned.length >= 3) {
    return [cleaned.slice(0, 3), '-', cleaned.slice(3)].join('');
  }
  return phone;
};

/**
 * Remove all formatting from phone number
 * @param phone - Phone number
 * @returns Clean phone number
 */
export const cleanPhone = (phone: string): string => {
  if (!phone) return phone;
  return phone.replace(/-/g, "").replace(/\s/g, "");
};

export default {
  formatPhone,
  cleanPhone,
};
