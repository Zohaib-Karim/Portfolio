import type { HTMLAttributes, ReactNode } from 'react';
import { cn } from '@/lib/utils';

interface SpotlightCardProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
}

export function SpotlightCard({
  children,
  className,
  ...props
}: SpotlightCardProps) {
  return (
    <div
      className={cn(
        'relative rounded-lg border border-[var(--border-glass)] bg-[var(--bg-surface)] transition-colors hover:border-[var(--border-glass-hover)]',
        className,
      )}
      {...props}
    >
      {children}
    </div>
  );
}
