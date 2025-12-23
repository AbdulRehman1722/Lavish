import { ReactNode } from 'react';

interface SectionHeadingProps {
  children: ReactNode;
  subtitle?: ReactNode;
  centered?: boolean;
  className?: string;
  showUnderline?: boolean;
}

export function SectionHeading({
  children,
  subtitle,
  centered = true,
  className = '',
  showUnderline = true,
}: SectionHeadingProps) {
  return (
    <div
      className={`${centered ? 'text-center' : ''} ${className}`}
    >
      <h2 className="animate-fade-in-up">{children}</h2>
      {showUnderline && <div className="heading-underline mx-auto md:mx-0" />}
      {subtitle && (
        <p className="mt-6 text-xl text-gray-300 max-w-3xl mx-auto md:mx-0 font-light">
          {subtitle}
        </p>
      )}
    </div>
  );
}
