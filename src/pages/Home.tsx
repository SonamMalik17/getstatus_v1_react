import React, { type FC } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import type { RootState } from '@/types';
import { clearUser } from '../store/slices/authSlice';
import LanguageSwitcher from '../components/common/LanguageSwitcher';
import Button from '../components/common/Button';

const Home: FC = () => {
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const user = useSelector((state: RootState) => ({
    email: state.auth.email,
    cellPhone: state.auth.cellPhone,
    userId: state.auth.userId,
  }));

  const handleLogout = (): void => {
    dispatch(clearUser());
    navigate('/login');
  };

  return (
    <div className="h-screen flex items-center justify-center bg-gradient-to-br from-slate-50 to-slate-100 px-4 overflow-y-auto">
      <div className="absolute top-4 right-4 z-10 flex items-center gap-4">
        <LanguageSwitcher />
        <Button
          onClick={handleLogout}
          variant="secondary"
          className="!w-auto !py-2 !px-4 bg-white hover:bg-red-50 hover:border-red-200 text-red-600"
        >
          {t('home.logout')}
        </Button>
      </div>
      <div className="max-w-md w-full bg-white rounded-2xl shadow-xl p-8 text-center my-auto">
        <div className="mb-6">
          <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <svg
              className="w-8 h-8 text-green-600"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M5 13l4 4L19 7"
              />
            </svg>
          </div>
          <h1 className="text-3xl font-bold text-slate-900 mb-2">
            {t('home.userLoggedIn')}
          </h1>
          {(user.email ?? user.cellPhone) && (
            <p className="text-slate-600 text-sm">
              {t('home.welcome')} {user.email ?? user.cellPhone}
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

export default Home;
