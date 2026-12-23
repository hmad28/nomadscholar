import type { Country } from '../types';

export type LifestyleStyle = 0.8 | 1 | 1.3;

export const LIFESTYLE_MULTIPLIERS = {
  budget: 0.8,
  normal: 1,
  comfortable: 1.3,
} as const;

export interface LivingCostBreakdown {
  accommodation: number;
  food: number;
  transport: number;
}

export interface LivingCostResult {
  monthlyLocal: number;
  monthlyIdr: number;
  total: number;
  gap: number;
  months: number;
  breakdownLocal: LivingCostBreakdown;
}

const nonNegativeFinite = (value: number): number =>
  Number.isFinite(value) && value > 0 ? value : 0;

const sanitizeMonths = (months: number): number =>
  Number.isFinite(months) ? Math.min(24, Math.max(1, Math.round(months))) : 1;

export function livingCost(
  country: Country,
  style: number = LIFESTYLE_MULTIPLIERS.normal,
  months: number = 1,
  stipendIdr: number = 0,
): LivingCostResult {
  const safeStyle = Number.isFinite(style) && style > 0 ? style : LIFESTYLE_MULTIPLIERS.normal;
  const safeMonths = sanitizeMonths(months);
  const safeStipend = nonNegativeFinite(stipendIdr);
  const rate = nonNegativeFinite(country.exchangeRateToIDR);

  const accommodationRaw = nonNegativeFinite(country.monthlyCost.accommodation) * safeStyle;
  const foodRaw = nonNegativeFinite(country.monthlyCost.food) * safeStyle;
  const transportRaw = nonNegativeFinite(country.monthlyCost.transport) * safeStyle;
  const monthlyLocalRaw = accommodationRaw + foodRaw + transportRaw;

  const monthlyIdr = Math.round(monthlyLocalRaw * rate);
  const total = monthlyIdr * safeMonths;

  return {
    monthlyLocal: Math.round(monthlyLocalRaw),
    monthlyIdr,
    total,
    gap: safeStipend * safeMonths - total,
    months: safeMonths,
    breakdownLocal: {
      accommodation: Math.round(accommodationRaw),
      food: Math.round(foodRaw),
      transport: Math.round(transportRaw),
    },
  };
}
