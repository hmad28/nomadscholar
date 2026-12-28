import { Award, CheckCircle2, Lock } from 'lucide-react';
import { Link } from 'react-router-dom';
import { checklist } from '../../data/checklist';
import { useApp } from '../../hooks/useApp';
import type { ActionTrack, Country, Opportunity } from '../../types';
import { readinessScore } from '../../utils/progress';
import { VisaStamp } from '../dossier/VisaStamp';
import { Badge, Button, Card, ProgressBar } from '../ui';

export interface ClaimPanelProps {
  track: ActionTrack;
  opportunity: Opportunity;
  country: Country;
  allStepsChecked: boolean;
  isCompleted: boolean;
  completedAt?: string;
  justClaimed: boolean;
  onClaim: () => void;
}

export function ClaimPanel({
  track,
  opportunity,
  country,
  allStepsChecked,
  isCompleted,
  completedAt,
  justClaimed,
  onClaim,
}: ClaimPanelProps) {
  const { state, t, L } = useApp();

  const currentReadiness = readinessScore(opportunity, state, checklist.length);
  const projectedReadiness = isCompleted
    ? currentReadiness
    : readinessScore(
        opportunity,
        {
          completedTrackIds: {
            ...state.completedTrackIds,
            [track.id]: 'preview',
          },
          completedChecklistIds: state.completedChecklistIds,
        },
        checklist.length,
      );

  return (
    <aside className="lg:sticky lg:top-20">
      <Card as="section" accent="navy" className="space-y-4">
      <div className="space-y-1.5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <Badge tone="neutral" mono>
            {country.code} · {country.city}
          </Badge>
          <Badge tone="amber" mono>
            +{track.xp} {t('common.xp')}
          </Badge>
        </div>
        <h2 className="font-heading text-base font-bold text-ink">
          {L(opportunity.title)}
        </h2>
        <p className="text-xs leading-relaxed text-ink-muted">
          {L(opportunity.summary)}
        </p>
      </div>

      <div className="flex justify-center rounded-control border border-line bg-paper py-4">
        <VisaStamp
          track={track}
          countryCode={country.code}
          unlocked={isCompleted}
          completedAt={completedAt}
          animateClaim={justClaimed}
          size="md"
        />
      </div>

      <div className="space-y-2 rounded-control border border-line bg-paper p-3.5">
        <div className="flex items-center justify-between gap-2 text-xs">
          <span className="font-semibold text-ink">
            {t('dossier.readiness')}
          </span>
          <span className="font-mono font-bold text-navy">
            {isCompleted
              ? `${currentReadiness}%`
              : `${currentReadiness}% → ${projectedReadiness}%`}
          </span>
        </div>
        <ProgressBar
          tone={isCompleted ? 'teal' : 'amber'}
          label={t('dossier.readiness')}
          value={projectedReadiness}
          max={100}
        />
      </div>

      {isCompleted ? (
        <div className="space-y-2.5">
          <div className="flex items-center justify-center gap-2 rounded-control border border-teal-border bg-teal-light px-4 py-2.5 text-sm font-semibold text-teal-ink">
            <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{t('track.claimed')}</span>
          </div>
          <Link
            to="/dossier"
            className="inline-flex min-h-11 w-full items-center justify-center rounded-control border border-line bg-surface px-4 py-2 text-sm font-semibold text-navy transition-colors hover:bg-surface-muted motion-reduce:transition-none"
          >
            {t('home.dossierCta')}
          </Link>
        </div>
      ) : (
        <div className="space-y-2">
          <Button
            variant="primary"
            fullWidth
            disabled={!allStepsChecked}
            onClick={onClaim}
            leftIcon={
              allStepsChecked ? (
                <Award className="h-4 w-4" />
              ) : (
                <Lock className="h-4 w-4" />
              )
            }
          >
            {t('track.claim')}
          </Button>
          {!allStepsChecked ? (
            <p className="text-center text-xs text-ink-muted">
              {L({
                id: 'Centang semua langkah persiapan untuk membuka klaim Visa Stamp.',
                en: 'Check all preparation steps to unlock Visa Stamp claiming.',
              })}
            </p>
          ) : null}
        </div>
      )}
      </Card>
    </aside>
  );
}
