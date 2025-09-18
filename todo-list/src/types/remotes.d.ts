declare module 'ui_components/Button' {
  import { ComponentType } from 'react';
  
  interface ButtonProps {
    children: React.ReactNode;
    variant?: 'primary' | 'secondary' | 'outline';
    size?: 'sm' | 'md' | 'lg';
    type?: 'button' | 'submit' | 'reset';
    onClick?: () => void;
    disabled?: boolean;
    className?: string;
  }
  
  const Button: ComponentType<ButtonProps>;
  export default Button;
}

declare module 'ui_components/Card' {
  import { ComponentType } from 'react';
  
  interface CardProps {
    children: React.ReactNode;
    title?: string;
    className?: string;
  }
  
  const Card: ComponentType<CardProps>;
  export default Card;
}

declare module 'ui_components/Input' {
  import { ComponentType } from 'react';
  
  interface InputProps {
    value: string;
    onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
    placeholder?: string;
    label?: string;
    type?: string;
    className?: string;
  }
  
  const Input: ComponentType<InputProps>;
  export default Input;
}