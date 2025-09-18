import { forwardRef } from 'react';
import { InputProps } from '../types/components';

const Input = forwardRef<HTMLInputElement, InputProps>((
  {
    label,
    error,
    helperText,
    size = 'md',
    variant = 'default',
    fullWidth = false,
    className = '',
    ...props
  },
  ref
) => {
  const inputId = props.id || `input-${Math.random().toString(36).substr(2, 9)}`;
  const hasError = Boolean(error);
  const actualVariant = hasError ? 'error' : variant;

  // Base styles
  const baseStyles = `
    block border transition-colors duration-200
    focus:outline-none focus:ring-2 focus:ring-offset-1
    disabled:opacity-50 disabled:cursor-not-allowed
    disabled:bg-neutral-50
    ${fullWidth ? 'w-full' : ''}
  `;

  // Size variants
  const sizeStyles = {
    sm: 'px-3 py-1.5 text-sm rounded-sm',
    md: 'px-4 py-2 text-base rounded-base',
    lg: 'px-4 py-3 text-lg rounded-md'
  };

  // Variant styles
  const variantStyles = {
    default: `
      border-neutral-300 bg-neutral-white text-neutral-900
      hover:border-neutral-400
      focus:border-primary-500 focus:ring-primary-500
    `,
    error: `
      border-error-300 bg-neutral-white text-neutral-900
      hover:border-error-400
      focus:border-error-500 focus:ring-error-500
    `,
    success: `
      border-success-300 bg-neutral-white text-neutral-900
      hover:border-success-400
      focus:border-success-500 focus:ring-success-500
    `
  };

  const inputClassName = `
    ${baseStyles}
    ${sizeStyles[size]}
    ${variantStyles[actualVariant]}
    ${className}
  `.replace(/\s+/g, ' ').trim();

  const labelClassName = `
    block text-sm font-medium mb-1
    ${hasError ? 'text-error-700' : 'text-neutral-700'}
  `.replace(/\s+/g, ' ').trim();

  const helperTextClassName = `
    mt-1 text-sm
    ${hasError ? 'text-error-600' : 'text-neutral-500'}
  `.replace(/\s+/g, ' ').trim();

  return (
    <div className={fullWidth ? 'w-full' : ''}>
      {label && (
        <label htmlFor={inputId} className={labelClassName}>
          {label}
        </label>
      )}
      <input
        ref={ref}
        id={inputId}
        className={inputClassName}
        {...props}
      />
      {(error || helperText) && (
        <p className={helperTextClassName}>
          {error || helperText}
        </p>
      )}
    </div>
  );
});

Input.displayName = 'Input';

export default Input;
export type { InputProps };