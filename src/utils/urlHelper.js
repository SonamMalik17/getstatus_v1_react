/**
 * URL utility functions
 */

/**
 * Ensure URL has http or https protocol
 * @param {string} url - URL to check
 * @returns {string} - URL with protocol
 */
export const ensureHttpOrHttps = (url) => {
  if (!url) return url;
  
  const urlString = url.toString().trim();
  
  // If already has protocol, return as is
  if (urlString.startsWith('http://') || urlString.startsWith('https://')) {
    return urlString;
  }
  
  // Add https:// by default
  return `https://${urlString}`;
};

export default {
  ensureHttpOrHttps,
};

