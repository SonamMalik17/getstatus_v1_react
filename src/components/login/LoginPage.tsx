import type { FC, ReactNode } from 'react';
import { useTranslation } from 'react-i18next';
import { Building2 } from 'lucide-react';
import logoImage from '../../assets/logo.png';

const SHADOWS = {
  card: "shadow-[0_3px_1px_-2px_rgba(0,0,0,0.05),_0_2px_2px_0_rgba(0,0,0,0.06),_0_1px_5px_0_rgba(0,0,0,0.07)] hover:shadow-[0_20px_25px_-5px_rgba(0,0,0,0.1),_0_10px_10px_-5px_rgba(0,0,0,0.04)]",
};

const ISRAEL_CITY_IMG = "https://images.unsplash.com/photo-1544971587-b842c27f8e14?q=80&w=1975&auto=format&fit=crop";

interface LoginPageProps {
  children: ReactNode;
  logoUrl?: string;
  routeBackground?: string;
  routeName?: string;
  logoutReason?: string;
  onRemoveLogoutReason?: () => void;
}

const LoginPage: FC<LoginPageProps> = ({
  children,
  logoUrl,
  routeBackground,
  routeName,
  logoutReason,
  onRemoveLogoutReason
}) => {
  const { t, i18n } = useTranslation();
  const backgroundImage = routeBackground ?? ISRAEL_CITY_IMG;
  const logo = logoUrl ?? logoImage;
  const isRTL = i18n.language === 'he';

  return (
    <div className="h-screen bg-white flex font-sans overflow-hidden" dir={isRTL ? 'rtl' : 'ltr'}>
      {/* Left: Image */}
      <div
        className="hidden lg:block lg:w-1/2 relative overflow-hidden group"
        style={{
          backgroundImage: `url(${backgroundImage})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="absolute inset-0 bg-blue-900/20 z-10 mix-blend-multiply transition-opacity group-hover:bg-blue-900/10"></div>
        <div className="absolute bottom-0 left-0 p-16 z-20 text-white w-full bg-gradient-to-t from-slate-900/90 via-slate-900/50 to-transparent">
          <div className="flex items-center gap-3 mb-6 text-blue-300 font-bold tracking-widest text-sm uppercase">
            <Building2 size={16} /> getStatus
          </div>
          <h2 className="text-5xl font-bold mb-6 leading-tight drop-shadow-xl whitespace-pre-line">
            {t('loginPage.rebuildingFuture')}
          </h2>
          <p className="text-white/90 text-lg max-w-md leading-relaxed font-light">
            {t('loginPage.joinPlatform')}
          </p>
        </div>
      </div>

      {/* Right: Form */}
      <div className="w-full lg:w-1/2 flex items-start justify-center p-4 sm:p-6 pt-8 sm:pt-12 overflow-y-auto bg-slate-50">
        <div className="w-full max-w-md">
          {/* Logo */}
          {logoUrl && (
            <div className="mb-6 text-center">
              <img src={logo} alt="Logo" className="h-12 sm:h-16 mx-auto" />
              {routeName && (
                <h2 className="mt-3 text-lg sm:text-xl font-bold text-blue-600">{routeName}</h2>
              )}
            </div>
          )}

          {/* Logout Reason */}
          {logoutReason && (
            <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-xl">
              <div className="flex justify-between items-start">
                <p className="text-sm text-red-700">{logoutReason}</p>
                {onRemoveLogoutReason && (
                  <button
                    onClick={onRemoveLogoutReason}
                    className="text-red-500 hover:text-red-700"
                  >
                    ×
                  </button>
                )}
              </div>
            </div>
          )}

          <div className={`bg-white p-6 sm:p-8 rounded-3xl border border-slate-100 ${SHADOWS.card} transition-shadow duration-300`}>
            {children}
          </div>

          <div className="mt-6 sm:mt-8 text-center text-slate-400 text-sm font-medium">
            <div className="flex justify-center gap-6">
              <span className="opacity-70">{t('loginPage.copyright')}</span>
              <a href="#" className="hover:text-blue-600 transition-colors">{t('loginPage.help')}</a>
              <a href="#" className="hover:text-blue-600 transition-colors">{t('loginPage.privacy')}</a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
