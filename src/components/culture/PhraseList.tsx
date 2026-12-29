import { countries } from '../../data/countries';
import { useApp } from '../../hooks/useApp';
import type { CountryCode } from '../../types';
import { Card } from '../ui';

export interface PhraseListProps {
  countryCode?: CountryCode;
}

export function PhraseList({ countryCode }: PhraseListProps) {
  const { t, L } = useApp();
  const visibleCountries = countryCode
    ? countries.filter((country) => country.code === countryCode)
    : countries;

  return (
    <Card as="section" accent="language" padding="lg">
      <h3 className="text-lg font-bold text-ink">{t('culture.phrases')}</h3>
      <div className="mt-4 grid gap-4 md:grid-cols-2">
        {visibleCountries.map((country) => (
          <article key={country.code} className="rounded-card border border-line p-4">
            <h4 className="font-semibold text-navy">
              {L(country.name)}
            </h4>
            <dl className="mt-3 space-y-3">
              {country.phrases.map((phrase) => (
                <div key={`${country.code}-${phrase.text}`} className="border-t border-line pt-3 first:border-t-0 first:pt-0">
                  <dt className="font-semibold text-ink">{phrase.text}</dt>
                  <dd className="mt-1 text-sm text-ink-muted">
                    <span className="font-medium">{t('culture.pronunciation')}:</span>{' '}
                    {phrase.pronunciation}
                  </dd>
                  <dd className="mt-1 text-sm text-ink-muted">
                    {L(phrase.meaning)}
                  </dd>
                </div>
              ))}
            </dl>
          </article>
        ))}
      </div>
    </Card>
  );
}
