import { CheckCircle2, FileText } from 'lucide-react';
import { checklist } from '../../data/checklist';
import { useApp } from '../../hooks/useApp';
import { Badge, Card, ProgressBar } from '../ui';

export function GlobalChecklist() {
  const { state, toggleChecklist, t, L } = useApp();
  const completedSet = new Set(state.completedChecklistIds);
  const doneCount = checklist.filter((item) => completedSet.has(item.id)).length;
  const totalCount = checklist.length;

  return (
    <Card as="section" accent="language">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="flex items-start gap-3">
          <span
            aria-hidden="true"
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-control bg-teal-light text-teal-ink"
          >
            <FileText className="h-5 w-5" />
          </span>
          <div>
            <h2 className="font-heading text-lg font-bold text-ink sm:text-xl">
              {t('dossier.checklist')}
            </h2>
            <p className="mt-0.5 text-sm text-ink-muted">
              {L({
                id: 'Menyumbang 30% skor kesiapan untuk setiap peluang.',
                en: 'Contributes 30% of the readiness score for every opportunity.',
              })}
            </p>
          </div>
        </div>

        <Badge tone="teal" mono>
          {doneCount}/{totalCount}
        </Badge>
      </div>

      <div className="mt-4">
        <ProgressBar
          value={doneCount}
          max={totalCount > 0 ? totalCount : 1}
          tone="teal"
          size="sm"
          label={t('dossier.checklist')}
          showValue
        />
      </div>

      <ul className="mt-4 space-y-2.5">
        {checklist.map((item) => {
          const checked = completedSet.has(item.id);
          const inputId = `global-checklist-${item.id}`;

          return (
            <li key={item.id}>
              <label
                htmlFor={inputId}
                className={[
                  'flex min-h-11 cursor-pointer items-start gap-3 rounded-control border px-3.5 py-3 transition-colors motion-reduce:transition-none',
                  'focus-within:outline focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-sky',
                  checked
                    ? 'border-teal-border bg-teal-light text-ink'
                    : 'border-line bg-paper text-ink hover:border-navy/40 hover:bg-surface-muted',
                ].join(' ')}
              >
                <input
                  id={inputId}
                  type="checkbox"
                  checked={checked}
                  onChange={() => toggleChecklist(item.id)}
                  className="mt-0.5 h-5 w-5 shrink-0 cursor-pointer accent-teal"
                />
                <span className="flex-1 text-sm leading-snug">
                  <span className={checked ? 'font-medium text-ink' : 'text-ink'}>
                    {L(item.label)}
                  </span>
                </span>
                {checked ? (
                  <span className="inline-flex shrink-0 items-center gap-1 text-xs font-semibold text-teal-ink">
                    <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                    <span className="sr-only">
                      {L({ id: 'Selesai', en: 'Completed' })}
                    </span>
                  </span>
                ) : null}
              </label>
            </li>
          );
        })}
      </ul>
    </Card>
  );
}
