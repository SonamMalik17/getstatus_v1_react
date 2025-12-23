import type { FC } from 'react';
import { Languages } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import useLanguageSync from '../../hooks/useLanguageSync';

interface LanguageSwitcherProps {
  className?: string;
}

interface Language {
  code: string;
  name: string;
  nativeName: string;
}

const LanguageSwitcher: FC<LanguageSwitcherProps> = ({ className = '' }) => {
  const { i18n } = useTranslation();
  const { changeLanguage } = useLanguageSync();

  const languages: Language[] = [
    { code: 'en', name: 'English', nativeName: 'EN' },
    { code: 'he', name: 'Hebrew', nativeName: 'עב' },
  ];

  const currentLanguage = languages.find(lang => lang.code === i18n.language) ?? languages[0];
  const otherLanguage = languages.find(lang => lang.code !== i18n.language) ?? languages[1];

  if (!currentLanguage || !otherLanguage) {
    return null;
  }

  return (
    <button
      onClick={() => changeLanguage(otherLanguage.code)}
      className={`flex items-center gap-2 px-3 py-2 rounded-lg bg-slate-100 hover:bg-slate-200 transition-colors border border-slate-200 hover:border-slate-300 ${className}`}
      aria-label={`Switch to ${otherLanguage.name}`}
    >
      <Languages size={16} className="text-slate-600" />
      <span className="text-sm font-medium text-slate-700">
        {currentLanguage.nativeName}
      </span>
    </button>
  );
};

export default LanguageSwitcher;
