import { forwardRef } from 'react';
import { ButtonProps } from '../types/components';

const Button = forwardRef<HTMLButtonElement, ButtonProps>((
  {
    variant = 'primary',
    size = 'md',
    disabled = false,
    loading = false,
    fullWidth = false,
    className = '',
    children,
    ...props
  },
  ref
) => {
  // Base styles
  const baseStyles = `
    inline-flex items-center justify-center
    font-medium transition-all duration-200
    focus:outline-none focus:ring-2 focus:ring-offset-2
    disabled:opacity-50 disabled:cursor-not-allowed
    ${fullWidth ? 'w-full' : ''}
  `;

  // Size variants
  const sizeStyles = {
    sm: `px-3 py-1.5 text-sm rounded-sm`,
    md: `px-4 py-2 text-base rounded-base`,
    lg: `px-6 py-3 text-lg rounded-md`
  };

  // Color variants
  const variantStyles = {
    primary: `
      bg-primary-500 hover:bg-primary-600 active:bg-primary-700
      text-neutral-white border border-transparent
      focus:ring-primary-500
    `,
    secondary: `
      bg-secondary-500 hover:bg-secondary-600 active:bg-secondary-700
      text-neutral-white border border-transparent
      focus:ring-secondary-500
    `,
    success: `
      bg-success-500 hover:bg-success-600 active:bg-success-700
      text-neutral-white border border-transparent
      focus:ring-success-500
    `,
    warning: `
      bg-warning-500 hover:bg-warning-600 active:bg-warning-700
      text-neutral-white border border-transparent
      focus:ring-warning-500
    `,
    error: `
      bg-error-500 hover:bg-error-600 active:bg-error-700
      text-neutral-white border border-transparent
      focus:ring-error-500
    `
  };

  const combinedClassName = `
    ${baseStyles}
    ${sizeStyles[size]}
    ${variantStyles[variant]}
    ${className}
  `.replace(/\s+/g, ' ').trim();

  return (
    <button
      ref={ref}
      className={combinedClassName}
      disabled={disabled || loading}
      {...props}
    >
      {loading && (
        <svg
          className="animate-spin -ml-1 mr-2 h-4 w-4"
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
        >
          <circle
            className="opacity-25"
            cx="12"
            cy="12"
            r="10"
            stroke="currentColor"
            strokeWidth="4"
          />
          <path
            className="opacity-75"
            fill="currentColor"
            d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
          />
        </svg>
      )}
      {children}
    </button>
  );
});

Button.displayName = 'Button';

export default Button;
export type { ButtonProps };