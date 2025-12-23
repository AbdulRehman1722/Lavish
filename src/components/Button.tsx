import { ReactNode } from 'react';

interface ButtonProps {
  variant: 'primary' | 'secondary';
  onClick?: () => void;
  href?: string;
  children: ReactNode;
  className?: string;
}

export function Button({
  variant,
  onClick,
  href,
  children,
  className = '',
}: ButtonProps) {
  const baseClasses =
    variant === 'primary' ? 'btn-primary' : 'btn-secondary';

  if (href) {
    return (
      <a
        href={href}
        className={`inline-block ${baseClasses} ${className}`}
      >
        {children}
      </a>
    );
  }

  return (
    <button onClick={onClick} className={`${baseClasses} ${className}`}>
      {children}
    </button>
  );
}
