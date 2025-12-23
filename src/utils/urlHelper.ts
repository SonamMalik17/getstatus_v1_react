/**
 * URL utility functions
 */

/**
 * Ensure URL has http or https protocol
 * @param url - URL to check
 * @returns URL with protocol
 */
export const ensureHttpOrHttps = (url: string): string => {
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
