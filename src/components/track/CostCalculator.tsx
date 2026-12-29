import { useEffect, useId, useMemo, useState } from 'react';
import {
  Calculator,
  CheckCircle2,
  Info,
  TriangleAlert,
} from 'lucide-react';
import { countries } from '../../data/countries';
import { useApp } from '../../hooks/useApp';
import type { Country, CountryCode, Language, LocalizedText } from '../../types';
import { LIFESTYLE_MULTIPLIERS, livingCost } from '../../utils/cost';
import { formatRupiah } from '../../utils/format';
import { Badge, Card, ProgressBar } from '../ui';

export interface CostCalculatorProps {
  defaultCountryId?: CountryCode;
}

type LifestyleKey = keyof typeof LIFESTYLE_MULTIPLIERS;

const MIN_MONTHS = 1;
const MAX_MONTHS = 24;
const MAX_STIPEND_IDR = 1_000_000_000_000;

const LIFESTYLE_OPTIONS: readonly {
  key: LifestyleKey;
  label: LocalizedText;
  multiplier: number;
}[] = [
  {
    key: 'budget',
    label: { id: 'Hemat', en: 'Budget' },
    multiplier: LIFESTYLE_MULTIPLIERS.budget,
  },
  {
    key: 'normal',
    label: { id: 'Normal', en: 'Normal' },
    multiplier: LIFESTYLE_MULTIPLIERS.normal,
  },
  {
    key: 'comfortable',
    label: { id: 'Nyaman', en: 'Comfortable' },
    multiplier: LIFESTYLE_MULTIPLIERS.comfortable,
  },
];

const LOCALE_MAP: Record<Language, string> = {
  id: 'id-ID',
  en: 'en-US',
};

function resolveInitialCountryCode(defaultCountryId?: CountryCode): CountryCode {
  if (defaultCountryId) {
    const matched = countries.find((item) => item.code === defaultCountryId);
    if (matched) return matched.code;
  }

  const nonIndonesia = countries.find((item) => item.code !== 'ID');
  return nonIndonesia?.code ?? countries[0].code;
}

function parseMonthsInput(raw: string): {
  value: number;
  warning: LocalizedText | null;
} {
  const trimmed = raw.trim().replace(',', '.');
  if (trimmed === '') {
    return {
      value: MIN_MONTHS,
      warning: {
        id: 'Lama tinggal kosong, dihitung 1 bulan.',
        en: 'Duration is empty, using 1 month.',
      },
    };
  }

  const numeric = Number(trimmed);
  if (!Number.isFinite(numeric)) {
    return {
      value: MIN_MONTHS,
      warning: {
        id: 'Masukkan angka lama tinggal yang valid (1–24). Dihitung 1 bulan.',
        en: 'Enter a valid duration number (1–24). Using 1 month.',
      },
    };
  }

  const rounded = Math.round(numeric);
  if (rounded < MIN_MONTHS) {
    return {
      value: MIN_MONTHS,
      warning: {
        id: 'Lama tinggal minimal 1 bulan (disesuaikan otomatis).',
        en: 'Minimum duration is 1 month (adjusted automatically).',
      },
    };
  }

  if (rounded > MAX_MONTHS) {
    return {
      value: MAX_MONTHS,
      warning: {
        id: 'Lama tinggal maksimal 24 bulan (disesuaikan otomatis).',
        en: 'Maximum duration is 24 months (adjusted automatically).',
      },
    };
  }

  return { value: rounded, warning: null };
}

function parseStipendInput(raw: string): {
  value: number;
  warning: LocalizedText | null;
} {
  const trimmed = raw.trim().replace(/\s+/g, '').replace(',', '.');
  if (trimmed === '') {
    return {
      value: 0,
      warning: {
        id: 'Tunjangan kosong, dihitung Rp0.',
        en: 'Allowance is empty, using IDR 0.',
      },
    };
  }

  const numeric = Number(trimmed);
  if (!Number.isFinite(numeric)) {
    return {
      value: 0,
      warning: {
        id: 'Masukkan angka tunjangan yang valid. Dihitung Rp0.',
        en: 'Enter a valid allowance number. Using IDR 0.',
      },
    };
  }

  if (numeric < 0) {
    return {
      value: 0,
      warning: {
        id: 'Tunjangan tidak boleh negatif (disesuaikan ke Rp0).',
        en: 'Allowance cannot be negative (adjusted to IDR 0).',
      },
    };
  }

  if (numeric > MAX_STIPEND_IDR) {
    return {
      value: MAX_STIPEND_IDR,
      warning: {
        id: 'Angka tunjangan dibatasi agar tampilan tetap rapi.',
        en: 'Allowance is capped to keep the estimate readable.',
      },
    };
  }

  return { value: Math.round(numeric), warning: null };
}

function formatLocalCurrency(
  amount: number,
  currency: string,
  language: Language,
): string {
  const safeAmount = Number.isFinite(amount) ? Math.round(amount) : 0;
  if (currency === 'IDR') {
    return formatRupiah(safeAmount, language);
  }

  try {
    return new Intl.NumberFormat(LOCALE_MAP[language], {
      style: 'currency',
      currency,
      maximumFractionDigits: 0,
    }).format(safeAmount === 0 ? 0 : safeAmount);
  } catch {
    return `${currency} ${new Intl.NumberFormat(LOCALE_MAP[language]).format(safeAmount)}`;
  }
}

export function CostCalculator({ defaultCountryId }: CostCalculatorProps) {
  const { state, L } = useApp();
  const baseId = useId();
  const countrySelectId = `${baseId}-country`;
  const monthsInputId = `${baseId}-months`;
  const monthsNoteId = `${baseId}-months-note`;
  const stipendInputId = `${baseId}-stipend`;
  const stipendNoteId = `${baseId}-stipend-note`;
  const lifestyleLabelId = `${baseId}-lifestyle`;

  const [countryCode, setCountryCode] = useState<CountryCode>(() =>
    resolveInitialCountryCode(defaultCountryId),
  );
  const [lifestyle, setLifestyle] = useState<LifestyleKey>('normal');
  const [monthsRaw, setMonthsRaw] = useState<string>('3');
  const [stipendRaw, setStipendRaw] = useState<string>('0');

  useEffect(() => {
    if (!defaultCountryId) return;
    const matched = countries.find((item) => item.code === defaultCountryId);
    if (matched) {
      setCountryCode(matched.code);
    }
  }, [defaultCountryId]);

  const selectedCountry: Country = useMemo(
    () => countries.find((item) => item.code === countryCode) ?? countries[0],
    [countryCode],
  );

  const parsedMonths = useMemo(() => parseMonthsInput(monthsRaw), [monthsRaw]);
  const parsedStipend = useMemo(() => parseStipendInput(stipendRaw), [stipendRaw]);

  const result = useMemo(
    () =>
      livingCost(
        selectedCountry,
        LIFESTYLE_MULTIPLIERS[lifestyle],
        parsedMonths.value,
        parsedStipend.value,
      ),
    [selectedCountry, lifestyle, parsedMonths.value, parsedStipend.value],
  );

  const breakdownItems = useMemo(() => {
    const rate =
      Number.isFinite(selectedCountry.exchangeRateToIDR) &&
      selectedCountry.exchangeRateToIDR > 0
        ? selectedCountry.exchangeRateToIDR
        : 0;
    const totalLocal = result.monthlyLocal > 0 ? result.monthlyLocal : 1;

    return [
      {
        key: 'accommodation',
        label: { id: 'Tempat tinggal', en: 'Accommodation' },
        localAmount: result.breakdownLocal.accommodation,
        idrAmount: Math.round(result.breakdownLocal.accommodation * rate),
        share: Math.round((result.breakdownLocal.accommodation / totalLocal) * 100),
        tone: 'sky' as const,
      },
      {
        key: 'food',
        label: { id: 'Makan harian', en: 'Food' },
        localAmount: result.breakdownLocal.food,
        idrAmount: Math.round(result.breakdownLocal.food * rate),
        share: Math.round((result.breakdownLocal.food / totalLocal) * 100),
        tone: 'teal' as const,
      },
      {
        key: 'transport',
        label: { id: 'Transportasi', en: 'Transport' },
        localAmount: result.breakdownLocal.transport,
        idrAmount: Math.round(result.breakdownLocal.transport * rate),
        share: Math.round((result.breakdownLocal.transport / totalLocal) * 100),
        tone: 'amber' as const,
      },
    ];
  }, [result.breakdownLocal, result.monthlyLocal, selectedCountry.exchangeRateToIDR]);

  const gapMeta = useMemo(() => {
    if (result.gap > 0) {
      return {
        label: { id: 'Sisa dana (surplus)', en: 'Estimated surplus' },
        description: {
          id: 'Tunjangan menutup estimasi biaya untuk durasi ini.',
          en: 'Allowance covers the estimated cost for this duration.',
        },
        containerClass: 'border-teal-border bg-teal-light text-teal-ink',
        Icon: CheckCircle2,
      };
    }

    if (result.gap === 0) {
      return {
        label: { id: 'Seimbang (pas)', en: 'Balanced (exact match)' },
        description: {
          id: 'Tunjangan sama dengan total estimasi biaya.',
          en: 'Allowance matches the total estimated cost.',
        },
        containerClass: 'border-sky-border bg-sky-light text-sky-dark',
        Icon: CheckCircle2,
      };
    }

    return {
      label: { id: 'Kekurangan dana', en: 'Estimated shortfall' },
      description: {
        id: 'Perlu tambahan dana atau gaya hidup lebih hemat.',
        en: 'Additional funding or a lower-cost lifestyle is needed.',
      },
      containerClass: 'border-amber-border bg-amber-light text-amber-ink',
      Icon: TriangleAlert,
    };
  }, [result.gap]);

  const GapIcon = gapMeta.Icon;

  return (
    <Card as="section" accent="technology" className="w-full">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="flex items-start gap-3">
          <span
            aria-hidden="true"
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-control bg-sky-light text-sky-dark"
          >
            <Calculator className="h-5 w-5" />
          </span>
          <div>
            <h2 className="font-heading text-lg font-bold text-ink sm:text-xl">
              {L({ id: 'Kalkulator Biaya Hidup', en: 'Living Cost Calculator' })}
            </h2>
            <p className="mt-0.5 text-sm text-ink-muted">
              {L({
                id: 'Bandingkan perkiraan biaya bulanan dengan tunjanganmu.',
                en: 'Compare estimated monthly expenses with your allowance.',
              })}
            </p>
          </div>
        </div>
        <Badge tone="amber" icon={<Info className="h-3.5 w-3.5" />}>
          {L({ id: 'Estimasi contoh', en: 'Sample estimate' })}
        </Badge>
      </div>

      <div className="mt-5 grid gap-4 md:grid-cols-2">
        <div className="min-w-0">
          <label
            htmlFor={countrySelectId}
            className="block text-sm font-semibold text-ink"
          >
            {L({ id: 'Negara tujuan', en: 'Destination country' })}
          </label>
          <select
            id={countrySelectId}
            value={countryCode}
            onChange={(event) => {
              const matched = countries.find(
                (item) => item.code === event.target.value,
              );
              if (matched) {
                setCountryCode(matched.code);
              }
            }}
            className="mt-1.5 min-h-11 w-full rounded-control border border-line bg-surface px-3.5 py-2 text-sm text-ink transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky motion-reduce:transition-none"
          >
            {countries.map((country) => (
              <option key={country.code} value={country.code}>
                {L(country.name)} — {country.city} ({country.currency})
              </option>
            ))}
          </select>
        </div>

        <div className="min-w-0">
          <span
            id={lifestyleLabelId}
            className="block text-sm font-semibold text-ink"
          >
            {L({ id: 'Gaya hidup', en: 'Lifestyle' })}
          </span>
          <div
            role="group"
            aria-labelledby={lifestyleLabelId}
            className="mt-1.5 grid grid-cols-3 gap-2"
          >
            {LIFESTYLE_OPTIONS.map((option) => {
              const isActive = lifestyle === option.key;
              return (
                <button
                  key={option.key}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => setLifestyle(option.key)}
                  className={[
                    'flex min-h-11 flex-col items-center justify-center rounded-control border px-2 py-1.5 text-center transition-colors motion-reduce:transition-none',
                    'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky',
                    isActive
                      ? 'border-navy bg-navy text-white'
                      : 'border-line bg-surface text-ink hover:border-navy/40 hover:bg-surface-muted',
                  ].join(' ')}
                >
                  <span className="text-xs font-semibold sm:text-sm">
                    {L(option.label)}
                  </span>
                  <span
                    className={[
                      'font-mono text-xs',
                      isActive ? 'text-slate-200' : 'text-ink-muted',
                    ].join(' ')}
                  >
                    {option.multiplier}×
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="min-w-0">
          <label
            htmlFor={monthsInputId}
            className="block text-sm font-semibold text-ink"
          >
            {L({ id: 'Lama tinggal (bulan)', en: 'Duration (months)' })}
          </label>
          <input
            id={monthsInputId}
            type="text"
            inputMode="numeric"
            value={monthsRaw}
            onChange={(event) => setMonthsRaw(event.target.value)}
            aria-describedby={parsedMonths.warning ? monthsNoteId : undefined}
            aria-invalid={parsedMonths.warning !== null}
            placeholder="1–24"
            className="mt-1.5 min-h-11 w-full rounded-control border border-line bg-surface px-3.5 py-2 font-mono text-sm text-ink transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky motion-reduce:transition-none"
          />
          {parsedMonths.warning ? (
            <p id={monthsNoteId} className="mt-1 text-xs text-amber-ink">
              {L(parsedMonths.warning)}
            </p>
          ) : (
            <p className="mt-1 text-xs text-ink-muted">
              {L({
                id: 'Masukkan angka 1 sampai 24 bulan.',
                en: 'Enter a number from 1 to 24 months.',
              })}
            </p>
          )}
        </div>

        <div className="min-w-0">
          <label
            htmlFor={stipendInputId}
            className="block text-sm font-semibold text-ink"
          >
            {L({
              id: 'Tunjangan per bulan (IDR)',
              en: 'Monthly allowance (IDR)',
            })}
          </label>
          <input
            id={stipendInputId}
            type="text"
            inputMode="numeric"
            value={stipendRaw}
            onChange={(event) => setStipendRaw(event.target.value)}
            aria-describedby={parsedStipend.warning ? stipendNoteId : undefined}
            aria-invalid={parsedStipend.warning !== null}
            placeholder="0"
            className="mt-1.5 min-h-11 w-full rounded-control border border-line bg-surface px-3.5 py-2 font-mono text-sm text-ink transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky motion-reduce:transition-none"
          />
          {parsedStipend.warning ? (
            <p id={stipendNoteId} className="mt-1 text-xs text-amber-ink">
              {L(parsedStipend.warning)}
            </p>
          ) : (
            <p className="mt-1 text-xs text-ink-muted">
              {L({
                id: 'Dalam Rupiah per bulan (contoh: 5000000).',
                en: 'In Indonesian Rupiah per month (e.g. 5000000).',
              })}
            </p>
          )}
        </div>
      </div>

      <div
        aria-live="polite"
        aria-atomic="true"
        className="mt-6 space-y-5 rounded-card border border-line bg-paper p-4 sm:p-5"
      >
        <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-line pb-3">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-ink-muted">
              {L({
                id: 'Rincian biaya per bulan',
                en: 'Monthly cost breakdown',
              })}
            </p>
            <p className="mt-0.5 text-xs text-ink-muted">
              {L(selectedCountry.name)} ({selectedCountry.city}) ·{' '}
              <span className="font-mono">
                1 {selectedCountry.currency} ≈{' '}
                {formatRupiah(selectedCountry.exchangeRateToIDR, state.language)}
              </span>
            </p>
          </div>
          <p className="font-mono text-sm font-semibold text-ink">
            {formatLocalCurrency(
              result.monthlyLocal,
              selectedCountry.currency,
              state.language,
            )}
            <span className="ml-1 font-sans text-xs font-normal text-ink-muted">
              / {L({ id: 'bln', en: 'mo' })}
            </span>
          </p>
        </div>

        <div className="space-y-4">
          {breakdownItems.map((item) => (
            <div key={item.key} className="space-y-1.5">
              <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-0.5 text-sm">
                <span className="font-medium text-ink">{L(item.label)}</span>
                <span className="font-mono text-xs font-semibold text-ink sm:text-sm">
                  {formatLocalCurrency(
                    item.localAmount,
                    selectedCountry.currency,
                    state.language,
                  )}
                  <span className="ml-2 text-ink-muted">
                    ({formatRupiah(item.idrAmount, state.language)})
                  </span>
                </span>
              </div>
              <ProgressBar
                value={item.share}
                max={100}
                tone={item.tone}
                size="sm"
                label={`${L(item.label)} (${item.share}%)`}
              />
            </div>
          ))}
        </div>

        <div className="grid gap-3 border-t border-line pt-4 sm:grid-cols-2">
          <div className="rounded-control border border-line bg-surface p-3.5">
            <p className="text-xs font-medium text-ink-muted">
              {L({ id: 'Estimasi per bulan (IDR)', en: 'Monthly estimate (IDR)' })}
            </p>
            <p className="mt-1 font-mono text-base font-bold text-ink sm:text-lg">
              {formatRupiah(result.monthlyIdr, state.language)}
            </p>
          </div>
          <div className="rounded-control border border-line bg-surface p-3.5">
            <p className="text-xs font-medium text-ink-muted">
              {L({
                id: `Total ${result.months} bulan (IDR)`,
                en: `Total for ${result.months} ${result.months === 1 ? 'month' : 'months'} (IDR)`,
              })}
            </p>
            <p className="mt-1 font-mono text-base font-bold text-navy sm:text-lg">
              {formatRupiah(result.total, state.language)}
            </p>
          </div>
        </div>

        <div
          className={[
            'flex flex-col gap-2 rounded-control border p-3.5 sm:flex-row sm:items-center sm:justify-between',
            gapMeta.containerClass,
          ].join(' ')}
        >
          <div className="flex items-start gap-2.5">
            <GapIcon className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
            <div>
              <p className="text-sm font-bold">{L(gapMeta.label)}</p>
              <p className="text-xs leading-snug">
                {L(gapMeta.description)}
              </p>
            </div>
          </div>
          <p className="font-mono text-base font-bold sm:text-right sm:text-lg">
            {formatRupiah(Math.abs(result.gap), state.language)}
          </p>
        </div>

        <p className="flex items-start gap-2 text-xs leading-relaxed text-ink-muted">
          <Info className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          <span>
            {L({
              id: 'Angka biaya hidup dan kurs di atas adalah estimasi contoh untuk simulasi belajar, bukan tarif resmi.',
              en: 'Living costs and exchange rates above are sample estimates for planning practice, not official rates.',
            })}
          </span>
        </p>
      </div>
    </Card>
  );
}
