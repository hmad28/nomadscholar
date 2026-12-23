import { describe, expect, it } from 'vitest';
import type { ActionTrack, Squad } from '../types';
import { squadRanking } from './squads';

const makeTrack = (id: string, xp: number): ActionTrack => ({
  id,
  opportunityId: 'opp-1',
  category: 'technology',
  difficulty: 'easy',
  durationMinutes: 15,
  xp,
  title: { id, en: id },
  objective: { id, en: id },
  stampLabel: 'TEST',
  steps: [{ id: 's1', text: { id: 'Langkah 1', en: 'Step 1' } }],
});

const squads: Squad[] = [
  {
    id: 'garuda',
    name: 'Garuda Global',
    schools: ['SMA 1'],
    targetOpportunityId: 'opp-jp-exchange',
    baseXp: 500,
    memberCount: 5,
    weeklyGrowth: 100,
  },
  {
    id: 'rinjani',
    name: 'Rinjani Scholars',
    schools: ['SMA 2'],
    targetOpportunityId: 'opp-sg-competition',
    baseXp: 400,
    memberCount: 4,
    weeklyGrowth: 80,
  },
  {
    id: 'alpha',
    name: 'Alpha Youth',
    schools: ['SMA 3'],
    targetOpportunityId: 'opp-id-camp',
    baseXp: 400,
    memberCount: 4,
    weeklyGrowth: 60,
  },
];

const tracks: ActionTrack[] = [makeTrack('t1', 150), makeTrack('t2', 200)];

describe('squadRanking', () => {
  it('returns empty array when squads list is empty', () => {
    expect(squadRanking({ joinedSquadId: null, completedTrackIds: {} }, [], tracks)).toEqual([]);
  });

  it('adds user XP and increments memberCount for the joined squad without mutating input', () => {
    const snapshot = squads.map((s) => ({ ...s }));
    const ranking = squadRanking(
      {
        joinedSquadId: 'rinjani',
        completedTrackIds: {
          t1: '2026-12-23T12:00:00.000Z',
          t2: '2026-12-24T12:00:00.000Z',
        },
      },
      squads,
      tracks,
    );

    expect(ranking[0]).toMatchObject({ id: 'rinjani', xp: 750, memberCount: 5, isJoined: true });
    expect(ranking[1]).toMatchObject({ id: 'garuda', xp: 500, memberCount: 5, isJoined: false });
    expect(ranking[2]).toMatchObject({ id: 'alpha', xp: 400, memberCount: 4, isJoined: false });
    expect(squads).toEqual(snapshot);
  });

  it('breaks ties by memberCount descending, then name ascending', () => {
    const tied: Squad[] = [
      { ...squads[0], id: 'b', name: 'Bravo', baseXp: 300, memberCount: 4 },
      { ...squads[1], id: 'a', name: 'Alpha', baseXp: 300, memberCount: 4 },
      { ...squads[2], id: 'c', name: 'Charlie', baseXp: 300, memberCount: 6 },
    ];
    const ranking = squadRanking({ joinedSquadId: null, completedTrackIds: {} }, tied, tracks);
    expect(ranking.map((s) => s.id)).toEqual(['c', 'a', 'b']);

    // Joining Bravo raises memberCount from 4 to 5 (beats Alpha's 4) with 0 user XP
    const joinedTie = squadRanking({ joinedSquadId: 'b', completedTrackIds: {} }, tied, tracks);
    expect(joinedTie.map((s) => s.id)).toEqual(['c', 'b', 'a']);
  });

  it('ignores duplicate tracks and handles non-matching or null joinedSquadId', () => {
    const duplicatedTracks = [...tracks, makeTrack('t1', 150)];
    const ranking = squadRanking(
      { joinedSquadId: 'rinjani', completedTrackIds: { t1: '2026-12-23T12:00:00.000Z' } },
      squads,
      duplicatedTracks,
    );
    expect(ranking.find((s) => s.id === 'rinjani')?.xp).toBe(550);

    const noMatch = squadRanking(
      { joinedSquadId: 'unknown', completedTrackIds: { t1: '2026-12-23T12:00:00.000Z' } },
      squads,
      tracks,
    );
    expect(noMatch.every((s) => !s.isJoined)).toBe(true);
  });

  it('sanitizes negative or NaN baseXp and memberCount', () => {
    const invalid: Squad[] = [
      { ...squads[0], id: 'bad', name: 'Bad', baseXp: Number.NaN, memberCount: -2 },
    ];
    const ranking = squadRanking({ joinedSquadId: 'bad', completedTrackIds: {} }, invalid, tracks);
    expect(ranking[0]).toMatchObject({ id: 'bad', xp: 0, memberCount: 1, isJoined: true });
  });
});
