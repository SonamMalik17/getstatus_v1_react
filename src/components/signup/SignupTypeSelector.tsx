import React, { type FC } from 'react';
import { useTranslation } from 'react-i18next';
import { User, Users, Building2, UserCircle, type LucideIcon } from 'lucide-react';
import type { SignupType } from '@/types';

interface SignupTypeOption {
  id: SignupType;
  label: string;
  icon: LucideIcon;
}

interface SignupTypeSelectorProps {
  selectedType: SignupType;
  onSelect: (type: SignupType) => void;
  disabled?: boolean;
  authType?: 'email' | 'sms';
  backendType?: SignupType;
}

const getSignupTypes = (t: (key: string) => string): Record<SignupType, SignupTypeOption> => ({
  passenger: { id: 'passenger', label: t('signup.types.passenger'), icon: User },
  stakeholder: { id: 'stakeholder', label: t('signup.types.stakeholder'), icon: Users },
  orgMember: { id: 'orgMember', label: t('signup.types.orgMember'), icon: Building2 },
  guest_user: { id: 'guest_user', label: t('signup.types.guest_user'), icon: UserCircle },
});

const SignupTypeSelector: FC<SignupTypeSelectorProps> = ({
  selectedType,
  onSelect,
  disabled = false,
  authType = 'email',
  backendType
}) => {
  const { t } = useTranslation();
  const SIGNUP_TYPES = getSignupTypes(t);

  // Determine available types based on backend type and auth method
  // Rules:
  // - If backend type is stakeholder: show [stakeholder, guest_user]
  // - If backend type is passenger: show [passenger, stakeholder]
  // - If backend type is orgMember: show [orgMember, stakeholder]
  // - If backend type is guest_user: show [guest_user, stakeholder]
  // - Stakeholder requires email (filter out if SMS)

  let availableTypeIds: SignupType[] = [];

  if (backendType === 'stakeholder') {
    availableTypeIds = ['stakeholder', 'guest_user'];
  } else if (backendType === 'passenger') {
    availableTypeIds = ['passenger', 'stakeholder'];
  } else if (backendType === 'orgMember') {
    availableTypeIds = ['orgMember', 'stakeholder'];
  } else if (backendType === 'guest_user') {
    availableTypeIds = ['guest_user', 'stakeholder'];
  } else {
    // Fallback: show all types
    availableTypeIds = ['passenger', 'stakeholder', 'orgMember', 'guest_user'];
  }

  // Filter out stakeholder if authType is SMS (stakeholder requires email)
  if (authType === 'sms') {
    availableTypeIds = availableTypeIds.filter(id => id !== 'stakeholder');
  }

  const availableTypes = availableTypeIds.map(id => SIGNUP_TYPES[id]).filter(Boolean);

  if (availableTypes.length === 0) {
    return null;
  }

  return (
    <div className="mb-6">
      <label className="block text-xs font-bold uppercase tracking-wider mb-3 text-slate-500">
        {t('signup.signUpAs')}:
      </label>
      <div className={`grid gap-3 ${availableTypes.length === 2 ? 'grid-cols-2' : 'grid-cols-1'}`}>
        {availableTypes.map((type) => {
          const Icon = type.icon;
          const isSelected = selectedType === type.id;

          return (
            <button
              key={type.id}
              type="button"
              onClick={() => !disabled && onSelect(type.id)}
              disabled={disabled}
              className={`
                flex items-center justify-center gap-2 p-4 rounded-xl border-2 transition-all
                ${isSelected
                  ? 'border-blue-600 bg-blue-50 text-blue-700'
                  : 'border-slate-200 bg-white text-slate-600 hover:border-slate-300'
                }
                ${disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}
              `}
            >
              <Icon size={20} />
              <span className="font-semibold">{type.label}</span>
            </button>
          );
        })}
      </div>
      {authType === 'sms' && availableTypeIds.includes('stakeholder') && (
        <p className="mt-2 text-xs text-slate-500">
          {t('signup.stakeholderRequiresEmail')}
        </p>
      )}
    </div>
  );
};

export default SignupTypeSelector;
