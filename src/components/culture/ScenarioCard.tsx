import { CheckCircle2, XCircle } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useApp } from '../../hooks/useApp';
import type { CultureScenario } from '../../types';
import { Button, Card } from '../ui';

export interface ScenarioCardProps {
  scenario: CultureScenario;
}

export function ScenarioCard({ scenario }: ScenarioCardProps) {
  const { t, L } = useApp();
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  useEffect(() => {
    setSelectedIndex(null);
  }, [scenario.id]);

  const selected =
    selectedIndex === null ? null : scenario.options[selectedIndex];

  return (
    <Card as="section" accent="language" padding="lg">
      <p className="text-sm font-semibold text-teal-dark">
        {scenario.countryCode}
      </p>
      <h3 className="mt-2 text-xl font-bold text-ink">
        {L(scenario.situation)}
      </h3>

      <fieldset className="mt-5">
        <legend className="text-sm font-semibold text-ink">
          {t('culture.chooseAnswer')}
        </legend>
        <div className="mt-3 space-y-2.5">
          {scenario.options.map((option, index) => (
            <Button
              key={option.text.id}
              type="button"
              variant={selectedIndex === index ? 'secondary' : 'ghost'}
              fullWidth
              aria-pressed={selectedIndex === index}
              onClick={() => setSelectedIndex(index)}
              className="justify-start text-left"
            >
              {L(option.text)}
            </Button>
          ))}
        </div>
      </fieldset>

      {selected ? (
        <div
          role="status"
          aria-live="polite"
          className={[
            'mt-4 flex gap-3 rounded-card border p-4',
            selected.correct
              ? 'border-teal/40 bg-teal-light'
              : 'border-amber/50 bg-amber-light',
          ].join(' ')}
        >
          {selected.correct ? (
            <CheckCircle2
              className="h-5 w-5 shrink-0 text-teal-dark"
              aria-hidden="true"
            />
          ) : (
            <XCircle
              className="h-5 w-5 shrink-0 text-amber-dark"
              aria-hidden="true"
            />
          )}
          <div>
            <p className="font-semibold text-ink">
              {t(selected.correct ? 'culture.correct' : 'culture.tryAgain')}
            </p>
            <p className="mt-1 text-sm leading-relaxed text-ink-muted">
              <span className="font-semibold text-ink">
                {t('culture.feedback')}:
              </span>{' '}
              {L(selected.feedback)}
            </p>
          </div>
        </div>
      ) : null}
    </Card>
  );
}
