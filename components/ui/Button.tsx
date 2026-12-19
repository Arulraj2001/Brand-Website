import React from 'react';
import Link from 'next/link';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost' | 'featured';
  size?: 'sm' | 'md' | 'lg';
  href?: string;
  prefetch?: boolean;
  className?: string;
  children: React.ReactNode;
}

export default function Button({
  variant = 'primary',
  size = 'md',
  href,
  prefetch,
  className = '',
  children,
  ...props
}: ButtonProps) {
  const baseStyles =
    'inline-flex items-center justify-center font-semibold tracking-tight rounded-[8px] transition-all duration-200 ease-out focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-purple)] disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer active:translate-y-[-1px] select-none';

  const sizeStyles = {
    sm: 'text-xs px-3.5 py-2 gap-1.5 min-h-[36px]',
    md: 'text-sm px-5 py-3 gap-2 min-h-[44px]',
    lg: 'text-base px-6 py-3.5 gap-2.5 min-h-[48px]',
  };

  const variantStyles = {
    primary:
      'bg-[var(--accent-purple)] text-[#FFFFFF] border-[1.5px] border-[var(--border-strong)] shadow-[3px_3px_0px_var(--border-strong)] hover:brightness-95 hover:-translate-y-0.5 hover:shadow-[4px_4px_0px_var(--border-strong)]',
    secondary:
      'bg-[var(--surface-card)] text-[var(--ink-primary)] border-[1.5px] border-[var(--ink-muted)] hover:border-[var(--border-strong)] hover:bg-[var(--surface-subtle)] hover:-translate-y-0.5',
    ghost:
      'text-[var(--ink-secondary)] border border-transparent hover:text-[var(--ink-primary)] hover:bg-[var(--surface-subtle)]',
    featured:
      'bg-[var(--ink-primary)] text-[var(--surface-primary)] border-[1.5px] border-[var(--ink-primary)] shadow-[3px_3px_0px_var(--accent-amber)] hover:opacity-90 hover:-translate-y-0.5',
  };

  const combinedClasses = `${baseStyles} ${sizeStyles[size]} ${variantStyles[variant]} ${className}`;

  if (href) {
    return (
      <Link href={href} prefetch={prefetch} className={combinedClasses}>
        {children}
      </Link>
    );
  }

  return (
    <button className={combinedClasses} {...props}>
      {children}
    </button>
  );
}
