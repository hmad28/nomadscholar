import { checklist } from '../data/checklist';
import { opportunities } from '../data/opportunities';
import { squads } from '../data/squads';
import { tracks } from '../data/tracks';
import type { Category, Language, UserState } from '../types';

export const STORAGE_KEY = 'nomadscholar_state_v1';

const MAX_NAME_LENGTH = 40;
const MAX_SCHOOL_LENGTH = 60;

const VALID_TRACK_STEP_IDS = new Map<string, Set<string>>(
  tracks.map((track) => [track.id, new Set(track.steps.map((step) => step.id))]),
);
const VALID_OPPORTUNITY_IDS = new Set<string>(opportunities.map((item) => item.id));
const VALID_SQUAD_IDS = new Set<string>(squads.map((squad) => squad.id));
const VALID_CHECKLIST_IDS = new Set<string>(checklist.map((item) => item.id));

const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === 'object' && value !== null && !Array.isArray(value);

const isLanguage = (value: unknown): value is Language => value === 'id' || value === 'en';

const isCategory = (value: unknown): value is Category =>
  value === 'technology' || value === 'language' || value === 'leadership';

const isValidDateString = (value: unknown): value is string =>
  typeof value === 'string' && value.trim().length > 0 && Number.isFinite(Date.parse(value));

export function createDefaultState(): UserState {
  return {
    profile: null,
    language: 'id',
    joinedSquadId: null,
    completedTrackIds: {},
    checkedStepIds: {},
    bookmarkedOpportunityIds: [],
    completedChecklistIds: [],
  };
}

function parseProfile(value: unknown): UserState['profile'] {
  if (!isRecord(value)) return null;
  if (typeof value.name !== 'string' || typeof value.school !== 'string') return null;

  const name = value.name.trim().slice(0, MAX_NAME_LENGTH);
  const school = value.school.trim().slice(0, MAX_SCHOOL_LENGTH);
  if (!name || !school) return null;
  if (!Array.isArray(value.interests)) return null;

  const interests: Category[] = [];
  const seen = new Set<Category>();
  for (const item of value.interests) {
    if (isCategory(item) && !seen.has(item)) {
      seen.add(item);
      interests.push(item);
    }
  }

  if (interests.length === 0) return null;

  return { name, school, interests };
}

function parseCompletedTrackIds(value: unknown): Record<string, string> {
  if (!isRecord(value)) return {};

  const result: Record<string, string> = {};
  for (const [trackId, completedAt] of Object.entries(value)) {
    if (VALID_TRACK_STEP_IDS.has(trackId) && isValidDateString(completedAt)) {
      result[trackId] = completedAt;
    }
  }

  return result;
}

function parseCheckedStepIds(value: unknown): Record<string, string[]> {
  if (!isRecord(value)) return {};

  const result: Record<string, string[]> = {};
  for (const [trackId, rawSteps] of Object.entries(value)) {
    const validSteps = VALID_TRACK_STEP_IDS.get(trackId);
    if (!validSteps || !Array.isArray(rawSteps)) continue;

    const seen = new Set<string>();
    const filtered: string[] = [];
    for (const stepId of rawSteps) {
      if (typeof stepId === 'string' && validSteps.has(stepId) && !seen.has(stepId)) {
        seen.add(stepId);
        filtered.push(stepId);
      }
    }

    if (filtered.length > 0) {
      result[trackId] = filtered;
    }
  }

  return result;
}

function parseValidIdList(value: unknown, validIds: ReadonlySet<string>): string[] {
  if (!Array.isArray(value)) return [];

  const seen = new Set<string>();
  const result: string[] = [];
  for (const item of value) {
    if (typeof item === 'string' && validIds.has(item) && !seen.has(item)) {
      seen.add(item);
      result.push(item);
    }
  }

  return result;
}

function getStorage(): Storage | null {
  try {
    return typeof globalThis.localStorage === 'undefined' ? null : globalThis.localStorage;
  } catch {
    return null;
  }
}

export function loadState(): UserState {
  try {
    const storage = getStorage();
    if (!storage) return createDefaultState();

    const raw = storage.getItem(STORAGE_KEY);
    if (raw === null) return createDefaultState();

    const parsed: unknown = JSON.parse(raw);
    if (!isRecord(parsed)) return createDefaultState();

    const joinedSquadId =
      typeof parsed.joinedSquadId === 'string' && VALID_SQUAD_IDS.has(parsed.joinedSquadId)
        ? parsed.joinedSquadId
        : null;

    return {
      profile: parseProfile(parsed.profile),
      language: isLanguage(parsed.language) ? parsed.language : 'id',
      joinedSquadId,
      completedTrackIds: parseCompletedTrackIds(parsed.completedTrackIds),
      checkedStepIds: parseCheckedStepIds(parsed.checkedStepIds),
      bookmarkedOpportunityIds: parseValidIdList(
        parsed.bookmarkedOpportunityIds,
        VALID_OPPORTUNITY_IDS,
      ),
      completedChecklistIds: parseValidIdList(
        parsed.completedChecklistIds,
        VALID_CHECKLIST_IDS,
      ),
    };
  } catch {
    return createDefaultState();
  }
}

export function saveState(state: UserState): boolean {
  try {
    const storage = getStorage();
    if (!storage) return false;

    storage.setItem(STORAGE_KEY, JSON.stringify(state));
    return true;
  } catch {
    return false;
  }
}
