// Global type definitions for the TESTEST application

// API Response types
export interface ApiResponse<T = any> {
  data: T;
  message: string;
  status: 'success' | 'error';
}

// User types
export interface User {
  id: string;
  email: string;
  name: string;
  createdAt: string;
  updatedAt: string;
}

// Common utility types
export type Optional<T, K extends keyof T> = Pick<Partial<T>, K> & Omit<T, K>;

export type Nullable<T> = T | null;

export type LoadingState = 'idle' | 'loading' | 'success' | 'error';

// Component prop types
export interface ComponentWithChildren {
  children: React.ReactNode;
}

export interface ComponentWithClassName {
  className?: string;
}

// Form types
export interface FormFieldError {
  message: string;
  type: string;
}

export interface FormState {
  isSubmitting: boolean;
  errors: Record<string, FormFieldError>;
}