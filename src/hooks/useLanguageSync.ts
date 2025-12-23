import { useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

/**
 * Supported languages
 */
type SupportedLanguage = 'en' | 'he';

/**
 * Return type for useLanguageSync hook
 */
interface UseLanguageSyncReturn {
  changeLanguage: (lang: string) => void;
  currentLanguage: string;
}

/**
 * Hook to sync URL query parameter 'lang' with i18next
 * Updates i18n language when URL param changes
 * Updates URL param when language changes programmatically
 */
export const useLanguageSync = (): UseLanguageSyncReturn => {
  const { i18n } = useTranslation();
  const [searchParams, setSearchParams] = useSearchParams();

  // Sync URL param to i18n
  useEffect(() => {
    const langFromUrl = searchParams.get('lang');

    if (langFromUrl !== null && ['en', 'he'].includes(langFromUrl) && i18n.language !== langFromUrl) {
      void i18n.changeLanguage(langFromUrl);
    } else if (langFromUrl === null && i18n.language) {
      // If no lang param but i18n has a language, add it to URL
      const newParams = new URLSearchParams(searchParams);
      newParams.set('lang', i18n.language);
      setSearchParams(newParams, { replace: true });
    }
  }, [searchParams, i18n, setSearchParams]);

  // Function to change language and update URL
  const changeLanguage = (lang: string): void => {
    if (['en', 'he'].includes(lang)) {
      void i18n.changeLanguage(lang);
      const newParams = new URLSearchParams(searchParams);
      newParams.set('lang', lang);
      setSearchParams(newParams, { replace: true });
    }
  };

  return { changeLanguage, currentLanguage: i18n.language };
};

export default useLanguageSync;
