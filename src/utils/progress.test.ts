import { describe, expect, it } from 'vitest';
import type { ActionTrack, Opportunity } from '../types';
import {
  RANKS,
  categoryProgress,
  globalReadiness,
  nextRank,
  rankFor,
  readinessScore,
  totalXp,
} from './progress';

const makeTrack = (
  id: string,
  category: ActionTrack['category'],
  xp: number,
  opportunityId = 'opp-1',
): ActionTrack => ({
  id,
  opportunityId,
  category,
  difficulty: 'easy',
  durationMinutes: 15,
  xp,
  title: { id, en: id },
  objective: { id, en: id },
  stampLabel: 'TEST',
  steps: [{ id: 's1', text: { id: 'Langkah 1', en: 'Step 1' } }],
});

const makeOpportunity = (id: string, trackIds: string[]): Opportunity => ({
  id,
  type: 'exchange',
  countryCode: 'JP',
  title: { id: `${id} (contoh)`, en: `${id} (sample)` },
  summary: { id: id, en: id },
  trackIds,
});

const sampleTracks: ActionTrack[] = [
  makeTrack('t-tech-1', 'technology', 150, 'opp-1'),
  makeTrack('t-lang-1', 'language', 100, 'opp-1'),
  makeTrack('t-lead-1', 'leadership', 200, 'opp-1'),
  makeTrack('t-tech-2', 'technology', 100, 'opp-2'),
];

describe('totalXp', () => {
  it('returns 0 when no tracks are completed or tracks list is empty', () => {
    expect(totalXp({}, sampleTracks)).toBe(0);
    expect(totalXp({ 't-tech-1': '2026-12-23T12:00:00.000Z' }, [])).toBe(0);
  });

  it('sums XP of completed tracks and ignores unknown or falsy entries', () => {
    const completed = {
      't-tech-1': '2026-12-23T12:00:00.000Z',
      't-lead-1': '2026-12-24T12:00:00.000Z',
      't-unknown': '2026-12-24T12:00:00.000Z',
      't-lang-1': '',
    };
    expect(totalXp(completed, sampleTracks)).toBe(350);
  });

  it('does not double-count duplicate tracks', () => {
    const duplicated = [...sampleTracks, makeTrack('t-tech-1', 'technology', 150, 'opp-1')];
    expect(totalXp({ 't-tech-1': '2026-12-23T12:00:00.000Z' }, duplicated)).toBe(150);
  });

  it('sanitizes negative or NaN XP values and ignores prototype keys', () => {
    const weirdTracks = [
      makeTrack('toString', 'technology', 500),
      makeTrack('t-neg', 'language', -100),
      makeTrack('t-nan', 'leadership', Number.NaN),
    ];
    expect(
      totalXp(
        {
          't-neg': '2026-12-23T12:00:00.000Z',
          't-nan': '2026-12-23T12:00:00.000Z',
        },
        weirdTracks,
      ),
    ).toBe(0);
  });
});

describe('rankFor and nextRank', () => {
  it('returns the right rank at zero, boundaries, and above max XP', () => {
    expect(rankFor(0)).toEqual(RANKS[0]);
    expect(rankFor(99)).toEqual(RANKS[0]);
    expect(rankFor(100)).toEqual(RANKS[1]);
    expect(rankFor(299)).toEqual(RANKS[1]);
    expect(rankFor(300)).toEqual(RANKS[2]);
    expect(rankFor(549)).toEqual(RANKS[2]);
    expect(rankFor(550)).toEqual(RANKS[3]);
    expect(rankFor(1750)).toEqual(RANKS[3]);
  });

  it('handles negative and NaN XP safely', () => {
    expect(rankFor(-50)).toEqual(RANKS[0]);
    expect(rankFor(Number.NaN)).toEqual(RANKS[0]);
    expect(nextRank(-50)).toEqual(RANKS[1]);
    expect(nextRank(Number.NaN)).toEqual(RANKS[1]);
  });

  it('returns the next rank or null at highest rank', () => {
    expect(nextRank(0)).toEqual(RANKS[1]);
    expect(nextRank(100)).toEqual(RANKS[2]);
    expect(nextRank(300)).toEqual(RANKS[3]);
    expect(nextRank(550)).toBeNull();
    expect(nextRank(10000)).toBeNull();
  });
});

describe('categoryProgress', () => {
  it('initializes all three categories even when tracks list is empty', () => {
    expect(categoryProgress({}, [])).toEqual({
      technology: { done: 0, total: 0 },
      language: { done: 0, total: 0 },
      leadership: { done: 0, total: 0 },
    });
  });

  it('counts completed and total unique tracks per category', () => {
    const duplicated = [...sampleTracks, makeTrack('t-tech-1', 'technology', 150, 'opp-1')];
    const progress = categoryProgress(
      {
        't-tech-1': '2026-12-23T12:00:00.000Z',
        't-lang-1': '2026-12-23T12:00:00.000Z',
      },
      duplicated,
    );
    expect(progress).toEqual({
      technology: { done: 1, total: 2 },
      language: { done: 1, total: 1 },
      leadership: { done: 0, total: 1 },
    });
  });
});

describe('readinessScore', () => {
  const opp = makeOpportunity('opp-1', ['t-tech-1', 't-lang-1', 't-lead-1']);

  it('computes 0, 30, 70, 100 and rounded intermediate percentages', () => {
    expect(readinessScore(opp, { completedTrackIds: {}, completedChecklistIds: [] }, 6)).toBe(0);
    expect(
      readinessScore(
        opp,
        { completedTrackIds: {}, completedChecklistIds: ['c1', 'c2', 'c3', 'c4', 'c5', 'c6'] },
        6,
      ),
    ).toBe(30);
    expect(
      readinessScore(
        opp,
        {
          completedTrackIds: {
            't-tech-1': '2026-12-23T12:00:00.000Z',
            't-lang-1': '2026-12-23T12:00:00.000Z',
            't-lead-1': '2026-12-23T12:00:00.000Z',
          },
          completedChecklistIds: [],
        },
        6,
      ),
    ).toBe(70);
    expect(
      readinessScore(
        opp,
        {
          completedTrackIds: {
            't-tech-1': '2026-12-23T12:00:00.000Z',
            't-lang-1': '2026-12-23T12:00:00.000Z',
            't-lead-1': '2026-12-23T12:00:00.000Z',
          },
          completedChecklistIds: ['c1', 'c2', 'c3', 'c4', 'c5', 'c6'],
        },
        6,
      ),
    ).toBe(100);
    expect(
      readinessScore(
        opp,
        {
          completedTrackIds: { 't-tech-1': '2026-12-23T12:00:00.000Z' },
          completedChecklistIds: ['c1'],
        },
        6,
      ),
    ).toBe(28);
    expect(
      readinessScore(
        opp,
        {
          completedTrackIds: {
            't-tech-1': '2026-12-23T12:00:00.000Z',
            't-lang-1': '2026-12-23T12:00:00.000Z',
          },
          completedChecklistIds: ['c1', 'c2', 'c3'],
        },
        6,
      ),
    ).toBe(62);
  });

  it('handles zero trackIds and zero/invalid checklist count safely', () => {
    const emptyOpp = makeOpportunity('opp-empty', []);
    expect(
      readinessScore(emptyOpp, { completedTrackIds: {}, completedChecklistIds: ['c1', 'c2'] }, 2),
    ).toBe(30);
    expect(
      readinessScore(emptyOpp, { completedTrackIds: {}, completedChecklistIds: [] }, 0),
    ).toBe(0);
    expect(
      readinessScore(opp, { completedTrackIds: {}, completedChecklistIds: ['c1'] }, -3),
    ).toBe(0);
    expect(
      readinessScore(opp, { completedTrackIds: {}, completedChecklistIds: ['c1'] }, Number.NaN),
    ).toBe(0);
  });

  it('deduplicates tracks and checklist IDs and clamps document ratio', () => {
    const dupOpp = makeOpportunity('opp-dup', ['t-tech-1', 't-tech-1', 't-lang-1']);
    expect(
      readinessScore(
        dupOpp,
        {
          completedTrackIds: { 't-tech-1': '2026-12-23T12:00:00.000Z' },
          completedChecklistIds: ['c1', 'c1', 'c2'],
        },
        6,
      ),
    ).toBe(45);
    expect(
      readinessScore(
        opp,
        {
          completedTrackIds: {},
          completedChecklistIds: ['c1', 'c2', 'c3', 'c4', 'c5', 'c6', 'c7', 'c8'],
        },
        6,
      ),
    ).toBe(30);
  });
});

describe('globalReadiness', () => {
  it('returns 0 when opportunities list is empty', () => {
    expect(globalReadiness([], { completedTrackIds: {}, completedChecklistIds: ['c1'] }, 6)).toBe(
      0,
    );
  });

  it('averages readiness scores across provided opportunities and rounds', () => {
    const opp1 = makeOpportunity('opp-1', ['t-tech-1', 't-lang-1', 't-lead-1']);
    const opp2 = makeOpportunity('opp-2', ['t-tech-2', 't-lang-2', 't-lead-2']);
    const state = {
      completedTrackIds: {
        't-tech-1': '2026-12-23T12:00:00.000Z',
        't-lang-1': '2026-12-23T12:00:00.000Z',
        't-lead-1': '2026-12-23T12:00:00.000Z',
      },
      completedChecklistIds: ['c1', 'c2', 'c3'],
    };
    // opp1 = 70 + 15 = 85, opp2 = 0 + 15 = 15, average = 50
    expect(globalReadiness([opp1, opp2], state, 6)).toBe(50);

    const opp3 = makeOpportunity('opp-3', ['t-x']);
    // opp1 = 85, opp2 = 15, opp3 = 15 => (85 + 15 + 15) / 3 = 38.33 => 38
    expect(globalReadiness([opp1, opp2, opp3], state, 6)).toBe(38);
  });
});
