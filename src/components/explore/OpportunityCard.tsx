import { Bookmark } from 'lucide-react';
import { useApp } from '../../hooks/useApp';
import type { ActionTrack, Country, Opportunity } from '../../types';
import { Badge, Card } from '../ui';
import { TrackCard } from './TrackCard';

export interface OpportunityCardProps {
  opportunity: Opportunity;
  country: Country;
  tracks: ActionTrack[];
}

export function OpportunityCard({
  opportunity,
  country,
  tracks,
}: OpportunityCardProps) {
  const { state, toggleBookmark, t, L } = useApp();
  const isBookmarked = state.bookmarkedOpportunityIds.includes(opportunity.id);
  const completedCount = opportunity.trackIds.filter((id) =>
    Boolean(state.completedTrackIds[id]),
  ).length;
  const typeLabel = t(`opportunityType.${opportunity.type}`);

  return (
    <Card as="article" accent="navy" className="space-y-4">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div className="space-y-2">
          <div className="flex flex-wrap items-center gap-2">
            <Badge tone="navy">{typeLabel}</Badge>
            <Badge tone="neutral" mono>
              {country.code} · {country.city}
            </Badge>
            <Badge tone="teal" mono>
              {completedCount}/{opportunity.trackIds.length}{' '}
              {L({ id: 'selesai', en: 'done' })}
            </Badge>
          </div>
          <h2 className="font-heading text-xl font-bold text-ink">
            {L(opportunity.title)}
          </h2>
          <p className="max-w-3xl text-sm leading-relaxed text-ink-muted">
            {L(opportunity.summary)}
          </p>
        </div>

        <button
          type="button"
          onClick={() => toggleBookmark(opportunity.id)}
          aria-pressed={isBookmarked}
          aria-label={L({
            id: isBookmarked
              ? `Hapus bookmark ${L(opportunity.title)}`
              : `Bookmark ${L(opportunity.title)}`,
            en: isBookmarked
              ? `Remove bookmark ${L(opportunity.title)}`
              : `Bookmark ${L(opportunity.title)}`,
          })}
          className={[
            'inline-flex min-h-11 shrink-0 items-center justify-center gap-2 self-start rounded-control border px-4 py-2 text-sm font-semibold transition-colors motion-reduce:transition-none',
            isBookmarked
              ? 'border-amber bg-amber-light text-amber-ink'
              : 'border-line bg-paper text-navy hover:border-navy/40 hover:bg-surface-muted',
          ].join(' ')}
        >
          <Bookmark
            className="h-4 w-4 shrink-0"
            fill={isBookmarked ? 'currentColor' : 'none'}
            aria-hidden="true"
          />
          <span>
            {isBookmarked
              ? L({ id: 'Tersimpan', en: 'Saved' })
              : L({ id: 'Bookmark', en: 'Bookmark' })}
          </span>
        </button>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
        {tracks.map((track) => (
          <TrackCard key={track.id} track={track} />
        ))}
      </div>
    </Card>
  );
}
