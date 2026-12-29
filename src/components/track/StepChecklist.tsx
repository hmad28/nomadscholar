import { Check } from 'lucide-react';
import { useApp } from '../../hooks/useApp';
import type { ActionTrack } from '../../types';
import { Badge, Card, ProgressBar } from '../ui';

export interface StepChecklistProps {
  track: ActionTrack;
  checkedStepIds: string[];
  isCompleted: boolean;
  onToggleStep: (stepId: string) => void;
}

export function StepChecklist({
  track,
  checkedStepIds,
  isCompleted,
  onToggleStep,
}: StepChecklistProps) {
  const { t, L } = useApp();
  const checkedSet = new Set(checkedStepIds);
  const doneCount = track.steps.filter((step) => checkedSet.has(step.id)).length;
  const totalCount = track.steps.length;

  return (
    <Card as="section" accent={track.category} className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 className="font-heading text-lg font-bold text-ink">
          {t('track.steps')}
        </h2>
        <Badge tone={doneCount === totalCount ? 'teal' : 'neutral'} mono>
          {doneCount} / {totalCount}
        </Badge>
      </div>

      <ProgressBar
        category={track.category}
        label={t('track.steps')}
        value={doneCount}
        max={totalCount > 0 ? totalCount : 1}
        showValue
      />

      <ul className="space-y-2.5">
        {track.steps.map((step, index) => {
          const isChecked = isCompleted || checkedSet.has(step.id);
          return (
            <li key={step.id}>
              <label
                className={[
                  'flex min-h-11 cursor-pointer items-start gap-3 rounded-control border p-3 transition-colors motion-reduce:transition-none focus-within:outline focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-sky',
                  isChecked
                    ? 'border-teal-border bg-teal-light/60'
                    : 'border-line bg-paper hover:border-navy/35 hover:bg-surface-muted',
                  isCompleted ? 'cursor-default' : '',
                ].join(' ')}
              >
                <input
                  type="checkbox"
                  checked={isChecked}
                  disabled={isCompleted}
                  onChange={() => onToggleStep(step.id)}
                  className="sr-only"
                />
                <span
                  aria-hidden="true"
                  className={[
                    'mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded border transition-colors motion-reduce:transition-none',
                    isChecked
                      ? 'border-teal bg-teal text-white'
                      : 'border-ink-muted/50 bg-surface text-transparent',
                  ].join(' ')}
                >
                  <Check className="h-3.5 w-3.5" strokeWidth={3} />
                </span>
                <span className="flex-1 text-sm leading-relaxed text-ink">
                  <span className="mr-2 font-mono text-xs font-semibold text-ink-muted">
                    {index + 1}.
                  </span>
                  <span className={isChecked ? 'font-medium text-ink' : ''}>
                    {L(step.text)}
                  </span>
                </span>
              </label>
            </li>
          );
        })}
      </ul>
    </Card>
  );
}
