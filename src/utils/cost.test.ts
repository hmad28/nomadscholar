import { describe, expect, it } from 'vitest';
import type { Country } from '../types';
import { LIFESTYLE_MULTIPLIERS, livingCost } from './cost';

const sampleCountry: Country = {
  code: 'JP',
  name: { id: 'Jepang', en: 'Japan' },
  city: 'Tokyo',
  currency: 'JPY',
  exchangeRateToIDR: 100,
  monthlyCost: {
    accommodation: 100,
    food: 50,
    transport: 50,
  },
  phrases: [],
  mapPosition: { x: 10, y: 10 },
};

describe('livingCost', () => {
  it('calculates monthly local, monthly IDR, total, and gap for normal case', () => {
    const result = livingCost(sampleCountry, LIFESTYLE_MULTIPLIERS.normal, 3, 15_000);
    expect(result).toEqual({
      monthlyLocal: 200,
      monthlyIdr: 20_000,
      total: 60_000,
      gap: 45_000 - 60_000,
      months: 3,
      breakdownLocal: { accommodation: 100, food: 50, transport: 50 },
    });
  });

  it('supports budget (0.8), normal (1), comfortable (1.3) styles and defaults', () => {
    expect(livingCost(sampleCountry).total).toBe(20_000);
    expect(livingCost(sampleCountry, LIFESTYLE_MULTIPLIERS.budget, 1, 0).monthlyLocal).toBe(160);
    expect(livingCost(sampleCountry, LIFESTYLE_MULTIPLIERS.comfortable, 1, 26_000)).toMatchObject({
      monthlyLocal: 260,
      monthlyIdr: 26_000,
      gap: 0,
    });
  });

  it('computes monthlyIdr from unrounded monthlyLocal before rounding', () => {
    const fractionalCountry: Country = {
      ...sampleCountry,
      exchangeRateToIDR: 100,
      monthlyCost: { accommodation: 1, food: 0, transport: 0 },
    };
    const result = livingCost(fractionalCountry, LIFESTYLE_MULTIPLIERS.comfortable, 2, 0);
    expect(result.monthlyLocal).toBe(1);
    expect(result.monthlyIdr).toBe(130);
    expect(result.total).toBe(260);
  });

  it('clamps months to 1-24 and handles non-finite or decimal months', () => {
    expect(livingCost(sampleCountry, 1, 0, 0).months).toBe(1);
    expect(livingCost(sampleCountry, 1, -5, 0).months).toBe(1);
    expect(livingCost(sampleCountry, 1, 30, 0).months).toBe(24);
    expect(livingCost(sampleCountry, 1, 3.6, 0).months).toBe(4);
    expect(livingCost(sampleCountry, 1, Number.NaN, 0).months).toBe(1);
    expect(livingCost(sampleCountry, 1, Number.POSITIVE_INFINITY, 0).months).toBe(1);
  });

  it('sanitizes negative and NaN cost, rate, style, and stipend values', () => {
    const badCountry: Country = {
      ...sampleCountry,
      exchangeRateToIDR: Number.NaN,
      monthlyCost: {
        accommodation: -100,
        food: Number.NaN,
        transport: 50,
      },
    };
    expect(livingCost(badCountry, -2, 2, Number.NaN)).toEqual({
      monthlyLocal: 50,
      monthlyIdr: 0,
      total: 0,
      gap: 0,
      months: 2,
      breakdownLocal: { accommodation: 0, food: 0, transport: 50 },
    });
    expect(livingCost(sampleCountry, 0, 1, -5000)).toEqual({
      monthlyLocal: 200,
      monthlyIdr: 20_000,
      total: 20_000,
      gap: -20_000,
      months: 1,
      breakdownLocal: { accommodation: 100, food: 50, transport: 50 },
    });
  });
});
