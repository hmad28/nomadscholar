import { describe, expect, it } from 'vitest';
import type { CountryCode, LocalizedText } from '../types';
import { cultureScenarios } from './culture';
import { translations } from './translations';

const countryCodes: CountryCode[] = ['ID', 'JP', 'GB', 'SG'];

function expectLocalizedText(text: LocalizedText) {
  expect(text.id.trim()).not.toBe('');
  expect(text.en.trim()).not.toBe('');
}

describe('culture scenarios', () => {
  it('provides two localized scenarios for each supported country', () => {
    expect(cultureScenarios).toHaveLength(8);

    for (const countryCode of countryCodes) {
      const scenarios = cultureScenarios.filter(
        (scenario) => scenario.countryCode === countryCode,
      );

      expect(scenarios).toHaveLength(2);

      for (const scenario of scenarios) {
        expectLocalizedText(scenario.situation);
        expect(scenario.options.length).toBeGreaterThanOrEqual(2);
        expect(scenario.options.length).toBeLessThanOrEqual(3);
        expect(scenario.options.filter((option) => option.correct)).toHaveLength(1);

        for (const option of scenario.options) {
          expectLocalizedText(option.text);
          expectLocalizedText(option.feedback);
        }
      }
    }
  });
});

describe('translations', () => {
  it('keeps Indonesian and English keys aligned with usable text', () => {
    const idKeys = Object.keys(translations.id).sort();
    const enKeys = Object.keys(translations.en).sort();

    expect(idKeys).toEqual(enKeys);
    expect(idKeys.length).toBeGreaterThan(0);
    expect(Object.values(translations.id).every((text) => text.trim())).toBe(true);
    expect(Object.values(translations.en).every((text) => text.trim())).toBe(true);
  });
});
