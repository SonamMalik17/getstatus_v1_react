import type { FC, CSSProperties } from 'react';
import { useTranslation } from 'react-i18next';
import { Mail, Smartphone } from 'lucide-react';

interface ToggleSwitchProps {
  active: 'email' | 'phone';
  onChange: (value: 'email' | 'phone') => void;
}

const ToggleSwitch: FC<ToggleSwitchProps> = ({ active, onChange }) => {
  const { t, i18n } = useTranslation();
  const isRTL = i18n.language === 'he';

  // Calculate sliding background position based on active state and RTL
  const getSliderStyle = (): CSSProperties => {
    if (isRTL) {
      // In RTL, flex direction reverses, so:
      // - Email button (first in DOM) appears visually on the RIGHT
      // - Phone button (second in DOM) appears visually on the LEFT
      // So when email is active, slider should be on the right side
      return active === 'email'
        ? { right: '4px', left: 'auto' }
        : { right: 'calc(50%)', left: 'auto' };
    } else {
      // In LTR, email is on the left, phone on the right
      return active === 'email'
        ? { left: '4px', right: 'auto' }
        : { left: 'calc(50%)', right: 'auto' };
    }
  };

  return (
    <div className="flex p-1 rounded-xl mb-4 relative bg-slate-100 border border-slate-200">
      {/* Sliding Background */}
      <div
        className="absolute top-1 bottom-1 w-[calc(50%-4px)] transition-all duration-300 ease-out bg-white rounded-lg shadow-sm"
        style={getSliderStyle()}
      ></div>

      <button
        onClick={() => onChange('email')}
        className={`flex-1 relative z-10 py-2 text-sm font-semibold flex items-center justify-center gap-2 transition-colors duration-300 ${active === 'email' ? 'text-slate-900' : 'text-slate-500 hover:text-slate-700'}`}
      >
        <Mail size={16} /> {t('common.email')}
      </button>
      <button
        onClick={() => onChange('phone')}
        className={`flex-1 relative z-10 py-2 text-sm font-semibold flex items-center justify-center gap-2 transition-colors duration-300 ${active === 'phone' ? 'text-slate-900' : 'text-slate-500 hover:text-slate-700'}`}
      >
        <Smartphone size={16} /> {t('common.phone')}
      </button>
    </div>
  );
};

export default ToggleSwitch;
