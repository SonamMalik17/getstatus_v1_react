/**
 * Timer utilities for OTP countdown
 */

/**
 * Format seconds as MM:SS
 * @param {number} seconds - Seconds to format
 * @returns {string} - Formatted time (MM:SS)
 */
export const formatTimer = (seconds) => {
  if (seconds > 0) {
    const m = Math.floor(seconds % 3600 / 60);
    const s = Math.floor(seconds % 3600 % 60);
    return `0${m}:${s > 9 ? s : '0' + s}`;
  } else {
    return `00:00`;
  }
};

export default {
  formatTimer,
};

