/**
 * Component Props Type Definitions - 2025 Standard
 * Strict typing for all React components
 */

import type { ReactNode, HTMLAttributes, ButtonHTMLAttributes, InputHTMLAttributes } from 'react';
import type { AuthMethod, LoginMode, SignupType } from './api';

/* ============================================
   Base Component Props
   ============================================ */

export interface BaseProps {
  className?: string;
  children?: ReactNode;
}

export interface WithTestId {
  'data-testid'?: string;
}

/* ============================================
   Common Component Props
   ============================================ */

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement>, WithTestId {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger';
  size?: 'sm' | 'md' | 'lg';
  loading?: boolean;
  leftIcon?: ReactNode;
  rightIcon?: ReactNode;
  fullWidth?: boolean;
}

export interface InputFieldProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'size'>, WithTestId {
  label?: string;
  error?: string;
  helperText?: string;
  leftIcon?: ReactNode;
  rightIcon?: ReactNode;
  size?: 'sm' | 'md' | 'lg';
}

export interface ToggleSwitchProps extends WithTestId {
  checked: boolean;
  onChange: (checked: boolean) => void;
  label?: string;
  disabled?: boolean;
  size?: 'sm' | 'md' | 'lg';
}

export interface OTPInputProps extends WithTestId {
  length?: number;
  value: string;
  onChange: (value: string) => void;
  error?: string;
  disabled?: boolean;
  autoFocus?: boolean;
}

export interface LanguageSwitcherProps extends WithTestId {
  currentLanguage: string;
  onLanguageChange: (language: string) => void;
  languages: Array<{
    code: string;
    name: string;
    flag?: string;
  }>;
}

/* ============================================
   Login Component Props
   ============================================ */

export interface LoginPageProps extends BaseProps {
  redirectTo?: string;
}

export interface AuthMethodTabsProps extends WithTestId {
  selected: AuthMethod;
  onSelect: (method: AuthMethod) => void;
}

export interface EmailPasswordFormProps extends WithTestId {
  onSubmit: (email: string, password: string) => Promise<void>;
  loading?: boolean;
  error?: string | null;
}

export interface EmailOTPFormProps extends WithTestId {
  onSendOTP: (email: string) => Promise<void>;
  onVerifyOTP: (otp: string) => Promise<void>;
  loading?: boolean;
  error?: string | null;
  otpSent?: boolean;
}

export interface PhoneOTPFormProps extends WithTestId {
  onSendOTP: (phone: string) => Promise<void>;
  onVerifyOTP: (otp: string) => Promise<void>;
  loading?: boolean;
  error?: string | null;
  otpSent?: boolean;
}

export interface OTPVerificationProps extends WithTestId {
  email?: string;
  cellPhone?: string;
  authMethod?: AuthMethod;
  type?: string;
  otpData?: {
    data: string;
    uniqueId: string;
  };
  onVerify: (otp: string) => void;
  onResend: () => void;
  onBack?: () => void;
  counter?: number;
  error?: string | null;
  loading?: boolean;
  isOtpModeEnabled?: boolean;
}

export interface MFAScreenProps extends WithTestId {
  userId: string;
  deviceId: string;
  onVerify: (trustDevice: boolean) => Promise<void>;
  loading?: boolean;
  error?: string | null;
}

export interface CAPTCHAProps extends WithTestId {
  onVerify: (token: string) => void;
  onExpired?: () => void;
  onError?: () => void;
  siteKey: string;
}

/* ============================================
   Signup Component Props
   ============================================ */

export interface SignupPageProps extends BaseProps {
  initialType?: SignupType;
}

export interface SignupHeaderProps extends BaseProps {
  title: string;
  subtitle?: string;
}

export interface SignupTypeSelectorProps extends WithTestId {
  selected: SignupType;
  onSelect: (type: SignupType) => void;
}

export interface RoleSelectorProps extends WithTestId {
  selected: string;
  onSelect: (role: string) => void;
  roles: Array<{
    id: string;
    name: string;
    description?: string;
  }>;
}

export interface JobTypeSelectProps extends WithTestId {
  value: string;
  onChange: (jobTypeId: string) => void;
  jobs: Array<{
    id: string;
    name: string;
    description?: string;
  }>;
  error?: string;
}

export interface SignupFormProps extends WithTestId {
  signupType: SignupType;
  onSubmit: (data: Record<string, unknown>) => Promise<void>;
  loading?: boolean;
  error?: string | null;
}

export interface PassengerSignupFormProps extends WithTestId {
  onSubmit: (data: Record<string, unknown>) => Promise<void>;
  loading?: boolean;
  error?: string | null;
}

/* ============================================
   Layout Component Props
   ============================================ */

export interface ProtectedRouteProps {
  children: ReactNode;
  redirectTo?: string;
  requiredPermissions?: string[];
}

export interface ErrorBoundaryProps {
  children: ReactNode;
  fallback?: ReactNode;
  onError?: (error: Error, errorInfo: React.ErrorInfo) => void;
}

/* ============================================
   Modal & Dialog Props
   ============================================ */

export interface ModalProps extends BaseProps {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl' | 'full';
  closeOnOverlayClick?: boolean;
  closeOnEsc?: boolean;
}

export interface DialogProps extends BaseProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  description?: string;
  confirmText?: string;
  cancelText?: string;
  onConfirm?: () => void;
  variant?: 'info' | 'warning' | 'danger' | 'success';
}

/* ============================================
   Utility Types
   ============================================ */

export type PropsWithClassName<P = object> = P & { className?: string };
export type PropsWithChildren<P = object> = P & { children?: ReactNode };
export type PropsWithTestId<P = object> = P & WithTestId;

/**
 * Helper to make certain props required
 */
export type RequireProps<T, K extends keyof T> = T & Required<Pick<T, K>>;

/**
 * Helper to make certain props optional
 */
export type PartialProps<T, K extends keyof T> = Omit<T, K> & Partial<Pick<T, K>>;
