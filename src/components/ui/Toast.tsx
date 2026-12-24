import { useEffect, useRef } from 'react';
import { CheckCircle2, Info, TriangleAlert, X } from 'lucide-react';

export type ToastTone = 'info' | 'success' | 'warning';

export interface ToastProps {
  message: string | null;
  tone?: ToastTone;
  xpDelta?: number;
  onDismiss?: () => void;
  autoHideMs?: number;
  dismissLabel?: string;
}

const TONE_ICON_CLASSES: Record<ToastTone, string> = {
  info: 'text-sky-border',
  success: 'text-teal-border',
  warning: 'text-amber-bright',
};

export function Toast({
  message,
  tone = 'info',
  xpDelta,
  onDismiss,
  autoHideMs = 4500,
  dismissLabel = 'Tutup notifikasi',
}: ToastProps) {
  const onDismissRef = useRef(onDismiss);

  useEffect(() => {
    onDismissRef.current = onDismiss;
  }, [onDismiss]);

  useEffect(() => {
    if (!message || autoHideMs <= 0) {
      return undefined;
    }
    const timerId = window.setTimeout(() => {
      onDismissRef.current?.();
    }, autoHideMs);
    return () => window.clearTimeout(timerId);
  }, [message, autoHideMs]);

  const Icon =
    tone === 'success'
      ? CheckCircle2
      : tone === 'warning'
        ? TriangleAlert
        : Info;

  return (
    <div
      role="status"
      aria-live="polite"
      aria-atomic="true"
      className="pointer-events-none fixed inset-x-0 bottom-4 z-50 flex justify-center px-4 sm:justify-end sm:px-6"
    >
      {message ? (
        <div className="pointer-events-auto flex w-full max-w-md items-center gap-3 rounded-card border border-navy-light bg-navy px-4 py-3 text-white shadow-elevated">
          <Icon
            className={['h-5 w-5 shrink-0', TONE_ICON_CLASSES[tone]].join(' ')}
            aria-hidden="true"
          />
          <p className="flex-1 text-sm font-medium leading-snug">{message}</p>
          {typeof xpDelta === 'number' && xpDelta > 0 ? (
            <span className="shrink-0 rounded-pill bg-amber-bright px-2.5 py-1 font-mono text-xs font-semibold text-navy-dark">
              +{xpDelta} XP
            </span>
          ) : null}
          {onDismiss ? (
            <button
              type="button"
              onClick={onDismiss}
              aria-label={dismissLabel}
              className="inline-flex min-h-11 min-w-11 shrink-0 items-center justify-center rounded-control text-slate-200 transition-colors hover:bg-navy-light hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-bright"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}
