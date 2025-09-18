// Global type declarations for Module Federation UI Components

// SVG file declarations
declare module '*.svg' {
  const content: string;
  export default content;
}

declare module 'ui_components/Button' {
  import { ComponentType, ButtonHTMLAttributes } from 'react';
  interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: 'primary' | 'secondary' | 'success' | 'warning' | 'error';
    size?: 'sm' | 'md' | 'lg';
    loading?: boolean;
  }
  const Button: ComponentType<ButtonProps>;
  export default Button;
}

declare module 'ui_components/Input' {
  import { ComponentType, InputHTMLAttributes } from 'react';
  interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
    variant?: 'default' | 'error' | 'success';
    size?: 'sm' | 'md' | 'lg';
    label?: string;
    helperText?: string;
    error?: string;
  }
  const Input: ComponentType<InputProps>;
  export default Input;
}

declare module 'ui_components/Card' {
  import { ComponentType, HTMLAttributes, ReactNode } from 'react';
  interface CardProps extends HTMLAttributes<HTMLDivElement> {
    variant?: 'default' | 'elevated' | 'outlined';
    padding?: 'none' | 'sm' | 'md' | 'lg';
    header?: ReactNode;
    footer?: ReactNode;
    title?: string;
  }
  const Card: ComponentType<CardProps>;
  export default Card;
}

declare module 'ui_components/tokens' {
  export * from 'ui_components/dist/tokens';
}