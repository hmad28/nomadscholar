import { useEffect, useState } from 'react';
import {
  CheckCircle2,
  Compass,
  Cpu,
  Languages,
  Lock,
} from 'lucide-react';
import { useApp } from '../../hooks/useApp';
import type { ActionTrack, Category, CountryCode } from '../../types';
import { formatDate } from '../../utils/format';

export interface VisaStampProps {
  track: ActionTrack;
  countryCode?: CountryCode;
  unlocked?: boolean;
  completedAt?: string;
  animateClaim?: boolean;
  size?: 'sm' | 'md';
}

const CATEGORY_STYLES: Record<
  Category,
  {
    outerClass: string;
    innerClass: string;
    Icon: typeof Cpu;
  }
> = {
  technology: {
    outerClass: 'border-sky bg-sky-light text-sky-dark',
    innerClass: 'border-sky-border',
    Icon: Cpu,
  },
  language: {
    outerClass: 'border-teal bg-teal-light text-teal-ink',
    innerClass: 'border-teal-border',
    Icon: Languages,
  },
  leadership: {
    outerClass: 'border-amber bg-amber-light text-amber-ink',
    innerClass: 'border-amber-border',
    Icon: Compass,
  },
};

export function getStampTilt(trackId: string): number {
  let hash = 0;
  for (let i = 0; i < trackId.length; i += 1) {
    hash = (hash * 31 + trackId.charCodeAt(i)) % 10007;
  }
  const angle = (hash % 13) - 6;
  return angle === 0 ? 3 : angle;
}

function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
    return false;
  }
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export function VisaStamp({
  track,
  countryCode,
  unlocked = false,
  completedAt,
  animateClaim = false,
  size = 'md',
}: VisaStampProps) {
  const { state, L } = useApp();
  const tilt = getStampTilt(track.id);
  const categoryStyle = CATEGORY_STYLES[track.category];
  const CategoryIcon = categoryStyle.Icon;

  const [isScalingIn, setIsScalingIn] = useState<boolean>(
    () => Boolean(animateClaim && unlocked && !prefersReducedMotion()),
  );

  useEffect(() => {
    if (!animateClaim || !unlocked || prefersReducedMotion()) {
      setIsScalingIn(false);
      return undefined;
    }

    setIsScalingIn(true);
    const frameId = window.requestAnimationFrame(() => {
      setIsScalingIn(false);
    });

    return () => {
      window.cancelAnimationFrame(frameId);
    };
  }, [animateClaim, unlocked]);

  const sizeClass =
    size === 'sm' ? 'h-24 w-24 p-1.5' : 'h-28 w-28 p-2 sm:h-32 sm:w-32';
  const innerPaddingClass = size === 'sm' ? 'p-1.5' : 'p-2';

  const statusText = unlocked
    ? L({ id: 'Selesai', en: 'Claimed' })
    : L({ id: 'Terkunci', en: 'Locked' });

  const formattedDate =
    unlocked && completedAt ? formatDate(completedAt, state.language) : null;

  return (
    <div
      data-testid={`visa-stamp-${track.id}`}
      data-tilt={tilt}
      data-unlocked={unlocked ? 'true' : 'false'}
      className={[
        'inline-flex select-none items-center justify-center',
        'transition-transform duration-500 ease-out',
        'motion-reduce:animate-none motion-reduce:transform-none motion-reduce:transition-none',
        isScalingIn ? 'scale-[2.2] opacity-80' : 'scale-100 opacity-100',
      ].join(' ')}
    >
      <div
        style={{ transform: `rotate(${tilt}deg)` }}
        className={[
          'flex shrink-0 items-center justify-center rounded-full border-2',
          sizeClass,
          unlocked
            ? `${categoryStyle.outerClass} shadow-card`
            : 'border-dashed border-slate-400 bg-surface-muted text-ink-muted',
        ].join(' ')}
      >
        <div
          className={[
            'flex h-full w-full flex-col items-center justify-center gap-0.5 rounded-full border border-dashed text-center',
            innerPaddingClass,
            unlocked ? categoryStyle.innerClass : 'border-slate-300',
          ].join(' ')}
        >
          <span className="inline-flex items-center gap-1" aria-hidden="true">
            {unlocked ? (
              <>
                <CategoryIcon className="h-3.5 w-3.5 shrink-0" />
                <CheckCircle2 className="h-3 w-3 shrink-0" />
              </>
            ) : (
              <Lock className="h-3.5 w-3.5 shrink-0" />
            )}
          </span>

          {countryCode ? (
            <span className="font-mono text-[10px] font-semibold uppercase tracking-widest leading-none">
              {countryCode}
            </span>
          ) : null}

          <span className="font-mono text-xs font-bold uppercase tracking-wider leading-tight">
            {track.stampLabel}
          </span>

          <span className="text-[10px] font-semibold leading-tight">
            {statusText}
          </span>

          {formattedDate && formattedDate !== '-' ? (
            <span className="font-mono text-[9px] leading-none opacity-85">
              {formattedDate}
            </span>
          ) : null}
        </div>
      </div>
    </div>
  );
}
