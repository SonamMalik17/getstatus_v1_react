import type { FC } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import type { RootState } from '@/types/redux';
import Login from './pages/Login';
import Signup from './pages/Signup';
import RestorePassword from './pages/RestorePassword';
import ResetPassword from './pages/ResetPassword';
import PassengerSignup from './pages/PassengerSignup';
import Home from './pages/Home';
import ProtectedRoute from './components/common/ProtectedRoute';
import { useLanguageSync } from './hooks/useLanguageSync';

// Component to sync language on route changes
const LanguageSync: FC = () => {
  useLanguageSync();
  return null;
};

const Router: FC = () => {
  const isAuthenticated = useSelector((state: RootState) => state.auth.isAuthenticated);

  return (
    <BrowserRouter>
      <LanguageSync />
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/restorePassword" element={<RestorePassword />} />
        <Route path="/resetPassword/:restoreToken?" element={<ResetPassword />} />
        <Route path="/passengerSignup/:userId" element={<PassengerSignup />} />
        <Route
          path="/home"
          element={
            <ProtectedRoute>
              <Home />
            </ProtectedRoute>
          }
        />
        <Route path="/" element={<Navigate to="/login" replace />} />
        {/* Add more routes as needed */}
        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    </BrowserRouter>
  );
};

export default Router;
