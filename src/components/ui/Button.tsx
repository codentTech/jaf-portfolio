'use client';

import { ButtonHTMLAttributes, forwardRef, ReactElement, isValidElement } from 'react';
import Link from 'next/link';
import { cn } from '@/lib/utils';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline';
  size?: 'sm' | 'md' | 'lg';
  asChild?: boolean;
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'primary', size = 'md', children, asChild, ...props }, ref) => {
    const baseStyles = 'inline-flex items-center justify-center font-medium rounded-lg transition-all focus:outline-none disabled:opacity-50';
    
    const variants = {
      primary: 'gradient-primary text-white hover:opacity-90 shadow-lg hover:shadow-xl shadow-purple-500/50',
      secondary: 'bg-[#1a1a3e] text-white border border-[#2a2a5e] hover:bg-[#2a2a5e] hover:border-purple-500/50',
      outline: 'border-2 border-purple-500/50 text-purple-300 hover:bg-purple-500/10 hover:border-purple-400',
    };
    
    const sizes = {
      sm: 'px-4 py-2 text-label-sm',
      md: 'px-5 py-2.5 text-label',
      lg: 'px-6 py-3 text-body',
    };

    const buttonClassName = cn(baseStyles, variants[variant], sizes[size], className);

    if (asChild && isValidElement(children) && (children as ReactElement).type === Link) {
      const linkProps = (children as ReactElement).props;
      return (
        <Link
          {...linkProps}
          className={cn(buttonClassName, linkProps.className)}
        >
          {linkProps.children}
        </Link>
      );
    }

    return (
      <button
        ref={ref}
        className={buttonClassName}
        {...props}
      >
        {children}
      </button>
    );
  }
);

Button.displayName = 'Button';

export default Button;
