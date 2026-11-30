// Provides consistent styling for the primary title shown on application pages.
import type { ComponentProps } from 'react';

import { cn } from '../../lib/utils';
import './flight-typography.css';

type PageTitleProps = ComponentProps<'h1'> & {
  variant?: 'default' | 'flight';
};

export function PageTitle({
  className,
  variant = 'default',
  ...props
}: PageTitleProps) {
  return (
    <h1
      className={cn(
        variant === 'flight'
          ? 'font-flight-display text-4xl font-bold tracking-wide text-[#a0a4ab] sm:text-5xl'
          : 'text-xl font-semibold sm:text-2xl',
        className,
      )}
      {...props}
    />
  );
}
