import { HTMLAttributes, ReactNode, forwardRef } from 'react';
import { cn } from '@/lib/utils';

interface SectionProps extends HTMLAttributes<HTMLElement> {
  title?: string;
  subtitle?: string;
  children: ReactNode;
}

const Section = forwardRef<HTMLElement, SectionProps>(
  ({ title, subtitle, children, className, ...props }, ref) => {
    return (
      <section
        ref={ref}
        className={cn('py-10 sm:py-12 lg:py-16', className)}
        {...props}
      >
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          {(title || subtitle) && (
            <div className="mb-8 sm:mb-10 lg:mb-12">
              {title && (
                <h2 className="text-2xl sm:text-3xl lg:text-4xl xl:text-5xl 2xl:text-6xl font-bold text-white mb-2 lg:mb-3">
                  {title}
                </h2>
              )}
              {subtitle && (
                <p className="text-sm sm:text-base lg:text-lg xl:text-xl 2xl:text-2xl text-[#a0a0d0] max-w-3xl">
                  {subtitle}
                </p>
              )}
            </div>
          )}
          {children}
        </div>
      </section>
    );
  }
);

Section.displayName = 'Section';

export default Section;
