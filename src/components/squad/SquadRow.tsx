import { Target, Users } from 'lucide-react';
import { useApp } from '../../hooks/useApp';
import type { LocalizedText } from '../../types';
import type { RankedSquad } from '../../utils/squads';
import { Badge, Button } from '../ui';

export interface SquadRowProps {
  rank: number;
  squad: RankedSquad;
  targetTitle?: LocalizedText;
  onJoin: (squadId: string) => void;
  onLeave: () => void;
}

export function SquadRow({
  rank,
  squad,
  targetTitle,
  onJoin,
  onLeave,
}: SquadRowProps) {
  const { state, t, L } = useApp();
  const numberFormatter = new Intl.NumberFormat(
    state.language === 'id' ? 'id-ID' : 'en-US',
  );

  const rankBadgeTone =
    rank === 1 ? 'amber' : rank === 2 ? 'navy' : rank === 3 ? 'teal' : 'neutral';

  return (
    <li
      data-testid={`squad-row-${squad.id}`}
      className={[
        'rounded-card border p-4 shadow-card transition-colors motion-reduce:transition-none',
        'lg:grid lg:grid-cols-[3.5rem_minmax(0,1.4fr)_minmax(0,1.2fr)_6rem_7rem_11.5rem] lg:items-center lg:gap-4',
        squad.isJoined
          ? 'border-sky bg-sky-light/50'
          : 'border-line bg-surface',
      ].join(' ')}
    >
      <div className="flex items-center justify-between gap-2 lg:justify-start">
        <Badge tone={rankBadgeTone} mono>
          #{rank}
        </Badge>
        {squad.isJoined ? (
          <Badge tone="sky" className="lg:hidden">
            {t('squads.yourSquad')}
          </Badge>
        ) : null}
      </div>

      <div className="mt-3 min-w-0 lg:mt-0">
        <div className="flex flex-wrap items-center gap-2">
          <h3 className="break-words font-heading text-base font-bold text-ink">
            {squad.name}
          </h3>
          {squad.isJoined ? (
            <Badge tone="sky" className="hidden lg:inline-flex">
              {t('squads.yourSquad')}
            </Badge>
          ) : null}
        </div>
        <p className="mt-0.5 break-words text-xs leading-relaxed text-ink-muted">
          {squad.schools.join(' · ')}
        </p>
      </div>

      <div className="mt-3 min-w-0 lg:mt-0">
        <p className="text-xs font-medium text-ink-muted lg:sr-only">
          {L({ id: 'Target peluang', en: 'Target opportunity' })}
        </p>
        <p className="mt-0.5 flex items-start gap-1.5 text-sm text-ink lg:mt-0">
          <Target
            className="mt-0.5 h-4 w-4 shrink-0 text-navy lg:hidden"
            aria-hidden="true"
          />
          <span className="break-words">
            {targetTitle
              ? L(targetTitle)
              : L({ id: 'Target umum', en: 'General target' })}
          </span>
        </p>
      </div>

      <div className="mt-3 flex items-center justify-between gap-4 border-t border-line pt-3 lg:contents">
        <div>
          <p className="text-xs font-medium text-ink-muted lg:sr-only">
            {L({ id: 'Anggota', en: 'Members' })}
          </p>
          <p className="mt-0.5 inline-flex items-center gap-1.5 font-mono text-sm font-semibold text-ink lg:mt-0">
            <Users
              className="h-4 w-4 shrink-0 text-ink-muted"
              aria-hidden="true"
            />
            {numberFormatter.format(squad.memberCount)}
          </p>
        </div>

        <div className="text-right lg:text-left">
          <p className="text-xs font-medium text-ink-muted lg:sr-only">
            {L({ id: 'Total XP', en: 'Total XP' })}
          </p>
          <p className="mt-0.5 font-mono text-sm font-bold text-navy lg:mt-0">
            {numberFormatter.format(squad.xp)} {t('common.xp')}
          </p>
        </div>
      </div>

      <div className="mt-3 lg:mt-0 lg:flex lg:justify-end">
        <Button
          size="sm"
          fullWidth
          className="lg:w-auto"
          variant={squad.isJoined ? 'ghost' : 'primary'}
          onClick={() => (squad.isJoined ? onLeave() : onJoin(squad.id))}
          aria-label={
            squad.isJoined
              ? `${t('squads.leave')} ${squad.name}`
              : `${t('squads.join')} ${squad.name}`
          }
        >
          {squad.isJoined ? t('squads.leave') : t('squads.join')}
        </Button>
      </div>
    </li>
  );
}
