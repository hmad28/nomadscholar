import { Globe2 } from 'lucide-react';
import { countries } from '../../data/countries';
import { useApp } from '../../hooks/useApp';
import type { CountryCode } from '../../types';

export interface CountryPillsProps {
  selected: CountryCode | 'all';
  onSelect: (code: CountryCode | 'all') => void;
}

export function CountryPills({ selected, onSelect }: CountryPillsProps) {
  const { t, L } = useApp();

  return (
    <div
      role="group"
      aria-label={t('explore.countryFilter')}
      className="flex flex-wrap items-center gap-2"
    >
      <button
        type="button"
        onClick={() => onSelect('all')}
        aria-pressed={selected === 'all'}
        className={[
          'inline-flex min-h-11 items-center gap-2 rounded-pill border px-4 py-2 text-sm font-semibold transition-colors motion-reduce:transition-none',
          selected === 'all'
            ? 'border-navy bg-navy text-white'
            : 'border-line bg-surface text-ink hover:border-navy/40 hover:bg-surface-muted',
        ].join(' ')}
      >
        <Globe2 className="h-4 w-4 shrink-0" aria-hidden="true" />
        <span>{t('common.all')}</span>
      </button>

      {countries.map((country) => {
        const active = selected === country.code;
        return (
          <button
            key={country.code}
            type="button"
            onClick={() => onSelect(active ? 'all' : country.code)}
            aria-pressed={active}
            className={[
              'inline-flex min-h-11 items-center gap-2 rounded-pill border px-4 py-2 text-sm font-semibold transition-colors motion-reduce:transition-none',
              active
                ? 'border-navy bg-amber-bright text-navy-dark'
                : 'border-line bg-surface text-ink hover:border-navy/40 hover:bg-surface-muted',
            ].join(' ')}
          >
            <span className="font-mono text-xs font-bold">{country.code}</span>
            <span>{L(country.name)}</span>
          </button>
        );
      })}
    </div>
  );
}
