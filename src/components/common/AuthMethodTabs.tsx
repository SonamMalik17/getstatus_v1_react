import type { FC } from 'react';
import { useTranslation } from 'react-i18next';
import { KeyRound, MessageSquareCode } from 'lucide-react';
import type { AuthMethodTabsProps } from '@/types/components';
import type { AuthMethod } from '@/types/api';

const AuthMethodTabs: FC<AuthMethodTabsProps> = ({ selected, onSelect }) => {
  const { t } = useTranslation();
  return (
    <div className="flex gap-4 mb-4 text-sm font-medium border-b border-slate-200 pb-2">
      <button
        onClick={() => onSelect('password' as AuthMethod)}
        className={`flex items-center gap-2 pb-2 transition-all relative ${selected === 'password' ? 'text-blue-600' : 'text-slate-400 hover:text-slate-600'}`}
      >
        <KeyRound size={16} /> {t('login.passwordTab')}
        {selected === 'password' && (
          <div className="absolute -bottom-2.5 left-0 right-0 h-0.5 rounded-full bg-blue-600"></div>
        )}
      </button>
      <button
        onClick={() => onSelect('otp' as AuthMethod)}
        className={`flex items-center gap-2 pb-2 transition-all relative ${selected === 'otp' ? 'text-blue-600' : 'text-slate-400 hover:text-slate-600'}`}
      >
        <MessageSquareCode size={16} /> {t('login.oneTimeCodeTab')}
        {selected === 'otp' && (
          <div className="absolute -bottom-2.5 left-0 right-0 h-0.5 rounded-full bg-blue-600"></div>
        )}
      </button>
    </div>
  );
};

export default AuthMethodTabs;
