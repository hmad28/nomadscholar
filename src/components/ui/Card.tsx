import type { HTMLAttributes } from 'react';
import type { Category } from '../../types';

export type CardPadding = 'none' | 'sm' | 'md' | 'lg';
export type CardAccent = Category | 'navy' | 'none';

export interface CardProps extends HTMLAttributes<HTMLElement> {
  as?: 'div' | 'article' | 'section';
  padding?: CardPadding;
  accent?: CardAccent;
}

const PADDING_CLASSES: Record<CardPadding, string> = {
  none: '',
  sm: 'p-4',
  md: 'p-5 sm:p-6',
  lg: 'p-6 sm:p-8',
};

const ACCENT_CLASSES: Record<CardAccent, string> = {
  none: '',
  navy: 'border-t-4 border-t-navy',
  technology: 'border-t-4 border-t-sky',
  language: 'border-t-4 border-t-teal',
  leadership: 'border-t-4 border-t-amber',
};

export function Card({
  as: Component = 'div',
  padding = 'md',
  accent = 'none',
  className = '',
  children,
  ...rest
}: CardProps) {
  return (
    <Component
      className={[
        'rounded-card border border-line bg-surface shadow-card',
        PADDING_CLASSES[padding],
        ACCENT_CLASSES[accent],
        className,
      ]
        .filter(Boolean)
        .join(' ')}
      {...rest}
    >
      {children}
    </Component>
  );
}
