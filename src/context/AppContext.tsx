import { createContext, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import type { ReactNode } from 'react';
import { checklist } from '../data/checklist';
import { opportunities } from '../data/opportunities';
import { squads } from '../data/squads';
import { tracks } from '../data/tracks';
import { translations, type TranslationKey } from '../data/translations';
import type { Category, Language, LocalizedText, UserState } from '../types';
import {
  categoryProgress,
  globalReadiness,
  nextRank,
  rankFor,
  totalXp,
  type CategoryProgress,
  type Rank,
} from '../utils/progress';
import { squadRanking, type RankedSquad } from '../utils/squads';
import { createDefaultState, loadState, saveState } from '../utils/storage';

const TRACK_BY_ID = new Map(tracks.map((track) => [track.id, track]));
const VALID_OPPORTUNITY_IDS = new Set(opportunities.map((item) => item.id));
const VALID_SQUAD_IDS = new Set(squads.map((squad) => squad.id));
const VALID_CHECKLIST_IDS = new Set(checklist.map((item) => item.id));

const MAX_NAME_LENGTH = 40;
const MAX_SCHOOL_LENGTH = 60;

export interface AppContextValue {
  state: UserState;
  setProfile: (profile: UserState['profile']) => void;
  setLanguage: (language: Language) => void;
  toggleStep: (trackId: string, stepId: string) => void;
  completeTrack: (trackId: string) => void;
  toggleBookmark: (opportunityId: string) => void;
  toggleChecklist: (itemId: string) => void;
  joinSquad: (squadId: string) => void;
  leaveSquad: () => void;
  resetAll: () => void;
  totalXp: number;
  rank: Rank;
  nextRank: Rank | null;
  categoryProgress: Record<Category, CategoryProgress>;
  globalReadiness: number;
  squadRanking: RankedSquad[];
  t: (key: TranslationKey) => string;
  L: (text: LocalizedText) => string;
}

export const AppContext = createContext<AppContextValue | null>(null);

const hasOwn = (obj: Record<string, unknown>, key: string): boolean =>
  Object.prototype.hasOwnProperty.call(obj, key);

export function AppProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<UserState>(() => loadState());
  const prevSavedStateRef = useRef<UserState>(state);

  useEffect(() => {
    document.documentElement.lang = state.language;
  }, [state.language]);

  useEffect(() => {
    if (prevSavedStateRef.current === state) return;
    prevSavedStateRef.current = state;
    saveState(state);
  }, [state]);

  const setProfile = useCallback((profile: UserState['profile']) => {
    setState((prev) => {
      if (profile === null) {
        return prev.profile === null ? prev : { ...prev, profile: null };
      }

      const name = profile.name.trim().slice(0, MAX_NAME_LENGTH);
      const school = profile.school.trim().slice(0, MAX_SCHOOL_LENGTH);
      const interests = Array.from(new Set(profile.interests));
      if (!name || !school || interests.length === 0) {
        return prev;
      }

      return { ...prev, profile: { name, school, interests } };
    });
  }, []);

  const setLanguage = useCallback((language: Language) => {
    setState((prev) => (prev.language === language ? prev : { ...prev, language }));
  }, []);

  const toggleStep = useCallback((trackId: string, stepId: string) => {
    const track = TRACK_BY_ID.get(trackId);
    if (!track || !track.steps.some((step) => step.id === stepId)) return;

    setState((prev) => {
      const current = hasOwn(prev.checkedStepIds, trackId)
        ? prev.checkedStepIds[trackId]
        : [];
      const isChecked = current.includes(stepId);
      const nextSteps = isChecked
        ? current.filter((id) => id !== stepId)
        : Array.from(new Set([...current, stepId]));

      const nextCheckedStepIds = { ...prev.checkedStepIds };
      if (nextSteps.length === 0) {
        delete nextCheckedStepIds[trackId];
      } else {
        nextCheckedStepIds[trackId] = nextSteps;
      }

      return { ...prev, checkedStepIds: nextCheckedStepIds };
    });
  }, []);

  const completeTrack = useCallback((trackId: string) => {
    const track = TRACK_BY_ID.get(trackId);
    if (!track) return;

    setState((prev) => {
      if (hasOwn(prev.completedTrackIds, trackId) && Boolean(prev.completedTrackIds[trackId])) {
        return prev;
      }

      const checked = hasOwn(prev.checkedStepIds, trackId)
        ? new Set(prev.checkedStepIds[trackId])
        : new Set<string>();
      const allDone = track.steps.every((step) => checked.has(step.id));
      if (!allDone) {
        return prev;
      }

      return {
        ...prev,
        completedTrackIds: {
          ...prev.completedTrackIds,
          [trackId]: new Date().toISOString(),
        },
      };
    });
  }, []);

  const toggleBookmark = useCallback((opportunityId: string) => {
    if (!VALID_OPPORTUNITY_IDS.has(opportunityId)) return;

    setState((prev) => {
      const exists = prev.bookmarkedOpportunityIds.includes(opportunityId);
      const nextBookmarks = exists
        ? prev.bookmarkedOpportunityIds.filter((id) => id !== opportunityId)
        : [...prev.bookmarkedOpportunityIds, opportunityId];

      return { ...prev, bookmarkedOpportunityIds: nextBookmarks };
    });
  }, []);

  const toggleChecklist = useCallback((itemId: string) => {
    if (!VALID_CHECKLIST_IDS.has(itemId)) return;

    setState((prev) => {
      const exists = prev.completedChecklistIds.includes(itemId);
      const nextChecklist = exists
        ? prev.completedChecklistIds.filter((id) => id !== itemId)
        : [...prev.completedChecklistIds, itemId];

      return { ...prev, completedChecklistIds: nextChecklist };
    });
  }, []);

  const joinSquad = useCallback((squadId: string) => {
    if (!VALID_SQUAD_IDS.has(squadId)) return;

    setState((prev) => (prev.joinedSquadId === squadId ? prev : { ...prev, joinedSquadId: squadId }));
  }, []);

  const leaveSquad = useCallback(() => {
    setState((prev) => (prev.joinedSquadId === null ? prev : { ...prev, joinedSquadId: null }));
  }, []);

  const resetAll = useCallback(() => {
    setState(createDefaultState());
  }, []);

  const derived = useMemo(() => {
    const xp = totalXp(state.completedTrackIds, tracks);
    return {
      totalXp: xp,
      rank: rankFor(xp),
      nextRank: nextRank(xp),
      categoryProgress: categoryProgress(state.completedTrackIds, tracks),
      globalReadiness: globalReadiness(opportunities, state, checklist.length),
      squadRanking: squadRanking(state, squads, tracks),
    };
  }, [state]);

  const t = useCallback(
    (key: TranslationKey): string => translations[state.language][key],
    [state.language],
  );

  const L = useCallback(
    (text: LocalizedText): string => text[state.language],
    [state.language],
  );

  const value = useMemo<AppContextValue>(
    () => ({
      state,
      setProfile,
      setLanguage,
      toggleStep,
      completeTrack,
      toggleBookmark,
      toggleChecklist,
      joinSquad,
      leaveSquad,
      resetAll,
      ...derived,
      t,
      L,
    }),
    [
      state,
      setProfile,
      setLanguage,
      toggleStep,
      completeTrack,
      toggleBookmark,
      toggleChecklist,
      joinSquad,
      leaveSquad,
      resetAll,
      derived,
      t,
      L,
    ],
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}
