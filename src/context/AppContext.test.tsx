import { act, renderHook } from '@testing-library/react';
import type { ReactNode } from 'react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { tracks } from '../data/tracks';
import { useApp } from '../hooks/useApp';
import { STORAGE_KEY } from '../utils/storage';
import { AppProvider } from './AppContext';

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

const wrapper = ({ children }: { children: ReactNode }) => (
  <AppProvider>{children}</AppProvider>
);

const greetingTrack = tracks.find((track) => track.id === 'lang-jp-greetings');
if (!greetingTrack) {
  throw new Error('Expected track lang-jp-greetings to exist in seed data');
}

describe('AppContext and useApp', () => {
  let storage: Storage;

  beforeEach(() => {
    storage = createMemoryStorage();
    vi.stubGlobal('localStorage', storage);
    document.documentElement.lang = 'id';
  });

  afterEach(() => {
    vi.useRealTimers();
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
  });

  it('throws a clear error when useApp is called outside AppProvider', () => {
    const consoleError = vi.spyOn(console, 'error').mockImplementation(() => {});
    expect(() => renderHook(() => useApp())).toThrow(
      'useApp must be used within an AppProvider',
    );
    consoleError.mockRestore();
  });

  it('falls back to default state when localStorage is corrupted', () => {
    storage.setItem(STORAGE_KEY, '{not-valid-json');
    const { result } = renderHook(() => useApp(), { wrapper });

    expect(result.current.state.language).toBe('id');
    expect(result.current.state.profile).toBeNull();
    expect(result.current.totalXp).toBe(0);
    expect(result.current.globalReadiness).toBe(0);
    expect(document.documentElement.lang).toBe('id');
  });

  it('rejects completeTrack before all steps are checked and is idempotent when called twice', () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date('2026-12-26T10:00:00.000Z'));

    const { result } = renderHook(() => useApp(), { wrapper });

    act(() => {
      result.current.toggleStep(greetingTrack.id, greetingTrack.steps[0].id);
      result.current.completeTrack(greetingTrack.id);
    });

    expect(result.current.state.completedTrackIds).toEqual({});
    expect(result.current.totalXp).toBe(0);

    act(() => {
      for (const step of greetingTrack.steps.slice(1)) {
        result.current.toggleStep(greetingTrack.id, step.id);
      }
      result.current.completeTrack(greetingTrack.id);
    });

    const firstTimestamp = result.current.state.completedTrackIds[greetingTrack.id];
    expect(firstTimestamp).toBe('2026-12-26T10:00:00.000Z');
    expect(result.current.totalXp).toBe(greetingTrack.xp);
    expect(result.current.categoryProgress.language.done).toBe(1);
    expect(result.current.rank.min).toBe(100);
    expect(result.current.nextRank?.min).toBe(300);

    vi.setSystemTime(new Date('2026-12-26T12:00:00.000Z'));

    act(() => {
      result.current.completeTrack(greetingTrack.id);
      result.current.completeTrack(greetingTrack.id);
    });

    expect(result.current.state.completedTrackIds[greetingTrack.id]).toBe(firstTimestamp);
    expect(result.current.totalXp).toBe(greetingTrack.xp);
    expect(result.current.categoryProgress.language.done).toBe(1);
  });

  it('changes document.documentElement.lang, t(), and L() immediately without reload', () => {
    const { result } = renderHook(() => useApp(), { wrapper });
    const sampleText = { id: 'Halo dunia', en: 'Hello world' };

    expect(document.documentElement.lang).toBe('id');
    expect(result.current.t('nav.explore')).toBe('Jelajahi peluang');
    expect(result.current.L(sampleText)).toBe('Halo dunia');

    act(() => {
      result.current.setLanguage('en');
    });

    expect(document.documentElement.lang).toBe('en');
    expect(result.current.t('nav.explore')).toBe('Explore opportunities');
    expect(result.current.L(sampleText)).toBe('Hello world');

    const stored = JSON.parse(storage.getItem(STORAGE_KEY) ?? '{}');
    expect(stored.language).toBe('en');
  });

  it('handles toggleStep, bookmark, checklist, squad, profile, and resetAll', () => {
    const { result } = renderHook(() => useApp(), { wrapper });

    act(() => {
      result.current.setProfile({
        name: '  Alghi  ',
        school: '  SMAN 1  ',
        interests: ['technology', 'technology', 'leadership'],
      });
    });
    expect(result.current.state.profile).toEqual({
      name: 'Alghi',
      school: 'SMAN 1',
      interests: ['technology', 'leadership'],
    });

    act(() => {
      result.current.toggleStep('track-palsu', 'step-1');
      result.current.toggleStep(greetingTrack.id, 'step-palsu');
      result.current.toggleStep(greetingTrack.id, greetingTrack.steps[0].id);
    });
    expect(result.current.state.checkedStepIds[greetingTrack.id]).toEqual([
      greetingTrack.steps[0].id,
    ]);

    act(() => {
      result.current.toggleStep(greetingTrack.id, greetingTrack.steps[0].id);
    });
    expect(result.current.state.checkedStepIds[greetingTrack.id]).toBeUndefined();

    act(() => {
      result.current.toggleBookmark('opp-palsu');
      result.current.toggleBookmark('opp-jp-exchange');
    });
    expect(result.current.state.bookmarkedOpportunityIds).toEqual(['opp-jp-exchange']);

    act(() => {
      result.current.toggleBookmark('opp-jp-exchange');
    });
    expect(result.current.state.bookmarkedOpportunityIds).toEqual([]);

    act(() => {
      result.current.toggleChecklist('dok-palsu');
      result.current.toggleChecklist('paspor');
      result.current.toggleChecklist('cv');
    });
    expect(result.current.state.completedChecklistIds).toEqual(['paspor', 'cv']);
    expect(result.current.globalReadiness).toBe(10);

    act(() => {
      result.current.toggleChecklist('paspor');
    });
    expect(result.current.state.completedChecklistIds).toEqual(['cv']);
    expect(result.current.globalReadiness).toBe(5);

    act(() => {
      result.current.joinSquad('squad-palsu');
      result.current.joinSquad('squad-rinjani');
    });
    expect(result.current.state.joinedSquadId).toBe('squad-rinjani');
    expect(result.current.squadRanking.find((s) => s.id === 'squad-rinjani')?.isJoined).toBe(true);

    act(() => {
      for (const step of greetingTrack.steps) {
        result.current.toggleStep(greetingTrack.id, step.id);
      }
      result.current.completeTrack(greetingTrack.id);
    });
    expect(result.current.squadRanking.find((s) => s.id === 'squad-rinjani')?.xp).toBe(
      410 + greetingTrack.xp,
    );

    act(() => {
      result.current.leaveSquad();
    });
    expect(result.current.state.joinedSquadId).toBeNull();

    act(() => {
      result.current.setLanguage('en');
      result.current.resetAll();
    });
    expect(result.current.state).toEqual({
      profile: null,
      language: 'id',
      joinedSquadId: null,
      completedTrackIds: {},
      checkedStepIds: {},
      bookmarkedOpportunityIds: [],
      completedChecklistIds: [],
    });
    expect(result.current.totalXp).toBe(0);
    expect(result.current.globalReadiness).toBe(0);
    expect(document.documentElement.lang).toBe('id');
  });
});
