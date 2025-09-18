import { ReactNode, ButtonHTMLAttributes, InputHTMLAttributes } from 'react';

// Design token types
export type ColorToken = string;
export type SpacingToken = string;
export type BorderRadiusToken = string;
export type ShadowToken = string;

// Base component props
export interface BaseComponentProps {
  className?: string;
  children?: ReactNode;
}

// Button component props
export interface ButtonProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'size'>, BaseComponentProps {
  variant?: 'primary' | 'secondary' | 'success' | 'warning' | 'error';
  size?: 'sm' | 'md' | 'lg';
  disabled?: boolean;
  loading?: boolean;
  fullWidth?: boolean;
}

// Input component props
export interface InputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'size'>, BaseComponentProps {
  label?: string;
  error?: string;
  helperText?: string;
  size?: 'sm' | 'md' | 'lg';
  variant?: 'default' | 'error' | 'success';
  fullWidth?: boolean;
}

// Card component props
export interface CardProps extends BaseComponentProps {
  variant?: 'default' | 'elevated' | 'outlined';
  padding?: 'none' | 'sm' | 'md' | 'lg';
  header?: ReactNode;
  footer?: ReactNode;
}

// Design token utility types
export interface DesignTokens {
  colors: {
    primary: ColorToken;
    secondary: ColorToken;
    success: ColorToken;
    warning: ColorToken;
    error: ColorToken;
    neutral: ColorToken;
  };
  spacing: {
    xs: SpacingToken;
    sm: SpacingToken;
    md: SpacingToken;
    lg: SpacingToken;
    xl: SpacingToken;
  };
  borderRadius: {
    none: BorderRadiusToken;
    sm: BorderRadiusToken;
    md: BorderRadiusToken;
    lg: BorderRadiusToken;
    full: BorderRadiusToken;
  };
  shadows: {
    none: ShadowToken;
    sm: ShadowToken;
    md: ShadowToken;
    lg: ShadowToken;
    focus: ShadowToken;
  };
}

// Component size variants
export type ComponentSize = 'sm' | 'md' | 'lg';
export type ComponentVariant = 'primary' | 'secondary' | 'success' | 'warning' | 'error' | 'default';

// Theme context types
export interface ThemeContextValue {
  tokens: DesignTokens;
  isDarkMode: boolean;
  toggleDarkMode: () => void;
}