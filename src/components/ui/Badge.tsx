import type { HTMLAttributes, ReactNode } from 'react';
import type { Category } from '../../types';

export type BadgeTone = 'neutral' | 'navy' | 'sky' | 'teal' | 'amber';

export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  category?: Category;
  tone?: BadgeTone;
  mono?: boolean;
  icon?: ReactNode;
}

const CATEGORY_TO_TONE: Record<Category, BadgeTone> = {
  technology: 'sky',
  language: 'teal',
  leadership: 'amber',
};

const TONE_CLASSES: Record<BadgeTone, string> = {
  sky: 'bg-sky-light text-sky-dark border-sky-border',
  teal: 'bg-teal-light text-teal-ink border-teal-border',
  amber: 'bg-amber-light text-amber-ink border-amber-border',
  navy: 'bg-navy text-white border-navy',
  neutral: 'bg-surface-muted text-ink-muted border-line',
};

export function Badge({
  category,
  tone,
  mono = false,
  icon,
  className = '',
  children,
  ...rest
}: BadgeProps) {
  const resolvedTone: BadgeTone = category
    ? CATEGORY_TO_TONE[category]
    : (tone ?? 'neutral');

  return (
    <span
      className={[
        'inline-flex items-center gap-1.5 rounded-pill border px-2.5 py-1 text-xs font-semibold leading-none',
        mono ? 'font-mono' : 'font-sans',
        TONE_CLASSES[resolvedTone],
        className,
      ]
        .filter(Boolean)
        .join(' ')}
      {...rest}
    >
      {icon ? (
        <span className="inline-flex shrink-0" aria-hidden="true">
          {icon}
        </span>
      ) : null}
      {children}
    </span>
  );
}
