import type { ActionTrack, Squad, UserState } from '../types';
import { totalXp } from './progress';

export interface RankedSquad extends Squad {
  xp: number;
  isJoined: boolean;
}

const nonNegativeFinite = (value: number): number =>
  Number.isFinite(value) && value > 0 ? value : 0;

export function squadRanking(
  state: Pick<UserState, 'joinedSquadId' | 'completedTrackIds'>,
  squads: readonly Squad[],
  tracks: readonly ActionTrack[],
): RankedSquad[] {
  const userXp = totalXp(state.completedTrackIds, tracks);

  return squads
    .map((squad) => {
      const isJoined = state.joinedSquadId === squad.id;
      const baseXp = nonNegativeFinite(squad.baseXp);
      const baseMembers = nonNegativeFinite(squad.memberCount);

      return {
        ...squad,
        xp: baseXp + (isJoined ? userXp : 0),
        memberCount: baseMembers + (isJoined ? 1 : 0),
        isJoined,
      };
    })
    .sort((a, b) => {
      if (b.xp !== a.xp) return b.xp - a.xp;
      if (b.memberCount !== a.memberCount) return b.memberCount - a.memberCount;
      return a.name.localeCompare(b.name);
    });
}
