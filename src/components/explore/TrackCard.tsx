import { ArrowRight, CheckCircle2, Clock, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useApp } from '../../hooks/useApp';
import type { ActionTrack, Difficulty } from '../../types';
import { Badge, Card } from '../ui';

export interface TrackCardProps {
  track: ActionTrack;
}

const DIFFICULTY_LEVELS: Record<Difficulty, number> = {
  easy: 1,
  medium: 2,
  hard: 3,
};

export function TrackCard({ track }: TrackCardProps) {
  const { state, t, L } = useApp();
  const isCompleted = Boolean(state.completedTrackIds[track.id]);
  const isRecommended =
    !isCompleted &&
    Boolean(state.profile?.interests.includes(track.category));
  const dotsFilled = DIFFICULTY_LEVELS[track.difficulty];
  const categoryLabel = t(`category.${track.category}`);
  const difficultyLabel = t(`difficulty.${track.difficulty}`);

  return (
    <Card
      as="article"
      accent={track.category}
      padding="sm"
      className="flex h-full flex-col justify-between gap-4"
    >
      <div className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <Badge category={track.category}>{categoryLabel}</Badge>
          {isCompleted ? (
            <Badge
              tone="teal"
              icon={<CheckCircle2 className="h-3.5 w-3.5" />}
            >
              {t('track.claimed')}
            </Badge>
          ) : isRecommended ? (
            <Badge tone="amber" icon={<Sparkles className="h-3.5 w-3.5" />}>
              {L({ id: 'Cocok untukmu', en: 'Recommended' })}
            </Badge>
          ) : null}
        </div>

        <div>
          <h3 className="font-heading text-base font-bold leading-snug text-ink">
            {L(track.title)}
          </h3>
          <p className="mt-1.5 text-sm leading-relaxed text-ink-muted">
            {L(track.objective)}
          </p>
        </div>
      </div>

      <div className="space-y-3 border-t border-line pt-3">
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-ink-muted">
          <span
            className="inline-flex items-center gap-1.5"
            aria-label={`${t('explore.difficultyFilter')}: ${difficultyLabel}`}
          >
            <span className="inline-flex items-center gap-0.5" aria-hidden="true">
              {[1, 2, 3].map((level) => (
                <span
                  key={level}
                  className={[
                    'h-2 w-2 rounded-full',
                    level <= dotsFilled ? 'bg-navy' : 'bg-line',
                  ].join(' ')}
                />
              ))}
            </span>
            <span>{difficultyLabel}</span>
          </span>

          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1 font-mono">
              <Clock className="h-3.5 w-3.5" aria-hidden="true" />
              <span>
                {track.durationMinutes}{' '}
                {L({ id: 'mnt', en: 'min' })}
              </span>
            </span>
            <Badge tone="amber" mono>
              {track.xp} {t('common.xp')}
            </Badge>
          </div>
        </div>

        <Link
          to={`/tracks/${track.id}`}
          className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-control border border-line bg-paper px-4 py-2 text-sm font-semibold text-navy transition-colors hover:border-navy/40 hover:bg-surface-muted motion-reduce:transition-none"
        >
          <span>
            {isCompleted
              ? L({ id: 'Lihat track', en: 'View track' })
              : L({ id: 'Buka track', en: 'Open track' })}
          </span>
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>
    </Card>
  );
}
