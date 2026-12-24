import * as React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/utils';

const badgeVariants = cva(
  'inline-flex items-center rounded-full border font-mono font-medium transition-colors',
  {
    variants: {
      variant: {
        primary:
          'bg-[#22d3ee]/10 border-[#22d3ee]/30 text-[var(--accent-primary-text)]',
        secondary:
          'bg-[#8b5cf6]/10 border-[#8b5cf6]/30 text-[var(--accent-secondary-text)]',
        tertiary:
          'bg-amber-500/15 border-amber-500/35 text-[var(--accent-tertiary)]',
        neutral:
          'bg-[var(--bg-surface-elevated)] border-[var(--border-glass)] text-[var(--text-muted)]',
      },
      size: {
        sm: 'px-2.5 py-0.5 text-[11px] leading-[14px] tracking-[0.04em]',
        md: 'px-3 py-1 text-[12px] leading-[16px] tracking-[0.04em]',
      },
    },
    defaultVariants: {
      variant: 'primary',
      size: 'sm',
    },
  },
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof badgeVariants> {}

export function Badge({ className, variant, size, ...props }: BadgeProps) {
  return <span className={cn(badgeVariants({ variant, size }), className)} {...props} />;
}
