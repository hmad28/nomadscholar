export type ReadinessRingSize = 'sm' | 'md' | 'lg';
export type ReadinessRingTone = 'navy' | 'sky' | 'teal' | 'amber';

export interface ReadinessRingProps {
  score: number;
  label: string;
  subtitle?: string;
  size?: ReadinessRingSize;
  tone?: ReadinessRingTone;
}

const SIZE_CLASSES: Record<ReadinessRingSize, { wrapper: string; value: string }> = {
  sm: { wrapper: 'h-20 w-20', value: 'text-base' },
  md: { wrapper: 'h-24 w-24', value: 'text-lg' },
  lg: { wrapper: 'h-32 w-32', value: 'text-2xl' },
};

const TONE_CLASSES: Record<ReadinessRingTone, string> = {
  navy: 'text-navy',
  sky: 'text-sky',
  teal: 'text-teal',
  amber: 'text-amber',
};

const VIEWBOX_SIZE = 120;
const RADIUS = 48;
const STROKE_WIDTH = 10;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

export function ReadinessRing({
  score,
  label,
  subtitle,
  size = 'md',
  tone = 'teal',
}: ReadinessRingProps) {
  const safeScore = Number.isFinite(score)
    ? Math.min(100, Math.max(0, Math.round(score)))
    : 0;
  const strokeDashoffset = CIRCUMFERENCE * (1 - safeScore / 100);
  const sizeStyle = SIZE_CLASSES[size];

  return (
    <div className="flex flex-col items-center gap-2 text-center">
      <div
        role="progressbar"
        aria-label={label}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={safeScore}
        className={['relative inline-flex items-center justify-center', sizeStyle.wrapper].join(' ')}
      >
        <svg
          viewBox={`0 0 ${VIEWBOX_SIZE} ${VIEWBOX_SIZE}`}
          className="h-full w-full -rotate-90"
          aria-hidden="true"
        >
          <circle
            cx={VIEWBOX_SIZE / 2}
            cy={VIEWBOX_SIZE / 2}
            r={RADIUS}
            fill="none"
            stroke="currentColor"
            strokeWidth={STROKE_WIDTH}
            className="text-line"
          />
          <circle
            cx={VIEWBOX_SIZE / 2}
            cy={VIEWBOX_SIZE / 2}
            r={RADIUS}
            fill="none"
            stroke="currentColor"
            strokeWidth={STROKE_WIDTH}
            strokeLinecap="round"
            strokeDasharray={CIRCUMFERENCE}
            strokeDashoffset={strokeDashoffset}
            className={[
              'transition-[stroke-dashoffset] duration-300 ease-out motion-reduce:transition-none',
              TONE_CLASSES[tone],
            ].join(' ')}
          />
        </svg>

        <span
          className={[
            'absolute font-mono font-bold text-ink',
            sizeStyle.value,
          ].join(' ')}
        >
          {safeScore}%
        </span>
      </div>

      <div className="space-y-0.5">
        <p className="text-sm font-semibold text-ink">{label}</p>
        {subtitle ? (
          <p className="text-xs leading-snug text-ink-muted">{subtitle}</p>
        ) : null}
      </div>
    </div>
  );
}
