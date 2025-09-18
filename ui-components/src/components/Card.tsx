import { CardProps } from '../types/components';

const Card = ({
  variant = 'default',
  padding = 'md',
  header,
  footer,
  className = '',
  children,
  ...props
}: CardProps) => {
  // Base styles
  const baseStyles = `
    bg-neutral-white overflow-hidden transition-shadow duration-200
  `;

  // Variant styles
  const variantStyles = {
    default: 'border border-neutral-200 rounded-lg',
    elevated: 'rounded-lg shadow-md hover:shadow-lg',
    outlined: 'border-2 border-neutral-300 rounded-lg hover:border-neutral-400'
  };

  // Padding variants
  const paddingStyles = {
    none: '',
    sm: 'p-4',
    md: 'p-6',
    lg: 'p-8'
  };

  const cardClassName = `
    ${baseStyles}
    ${variantStyles[variant as keyof typeof variantStyles]}
    ${className}
  `.replace(/\s+/g, ' ').trim();

  const contentClassName = `
    ${paddingStyles[padding as keyof typeof paddingStyles]}
  `.replace(/\s+/g, ' ').trim();

  const headerClassName = `
    ${padding !== 'none' ? 'px-6 py-4' : ''}
    border-b border-neutral-200 bg-neutral-50
  `.replace(/\s+/g, ' ').trim();

  const footerClassName = `
    ${padding !== 'none' ? 'px-6 py-4' : ''}
    border-t border-neutral-200 bg-neutral-50
  `.replace(/\s+/g, ' ').trim();

  return (
    <div className={cardClassName} {...props}>
      {header && (
        <div className={headerClassName}>
          {header}
        </div>
      )}
      <div className={contentClassName}>
        {children}
      </div>
      {footer && (
        <div className={footerClassName}>
          {footer}
        </div>
      )}
    </div>
  );
};

Card.displayName = 'Card';

export default Card;
export type { CardProps };