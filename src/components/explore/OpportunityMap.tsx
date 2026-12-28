import { useState } from 'react';
import { MapPin } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { countries } from '../../data/countries';
import { useApp } from '../../hooks/useApp';
import type { Country, CountryCode } from '../../types';
import { livingCost } from '../../utils/cost';
import { formatRupiah } from '../../utils/format';
import { Badge, Card } from '../ui';

export interface OpportunityMapProps {
  selectedCountry?: CountryCode | 'all';
  onSelectCountry?: (code: CountryCode) => void;
}

const ORIGIN_ID = countries.find((c) => c.code === 'ID') ?? countries[0];

export function OpportunityMap({
  selectedCountry = 'all',
  onSelectCountry,
}: OpportunityMapProps) {
  const navigate = useNavigate();
  const { state, t, L } = useApp();
  const [hoveredCode, setHoveredCode] = useState<CountryCode | null>(null);

  const previewCountry: Country =
    countries.find((c) => c.code === hoveredCode) ??
    (selectedCountry !== 'all'
      ? countries.find((c) => c.code === selectedCountry)
      : undefined) ??
    countries[1] ??
    countries[0];

  const previewCost = livingCost(previewCountry);

  function handleSelect(code: CountryCode) {
    if (onSelectCountry) {
      onSelectCountry(code);
      return;
    }
    navigate(`/explore?country=${code}`);
  }

  return (
    <Card as="section" accent="navy" className="space-y-4">
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div>
          <div className="flex items-center gap-2">
            <h2 className="font-heading text-lg font-bold text-ink">
              {t('home.mapHeading')}
            </h2>
            <Badge tone="neutral" mono>
              {t('common.sample')}
            </Badge>
          </div>
          <p className="mt-1 text-sm text-ink-muted">
            {L({
              id: 'Pilih pin negara untuk melihat estimasi biaya hidup contoh dan memfilter peluang.',
              en: 'Select a country pin to preview sample living costs and filter opportunities.',
            })}
          </p>
        </div>

        <div
          aria-live="polite"
          className="rounded-control border border-line bg-paper px-3 py-2 text-xs"
        >
          <span className="font-mono font-semibold text-navy">
            {previewCountry.code} · {previewCountry.city}
          </span>
          <p className="mt-0.5 text-ink-muted">
            {L({ id: 'Estimasi/bln:', en: 'Est./month:' })}{' '}
            <span className="font-mono font-semibold text-ink">
              {formatRupiah(previewCost.monthlyIdr, state.language)}
            </span>{' '}
            <span>({t('common.sample')})</span>
          </p>
        </div>
      </div>

      <div className="relative aspect-[16/9] w-full overflow-hidden rounded-card border border-line bg-sky-light/40 sm:aspect-[2/1]">
        <svg
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          aria-hidden="true"
          className="h-full w-full"
        >
          <defs>
            <pattern
              id="nomad-map-grid"
              width="6"
              height="6"
              patternUnits="userSpaceOnUse"
            >
              <circle cx="1.5" cy="1.5" r="0.35" fill="#94A3B8" opacity="0.35" />
            </pattern>
          </defs>
          <rect width="100" height="100" fill="url(#nomad-map-grid)" />

          {/* Stylized continent silhouettes */}
          <path
            d="M36 22 C42 18, 50 20, 52 28 C53 35, 48 40, 41 38 C36 36, 34 28, 36 22 Z"
            fill="#DBEAFE"
            stroke="#BFDBFE"
            strokeWidth="0.5"
          />
          <path
            d="M57 25 C67 21, 83 24, 88 33 C90 42, 82 52, 72 51 C63 50, 56 38, 57 25 Z"
            fill="#DBEAFE"
            stroke="#BFDBFE"
            strokeWidth="0.5"
          />
          <path
            d="M57 55 C64 53, 74 56, 77 65 C76 73, 66 76, 59 71 C55 67, 54 59, 57 55 Z"
            fill="#DBEAFE"
            stroke="#BFDBFE"
            strokeWidth="0.5"
          />

          {/* Travel route arcs from Indonesia */}
          {countries
            .filter((c) => c.code !== ORIGIN_ID.code)
            .map((dest) => (
              <line
                key={dest.code}
                x1={ORIGIN_ID.mapPosition.x}
                y1={ORIGIN_ID.mapPosition.y}
                x2={dest.mapPosition.x}
                y2={dest.mapPosition.y}
                stroke="#0F2942"
                strokeWidth="0.6"
                strokeDasharray="1.8 1.5"
                strokeOpacity="0.45"
              />
            ))}
        </svg>

        {countries.map((country) => {
          const isSelected = selectedCountry === country.code;
          const cost = livingCost(country);
          return (
            <button
              key={country.code}
              type="button"
              onClick={() => handleSelect(country.code)}
              onMouseEnter={() => setHoveredCode(country.code)}
              onMouseLeave={() => setHoveredCode(null)}
              onFocus={() => setHoveredCode(country.code)}
              onBlur={() => setHoveredCode(null)}
              aria-pressed={isSelected}
              aria-label={`${L(country.name)} (${country.city}) — ${formatRupiah(cost.monthlyIdr, state.language)} (${t('common.sample')})`}
              style={{
                left: `${country.mapPosition.x}%`,
                top: `${country.mapPosition.y}%`,
              }}
              className="group absolute -translate-x-1/2 -translate-y-1/2 inline-flex min-h-11 min-w-11 items-center justify-center rounded-pill focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky"
            >
              <span
                className={[
                  'inline-flex items-center gap-1 rounded-pill border px-2.5 py-1 font-mono text-xs font-bold shadow-card transition-transform motion-reduce:transition-none',
                  isSelected
                    ? 'scale-105 border-navy bg-amber-bright text-navy-dark'
                    : 'border-navy bg-surface text-navy group-hover:scale-105 group-hover:bg-navy group-hover:text-white',
                ].join(' ')}
              >
                <MapPin className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>{country.code}</span>
              </span>
            </button>
          );
        })}
      </div>

      <div
        role="group"
        aria-label={L({
          id: 'Daftar tombol negara untuk navigasi keyboard',
          en: 'Country buttons for keyboard navigation',
        })}
        className="flex flex-wrap gap-2"
      >
        {countries.map((country) => {
          const isSelected = selectedCountry === country.code;
          const cost = livingCost(country);
          return (
            <button
              key={country.code}
              type="button"
              onClick={() => handleSelect(country.code)}
              onFocus={() => setHoveredCode(country.code)}
              aria-pressed={isSelected}
              className={[
                'inline-flex min-h-11 items-center gap-2 rounded-control border px-3 py-2 text-xs font-medium transition-colors motion-reduce:transition-none',
                isSelected
                  ? 'border-navy bg-navy text-white'
                  : 'border-line bg-paper text-ink hover:border-navy/40 hover:bg-surface-muted',
              ].join(' ')}
            >
              <span
                className={[
                  'font-mono font-bold',
                  isSelected ? 'text-amber-bright' : 'text-navy',
                ].join(' ')}
              >
                {country.code}
              </span>
              <span>{L(country.name)}</span>
              <span
                className={[
                  'font-mono',
                  isSelected ? 'text-slate-200' : 'text-ink-muted',
                ].join(' ')}
              >
                · {formatRupiah(cost.monthlyIdr, state.language)}
              </span>
            </button>
          );
        })}
      </div>
    </Card>
  );
}
