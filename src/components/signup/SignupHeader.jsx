import React from 'react';
import { useSelector } from 'react-redux';
import { useTranslation } from 'react-i18next';
import { Building2 } from 'lucide-react';
import logoImage from '../../assets/logo.png';

const SignupHeader = ({ logoUrl, defaultLogo }) => {
  const { t } = useTranslation();
  const signupType = useSelector((state) => state.signup.signupType);
  const signupDetails = useSelector((state) => state.signup.signupDetails);
  const route = useSelector((state) => state.signup.route);
  const packageName = useSelector((state) => state.signup.packageName);
  const jobName = useSelector((state) => state.signup.jobName);
  const isDirectionLtr = useSelector((state) => state.auth.language === 'en' || !state.auth.language);

  const getSignupTypeLabel = () => {
    if (signupType === 'stakeholder' && jobName) {
      return jobName;
    }
    if (signupType && t(`signup.types.${signupType}`)) {
      return t(`signup.types.${signupType}`);
    }
    return signupType || '';
  };

  const getRouteLabel = () => {
    if (signupType === 'orgMember') {
      return t('signup.organizationName');
    }
    return t('signup.newProject');
  };

  const getContactLabel = () => {
    if (signupDetails?.type === 'email') {
      return t('signup.emailAddress');
    }
    return t('signup.mobileNumber');
  };

  const getContactValue = () => {
    if (signupDetails?.type === 'email') {
      return signupDetails.email || '';
    }
    return signupDetails?.cellPhone || '';
  };

  const logo = logoUrl || route?.logo || defaultLogo || logoImage;

  return (
    <div className="mb-8" dir={isDirectionLtr ? 'ltr' : 'rtl'}>
      {/* Signup Type Badge */}
      <div className="flex items-center gap-2 mb-4">
        <span className="text-blue-500 text-xl font-extrabold">
          {t('signup.signUpAs')}
        </span>
        <span className="px-3 py-1 border border-blue-500 bg-blue-500 text-white text-lg font-extrabold rounded-md">
          {getSignupTypeLabel()}
        </span>
      </div>

      {/* Route/Project Name */}
      {signupType !== 'guest_user' && route?.name && (
        <div className="flex items-center gap-2 mb-3 font-semibold">
          <span className="text-slate-700">{getRouteLabel()}:</span>
          <span className="text-blue-500 font-medium">{route.name}</span>
        </div>
      )}

      {/* Email/Cell Phone */}
      {signupDetails && (
        <div className="flex items-center gap-2 mb-3 font-semibold">
          <span className="text-slate-700">{getContactLabel()}:</span>
          <span className="text-blue-500 font-medium">{getContactValue()}</span>
        </div>
      )}

      {/* Package Details */}
      {packageName && jobName && (
        <div className="flex items-center gap-2 mb-4" style={{ textAlign: isDirectionLtr ? 'left' : 'right' }}>
          <span className="text-slate-700">{t('signup.packageSelected')}</span>
          <span className="text-slate-700 font-medium">
            {packageName} - {jobName}
          </span>
        </div>
      )}

      {/* Logo */}
      <div className="hidden sm:block mt-6">
        <img
          src={logo}
          alt="Project logo"
          className="h-[60px] sm:h-[75px] bg-white p-2 rounded"
        />
      </div>
    </div>
  );
};

export default SignupHeader;

