import { ArrowRight } from 'lucide-react';
import { useMemo, useState } from 'react';
import { countries } from '../../data/countries';
import { useApp } from '../../hooks/useApp';
import { Button, Card } from '../ui';

interface DailyPhraseItem {
  countryCode: string;
  text: string;
  pronunciation: string;
  meaning: { id: string; en: string };
}

export function DailyPhrase() {
  const { t, L } = useApp();
  const [offset, setOffset] = useState(0);

  const phrases = useMemo<DailyPhraseItem[]>(
    () =>
      countries.flatMap((country) =>
        country.phrases.map((phrase) => ({
          countryCode: country.code,
          text: phrase.text,
          pronunciation: phrase.pronunciation,
          meaning: phrase.meaning,
        })),
      ),
    [],
  );

  const daySeed = new Date().toISOString().slice(0, 10);
  const baseIndex =
    Array.from(daySeed).reduce((total, character) => {
      return total + character.charCodeAt(0);
    }, 0) % phrases.length;
  const current = phrases[(baseIndex + offset) % phrases.length];

  return (
    <Card as="section" accent="language" padding="lg">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <p className="text-sm font-semibold text-teal-ink">
            {t('culture.today')}
          </p>
          <h3
            data-testid="daily-phrase-text"
            className="mt-2 text-xl font-bold text-ink"
          >
            {current.text}
          </h3>
          <p className="mt-1 text-sm text-ink-muted">
            {current.countryCode} · {t('culture.pronunciation')}:{' '}
            {current.pronunciation}
          </p>
          <p className="mt-3 text-sm leading-relaxed text-ink-muted">
            {L(current.meaning)}
          </p>
        </div>
        <Button
          variant="ghost"
          size="sm"
          rightIcon={<ArrowRight className="h-4 w-4" aria-hidden="true" />}
          onClick={() => setOffset((currentOffset) => (currentOffset + 1) % phrases.length)}
        >
          {t('culture.nextPhrase')}
        </Button>
      </div>
    </Card>
  );
}
