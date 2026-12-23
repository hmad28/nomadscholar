import type { Language } from '../types';

const LOCALE_MAP: Record<Language, string> = {
  id: 'id-ID',
  en: 'en-US',
};

export function formatRupiah(amount: number, language: Language = 'id'): string {
  const rounded = Number.isFinite(amount) ? Math.round(amount) : 0;
  const safeAmount = rounded === 0 ? 0 : rounded;

  return new Intl.NumberFormat(LOCALE_MAP[language], {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0,
  }).format(safeAmount);
}

export function formatDate(value: string | Date, language: Language = 'id'): string {
  if (typeof value === 'string' && value.trim() === '') return '-';

  const date = value instanceof Date ? value : new Date(value);
  if (Number.isNaN(date.getTime())) return '-';

  return new Intl.DateTimeFormat(LOCALE_MAP[language], {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  }).format(date);
}
