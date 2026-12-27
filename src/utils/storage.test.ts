import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import type { UserState } from '../types';
import {
  STORAGE_KEY,
  createDefaultState,
  loadState,
  saveState,
} from './storage';

function createMemoryStorage(): Storage {
  const store = new Map<string, string>();
  return {
    get length() {
      return store.size;
    },
    clear: () => {
      store.clear();
    },
    getItem: (key: string) => store.get(key) ?? null,
    key: (index: number) => Array.from(store.keys())[index] ?? null,
    removeItem: (key: string) => {
      store.delete(key);
    },
    setItem: (key: string, value: string) => {
      store.set(key, String(value));
    },
  };
}

describe('storage', () => {
  let storage: Storage;

  beforeEach(() => {
    storage = createMemoryStorage();
    vi.stubGlobal('localStorage', storage);
  });

  afterEach(() => {
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
  });

  it('returns default state when storage is empty', () => {
    expect(loadState()).toEqual(createDefaultState());
  });

  it('returns default state when storage holds random text, broken JSON, or non-object JSON', () => {
    const invalidPayloads = ['bukan-json-sama-sekali', '{rusak', 'null', '[]', '123', '"teks"'];

    for (const payload of invalidPayloads) {
      storage.setItem(STORAGE_KEY, payload);
      expect(loadState()).toEqual(createDefaultState());
    }
  });

  it('falls back safely when fields have wrong types', () => {
    storage.setItem(
      STORAGE_KEY,
      JSON.stringify({
        profile: 'bukan-objek',
        language: 'jp',
        joinedSquadId: 99,
        completedTrackIds: ['tech-jp-budget'],
        checkedStepIds: 'invalid',
        bookmarkedOpportunityIds: { a: true },
        completedChecklistIds: null,
      }),
    );

    expect(loadState()).toEqual(createDefaultState());
  });

  it('filters unknown IDs, invalid dates, and duplicates while keeping valid data', () => {
    storage.setItem(
      STORAGE_KEY,
      JSON.stringify({
        profile: {
          name: `  ${'A'.repeat(50)}  `,
          school: `  ${'B'.repeat(70)}  `,
          interests: ['technology', 'unknown', 'technology', 'language'],
        },
        language: 'en',
        joinedSquadId: 'squad-garuda',
        completedTrackIds: {
          'tech-jp-budget': '2026-12-26T10:00:00.000Z',
          'track-palsu': '2026-12-26T10:00:00.000Z',
          'lang-jp-greetings': 'bukan-tanggal',
          'lead-jp-team': 12345,
        },
        checkedStepIds: {
          'tech-jp-budget': [
            'jp-budget-country',
            'step-palsu',
            'jp-budget-country',
            42,
            'jp-budget-style',
          ],
          'track-palsu': ['s1'],
          'lang-jp-greetings': 'bukan-array',
          'lead-jp-team': ['step-salah'],
        },
        bookmarkedOpportunityIds: ['opp-jp-exchange', 'opp-palsu', 'opp-jp-exchange', 123],
        completedChecklistIds: ['paspor', 'dok-palsu', 'cv', 'paspor'],
      }),
    );

    expect(loadState()).toEqual({
      profile: {
        name: 'A'.repeat(40),
        school: 'B'.repeat(60),
        interests: ['technology', 'language'],
      },
      language: 'en',
      joinedSquadId: 'squad-garuda',
      completedTrackIds: {
        'tech-jp-budget': '2026-12-26T10:00:00.000Z',
      },
      checkedStepIds: {
        'tech-jp-budget': ['jp-budget-country', 'jp-budget-style'],
      },
      bookmarkedOpportunityIds: ['opp-jp-exchange'],
      completedChecklistIds: ['paspor', 'cv'],
    });
  });

  it('drops invalid profile or unknown joinedSquadId', () => {
    storage.setItem(
      STORAGE_KEY,
      JSON.stringify({
        profile: { name: 'Rina', school: 'SMAN 1', interests: ['invalid'] },
        joinedSquadId: 'squad-tidak-dikenal',
      }),
    );

    expect(loadState()).toEqual({
      ...createDefaultState(),
      profile: null,
      joinedSquadId: null,
    });

    storage.setItem(
      STORAGE_KEY,
      JSON.stringify({
        profile: { name: '   ', school: 'SMAN 1', interests: ['technology'] },
      }),
    );

    expect(loadState().profile).toBeNull();
  });

  it('saves valid state and handles storage errors or missing localStorage safely', () => {
    const sampleState: UserState = {
      profile: { name: 'Alghi', school: 'SMAN 3', interests: ['technology'] },
      language: 'en',
      joinedSquadId: 'squad-garuda',
      completedTrackIds: { 'lang-jp-greetings': '2026-12-26T09:00:00.000Z' },
      checkedStepIds: {
        'lang-jp-greetings': [
          'jp-greeting-phrases',
          'jp-greeting-practice',
          'jp-greeting-record',
        ],
      },
      bookmarkedOpportunityIds: ['opp-jp-exchange'],
      completedChecklistIds: ['paspor'],
    };

    expect(saveState(sampleState)).toBe(true);
    expect(loadState()).toEqual(sampleState);

    vi.spyOn(storage, 'setItem').mockImplementation(() => {
      throw new DOMException('QuotaExceededError');
    });
    expect(saveState(sampleState)).toBe(false);

    vi.spyOn(storage, 'getItem').mockImplementation(() => {
      throw new DOMException('SecurityError');
    });
    expect(loadState()).toEqual(createDefaultState());

    vi.stubGlobal('localStorage', undefined);
    expect(saveState(sampleState)).toBe(false);
    expect(loadState()).toEqual(createDefaultState());
  });
});
