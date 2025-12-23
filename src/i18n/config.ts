import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

// Import translation files
import enTranslations from '../locales/en.json';
import heTranslations from '../locales/he.json';

void i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources: {
      en: {
        translation: enTranslations,
      },
      he: {
        translation: heTranslations,
      },
    },
    fallbackLng: 'en',
    supportedLngs: ['en', 'he'],
    detection: {
      // Priority order for language detection
      order: ['querystring', 'localStorage', 'navigator', 'htmlTag'],
      // Look for 'lang' in URL query params (matches your existing code)
      lookupQuerystring: 'lang',
      // Cache language preference
      caches: ['localStorage'],
      // Cache key
      lookupLocalStorage: 'i18nextLng',
    },
    interpolation: {
      escapeValue: false, // React already escapes
    },
    react: {
      useSuspense: false,
    },
  });

export default i18n;
