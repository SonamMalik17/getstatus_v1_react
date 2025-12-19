import React from 'react';
import { useTranslation } from 'react-i18next';
import { KeyRound, MessageSquareCode } from 'lucide-react';

const AuthMethodTabs = ({ method, onChange }) => {
  const { t } = useTranslation();
  return (
    <div className="flex gap-4 mb-4 text-sm font-medium border-b border-slate-200 pb-2">
      <button 
        onClick={() => onChange('password')}
        className={`flex items-center gap-2 pb-2 transition-all relative ${method === 'password' ? 'text-blue-600' : 'text-slate-400 hover:text-slate-600'}`}
      >
        <KeyRound size={16} /> {t('login.passwordTab')}
        {method === 'password' && (
          <div className="absolute -bottom-2.5 left-0 right-0 h-0.5 rounded-full bg-blue-600"></div>
        )}
      </button>
      <button 
        onClick={() => onChange('otp')}
        className={`flex items-center gap-2 pb-2 transition-all relative ${method === 'otp' ? 'text-blue-600' : 'text-slate-400 hover:text-slate-600'}`}
      >
        <MessageSquareCode size={16} /> {t('login.oneTimeCodeTab')}
        {method === 'otp' && (
          <div className="absolute -bottom-2.5 left-0 right-0 h-0.5 rounded-full bg-blue-600"></div>
        )}
      </button>
    </div>
  );
};

export default AuthMethodTabs;

