import { describe, expect, it } from 'vitest';
import { formatDate, formatRupiah } from './format';

const normalizeSpaces = (value: string): string => value.replace(/\s+/g, ' ').trim();

describe('formatRupiah', () => {
  it('formats positive, zero, negative, and rounded amounts in ID and EN', () => {
    expect(normalizeSpaces(formatRupiah(150_000, 'id'))).toBe('Rp 150.000');
    expect(normalizeSpaces(formatRupiah(150_000, 'en'))).toBe('IDR 150,000');
    expect(normalizeSpaces(formatRupiah(0, 'id'))).toBe('Rp 0');
    expect(normalizeSpaces(formatRupiah(-0, 'id'))).toBe('Rp 0');
    expect(normalizeSpaces(formatRupiah(-25_000, 'id'))).toBe('-Rp 25.000');
    expect(normalizeSpaces(formatRupiah(1234.6, 'id'))).toBe('Rp 1.235');
  });

  it('defaults to Indonesian locale and safely formats NaN or Infinity as 0', () => {
    expect(normalizeSpaces(formatRupiah(10_000))).toBe('Rp 10.000');
    expect(normalizeSpaces(formatRupiah(Number.NaN, 'id'))).toBe('Rp 0');
    expect(normalizeSpaces(formatRupiah(Number.POSITIVE_INFINITY, 'en'))).toBe('IDR 0');
    expect(normalizeSpaces(formatRupiah(Number.NEGATIVE_INFINITY, 'id'))).toBe('Rp 0');
  });
});

describe('formatDate', () => {
  it('formats valid ISO strings and Date objects according to language', () => {
    const iso = '2026-12-23T12:00:00.000Z';
    const expectedId = new Intl.DateTimeFormat('id-ID', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    }).format(new Date(iso));
    const expectedEn = new Intl.DateTimeFormat('en-US', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    }).format(new Date(iso));

    expect(formatDate(iso, 'id')).toBe(expectedId);
    expect(formatDate(new Date(iso), 'en')).toBe(expectedEn);
    expect(formatDate(iso)).toBe(expectedId);
  });

  it('returns "-" for invalid, empty, or NaN dates', () => {
    expect(formatDate('', 'id')).toBe('-');
    expect(formatDate('   ', 'en')).toBe('-');
    expect(formatDate('bukan-tanggal', 'id')).toBe('-');
    expect(formatDate(new Date('invalid'), 'en')).toBe('-');
  });
});
