import { useId } from 'react';
import type { Category } from '../../types';

export type ProgressTone = 'navy' | 'sky' | 'teal' | 'amber';

export interface ProgressBarProps {
  value: number;
  max?: number;
  label: string;
  showLabel?: boolean;
  showValue?: boolean;
  category?: Category;
  tone?: ProgressTone;
  size?: 'sm' | 'md';
  className?: string;
}

const CATEGORY_TO_TONE: Record<Category, ProgressTone> = {
  technology: 'sky',
  language: 'teal',
  leadership: 'amber',
};

const FILL_CLASSES: Record<ProgressTone, string> = {
  navy: 'bg-navy',
  sky: 'bg-sky',
  teal: 'bg-teal',
  amber: 'bg-amber',
};

export function ProgressBar({
  value,
  max = 100,
  label,
  showLabel = false,
  showValue = false,
  category,
  tone,
  size = 'md',
  className = '',
}: ProgressBarProps) {
  const labelId = useId();
  const safeMax = Number.isFinite(max) && max > 0 ? max : 100;
  const rawValue = Number.isFinite(value) ? value : 0;
  const clampedValue = Math.min(Math.max(rawValue, 0), safeMax);
  const percentage = Math.round((clampedValue / safeMax) * 100);
  const resolvedTone: ProgressTone = category
    ? CATEGORY_TO_TONE[category]
    : (tone ?? 'navy');

  return (
    <div className={['w-full', className].filter(Boolean).join(' ')}>
      {showLabel || showValue ? (
        <div className="mb-1.5 flex items-center justify-between gap-2 text-sm">
          {showLabel ? (
            <span id={labelId} className="font-medium text-ink">
              {label}
            </span>
          ) : (
            <span className="sr-only" id={labelId}>
              {label}
            </span>
          )}
          {showValue ? (
            <span className="font-mono text-xs font-semibold text-ink-muted">
              {percentage}%
            </span>
          ) : null}
        </div>
      ) : null}

      <div
        role="progressbar"
        aria-label={showLabel || showValue ? undefined : label}
        aria-labelledby={showLabel || showValue ? labelId : undefined}
        aria-valuemin={0}
        aria-valuemax={safeMax}
        aria-valuenow={Math.round(clampedValue)}
        className={[
          'w-full overflow-hidden rounded-pill bg-surface-muted border border-line/80',
          size === 'sm' ? 'h-2' : 'h-2.5',
        ].join(' ')}
      >
        <div
          className={[
            'h-full rounded-pill transition-[width] duration-300 ease-out motion-reduce:transition-none',
            FILL_CLASSES[resolvedTone],
          ].join(' ')}
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  );
}
