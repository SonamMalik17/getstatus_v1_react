/**
 * Central Type Exports - 2025 Standard
 * Single source of truth for all type definitions
 */

// API Types
export * from './api';

// Redux Types
export * from './redux';

// Form Types
export * from './forms';

// Component Types
export * from './components';

// Re-export commonly used React types for convenience
export type {
  FC,
  ReactNode,
  ReactElement,
  PropsWithChildren,
  CSSProperties,
  MouseEvent,
  ChangeEvent,
  FormEvent,
  KeyboardEvent,
  FocusEvent,
} from 'react';
