/**
 * Form Validation Type Definitions - 2025 Standard
 * Type-safe forms with React Hook Form and Zod
 */

import { z } from 'zod';
import type { SignupType, AuthMethod } from './api';

/* ============================================
   Common Validation Schemas
   ============================================ */

const emailSchema = z
  .string()
  .min(1, 'Email is required')
  .email('Invalid email address')
  .toLowerCase()
  .trim();

const passwordSchema = z
  .string()
  .min(8, 'Password must be at least 8 characters')
  .max(128, 'Password must be less than 128 characters')
  .regex(/[A-Z]/, 'Password must contain at least one uppercase letter')
  .regex(/[a-z]/, 'Password must contain at least one lowercase letter')
  .regex(/[0-9]/, 'Password must contain at least one number')
  .regex(/[^A-Za-z0-9]/, 'Password must contain at least one special character');

const phoneSchema = z
  .string()
  .regex(/^\+?[1-9]\d{1,14}$/, 'Invalid phone number format')
  .optional();

const otpSchema = z
  .string()
  .length(6, 'OTP must be exactly 6 digits')
  .regex(/^\d{6}$/, 'OTP must contain only numbers');

/* ============================================
   Login Form Schemas
   ============================================ */

export const emailPasswordLoginSchema = z.object({
  email: emailSchema,
  password: z.string().min(1, 'Password is required'),
});

export const emailOTPLoginSchema = z.object({
  email: emailSchema,
});

export const phoneOTPLoginSchema = z.object({
  cellPhone: phoneSchema.refine((val) => val !== undefined && val !== '', {
    message: 'Phone number is required',
  }),
});

export const otpVerificationSchema = z.object({
  otp: otpSchema,
});

export const twoFactorSchema = z.object({
  token: z.string().min(1, 'Token is required'),
});

export const mfaSchema = z.object({
  deviceId: z.string().min(1, 'Device ID is required'),
  trustDevice: z.boolean().optional(),
});

/* ============================================
   Signup Form Schemas
   ============================================ */

export const passengerSignupSchema = z
  .object({
    email: emailSchema,
    password: passwordSchema,
    confirmPassword: z.string().min(1, 'Please confirm your password'),
    firstName: z.string().min(2, 'First name must be at least 2 characters'),
    lastName: z.string().min(2, 'Last name must be at least 2 characters'),
    cellPhone: phoneSchema,
    acceptedTerms: z.boolean().refine((val) => val === true, {
      message: 'You must accept the terms and conditions',
    }),
    referralCode: z.string().optional(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: 'Passwords do not match',
    path: ['confirmPassword'],
  });

export const stakeholderSignupSchema = z
  .object({
    email: emailSchema,
    password: passwordSchema,
    confirmPassword: z.string().min(1, 'Please confirm your password'),
    firstName: z.string().min(2, 'First name must be at least 2 characters'),
    lastName: z.string().min(2, 'Last name must be at least 2 characters'),
    cellPhone: phoneSchema,
    jobTypeId: z.string().min(1, 'Please select a job type'),
    packageId: z.string().min(1, 'Please select a package'),
    acceptedTerms: z.boolean().refine((val) => val === true, {
      message: 'You must accept the terms and conditions',
    }),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: 'Passwords do not match',
    path: ['confirmPassword'],
  });

/* ============================================
   Password Management Schemas
   ============================================ */

export const passwordResetSchema = z.object({
  email: emailSchema,
});

export const passwordRestoreSchema = z
  .object({
    newPassword: passwordSchema,
    confirmPassword: z.string().min(1, 'Please confirm your password'),
  })
  .refine((data) => data.newPassword === data.confirmPassword, {
    message: 'Passwords do not match',
    path: ['confirmPassword'],
  });

export const passwordChangeSchema = z
  .object({
    currentPassword: z.string().min(1, 'Current password is required'),
    newPassword: passwordSchema,
    confirmPassword: z.string().min(1, 'Please confirm your password'),
  })
  .refine((data) => data.newPassword === data.confirmPassword, {
    message: 'Passwords do not match',
    path: ['confirmPassword'],
  })
  .refine((data) => data.currentPassword !== data.newPassword, {
    message: 'New password must be different from current password',
    path: ['newPassword'],
  });

/* ============================================
   Inferred TypeScript Types from Zod Schemas
   ============================================ */

export type EmailPasswordLoginForm = z.infer<typeof emailPasswordLoginSchema>;
export type EmailOTPLoginForm = z.infer<typeof emailOTPLoginSchema>;
export type PhoneOTPLoginForm = z.infer<typeof phoneOTPLoginSchema>;
export type OTPVerificationForm = z.infer<typeof otpVerificationSchema>;
export type TwoFactorForm = z.infer<typeof twoFactorSchema>;
export type MFAForm = z.infer<typeof mfaSchema>;

export type PassengerSignupForm = z.infer<typeof passengerSignupSchema>;
export type StakeholderSignupForm = z.infer<typeof stakeholderSignupSchema>;

export type PasswordResetForm = z.infer<typeof passwordResetSchema>;
export type PasswordRestoreForm = z.infer<typeof passwordRestoreSchema>;
export type PasswordChangeForm = z.infer<typeof passwordChangeSchema>;

/* ============================================
   Generic Form Types
   ============================================ */

export interface FormFieldError {
  field: string;
  message: string;
}

export interface FormState<T> {
  data: Partial<T>;
  errors: Record<string, string>;
  touched: Record<string, boolean>;
  isSubmitting: boolean;
  isValid: boolean;
}

export interface FormHandlers<T> {
  handleChange: (field: keyof T, value: unknown) => void;
  handleBlur: (field: keyof T) => void;
  handleSubmit: (e: React.FormEvent) => Promise<void>;
  reset: () => void;
  setFieldError: (field: keyof T, error: string) => void;
  clearFieldError: (field: keyof T) => void;
}
