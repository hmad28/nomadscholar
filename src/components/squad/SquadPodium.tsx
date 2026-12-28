import { Award, Medal, Target, Trophy, Users } from 'lucide-react';
import { useApp } from '../../hooks/useApp';
import type { LocalizedText } from '../../types';
import type { RankedSquad } from '../../utils/squads';
import { Badge, Button, Card } from '../ui';

export interface SquadPodiumProps {
  squads: readonly RankedSquad[];
  opportunityTitles: ReadonlyMap<string, LocalizedText>;
  onJoin: (squadId: string) => void;
  onLeave: () => void;
}

const RANK_STYLE = [
  {
    rankLabel: '#1',
    accent: 'leadership' as const,
    badgeTone: 'amber' as const,
    desktopOrder: 'md:order-2 md:-mt-3',
    iconClass: 'text-amber-ink',
    Icon: Trophy,
  },
  {
    rankLabel: '#2',
    accent: 'navy' as const,
    badgeTone: 'navy' as const,
    desktopOrder: 'md:order-1 md:mt-2',
    iconClass: 'text-navy',
    Icon: Medal,
  },
  {
    rankLabel: '#3',
    accent: 'language' as const,
    badgeTone: 'teal' as const,
    desktopOrder: 'md:order-3 md:mt-2',
    iconClass: 'text-teal-ink',
    Icon: Award,
  },
];

export function SquadPodium({
  squads,
  opportunityTitles,
  onJoin,
  onLeave,
}: SquadPodiumProps) {
  const { state, t, L } = useApp();
  const topThree = squads.slice(0, 3);

  if (topThree.length === 0) {
    return null;
  }

  const numberFormatter = new Intl.NumberFormat(
    state.language === 'id' ? 'id-ID' : 'en-US',
  );

  return (
    <section aria-label={L({ id: 'Podium 3 besar squad', en: 'Top 3 squads podium' })}>
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <h2 className="font-heading text-lg font-bold text-ink sm:text-xl">
          {L({ id: 'Podium 3 Besar', en: 'Top 3 Podium' })}
        </h2>
        <Badge tone="neutral">{t('common.sample')}</Badge>
      </div>

      <ol className="grid gap-4 md:grid-cols-3 md:items-stretch">
        {topThree.map((squad, index) => {
          const style = RANK_STYLE[index] ?? RANK_STYLE[2];
          const RankIcon = style.Icon;
          const targetTitle = opportunityTitles.get(squad.targetOpportunityId);

          return (
            <li
              key={squad.id}
              className={['min-w-0', style.desktopOrder].join(' ')}
            >
              <Card
                as="article"
                accent={style.accent}
                className={[
                  'flex h-full flex-col justify-between gap-4',
                  squad.isJoined ? 'ring-2 ring-sky ring-offset-2 ring-offset-paper' : '',
                ]
                  .filter(Boolean)
                  .join(' ')}
              >
                <div className="space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <Badge
                      tone={style.badgeTone}
                      mono
                      icon={<RankIcon className="h-3.5 w-3.5" />}
                    >
                      {style.rankLabel}
                    </Badge>
                    {squad.isJoined ? (
                      <Badge tone="sky">{t('squads.yourSquad')}</Badge>
                    ) : null}
                  </div>

                  <div>
                    <h3 className="break-words font-heading text-lg font-bold text-ink">
                      {squad.name}
                    </h3>
                    <p className="mt-1 break-words text-xs leading-relaxed text-ink-muted">
                      {squad.schools.join(' · ')}
                    </p>
                  </div>

                  <div className="rounded-control border border-line bg-paper p-3 text-xs text-ink-muted">
                    <p className="flex items-start gap-2">
                      <Target
                        className="mt-0.5 h-3.5 w-3.5 shrink-0 text-navy"
                        aria-hidden="true"
                      />
                      <span className="break-words font-medium text-ink">
                        {targetTitle
                          ? L(targetTitle)
                          : L({ id: 'Target umum', en: 'General target' })}
                      </span>
                    </p>
                  </div>
                </div>

                <div className="space-y-3 border-t border-line pt-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 text-xs text-ink-muted">
                      <Users className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span className="font-mono font-semibold text-ink">
                        {numberFormatter.format(squad.memberCount)}
                      </span>
                      <span>{L({ id: 'anggota', en: 'members' })}</span>
                    </span>
                    <span className="font-mono text-base font-bold text-navy">
                      {numberFormatter.format(squad.xp)} {t('common.xp')}
                    </span>
                  </div>

                  <Button
                    size="sm"
                    fullWidth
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
              </Card>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
