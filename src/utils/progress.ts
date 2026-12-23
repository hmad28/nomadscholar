import type { ActionTrack, Category, LocalizedText, Opportunity, UserState } from '../types';

export interface Rank {
  min: number;
  name: LocalizedText;
}

export interface CategoryProgress {
  done: number;
  total: number;
}

export const RANKS: readonly Rank[] = [
  { min: 0, name: { id: 'Calon Penjelajah', en: 'Rookie Explorer' } },
  { min: 100, name: { id: 'Penjelajah', en: 'Explorer' } },
  { min: 300, name: { id: 'Navigator', en: 'Navigator' } },
  { min: 550, name: { id: 'Duta Global', en: 'Global Ambassador' } },
];

const CATEGORIES: readonly Category[] = ['technology', 'language', 'leadership'];

const clamp = (value: number, min: number, max: number): number =>
  Math.min(max, Math.max(min, value));

const isTrackCompleted = (completedTrackIds: Record<string, string>, trackId: string): boolean =>
  Object.prototype.hasOwnProperty.call(completedTrackIds, trackId) &&
  Boolean(completedTrackIds[trackId]);

const normalizeXp = (xp: number): number => (Number.isFinite(xp) && xp > 0 ? xp : 0);

export function totalXp(
  completedTrackIds: Record<string, string>,
  tracks: readonly ActionTrack[],
): number {
  const seen = new Set<string>();
  let sum = 0;

  for (const track of tracks) {
    if (seen.has(track.id)) continue;
    seen.add(track.id);
    if (isTrackCompleted(completedTrackIds, track.id)) {
      sum += normalizeXp(track.xp);
    }
  }

  return sum;
}

export function rankFor(xp: number): Rank {
  const safeXp = normalizeXp(xp);
  let current = RANKS[0];

  for (const rank of RANKS) {
    if (safeXp >= rank.min) {
      current = rank;
    }
  }

  return current;
}

export function nextRank(xp: number): Rank | null {
  const safeXp = normalizeXp(xp);
  return RANKS.find((rank) => rank.min > safeXp) ?? null;
}

export function categoryProgress(
  completedTrackIds: Record<string, string>,
  tracks: readonly ActionTrack[],
): Record<Category, CategoryProgress> {
  const result = Object.fromEntries(
    CATEGORIES.map((category) => [category, { done: 0, total: 0 }]),
  ) as Record<Category, CategoryProgress>;
  const seen = new Set<string>();

  for (const track of tracks) {
    if (seen.has(track.id)) continue;
    seen.add(track.id);
    result[track.category].total += 1;
    if (isTrackCompleted(completedTrackIds, track.id)) {
      result[track.category].done += 1;
    }
  }

  return result;
}

export function readinessScore(
  opportunity: Opportunity,
  state: Pick<UserState, 'completedTrackIds' | 'completedChecklistIds'>,
  totalChecklistCount: number,
): number {
  const uniqueTrackIds = new Set(opportunity.trackIds);
  const trackTotal = uniqueTrackIds.size;
  let doneTracks = 0;

  for (const trackId of uniqueTrackIds) {
    if (isTrackCompleted(state.completedTrackIds, trackId)) {
      doneTracks += 1;
    }
  }

  const trackRatio = trackTotal > 0 ? clamp(doneTracks / trackTotal, 0, 1) : 0;
  const safeChecklistTotal =
    Number.isFinite(totalChecklistCount) && totalChecklistCount > 0 ? totalChecklistCount : 0;
  const doneDocs = new Set(state.completedChecklistIds).size;
  const docRatio = safeChecklistTotal > 0 ? clamp(doneDocs / safeChecklistTotal, 0, 1) : 0;

  return clamp(Math.round((0.7 * trackRatio + 0.3 * docRatio) * 100), 0, 100);
}

export function globalReadiness(
  opportunities: readonly Opportunity[],
  state: Pick<UserState, 'completedTrackIds' | 'completedChecklistIds'>,
  totalChecklistCount: number,
): number {
  if (opportunities.length === 0) return 0;

  const totalScore = opportunities.reduce(
    (sum, opportunity) => sum + readinessScore(opportunity, state, totalChecklistCount),
    0,
  );

  return clamp(Math.round(totalScore / opportunities.length), 0, 100);
}
