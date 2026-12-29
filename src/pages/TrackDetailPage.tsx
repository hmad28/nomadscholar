import { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Clock,
  Globe2,
  MapPinOff,
  UserCircle2,
} from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import { ClaimPanel } from '../components/track/ClaimPanel';
import { CostCalculator } from '../components/track/CostCalculator';
import { StepChecklist } from '../components/track/StepChecklist';
import { Badge, Card, Toast } from '../components/ui';
import { countries } from '../data/countries';
import { opportunities } from '../data/opportunities';
import { tracks } from '../data/tracks';
import { useApp } from '../hooks/useApp';

export function TrackDetailPage() {
  const { id } = useParams<{ id: string }>();
  const { state, toggleStep, completeTrack, t, L } = useApp();
  const [justClaimed, setJustClaimed] = useState(false);
  const [toastOpen, setToastOpen] = useState(false);

  useEffect(() => {
    setJustClaimed(false);
    setToastOpen(false);
  }, [id]);

  const track = useMemo(
    () => tracks.find((item) => item.id === id) ?? null,
    [id],
  );
  const opportunity = useMemo(
    () =>
      track
        ? opportunities.find((item) => item.id === track.opportunityId) ?? null
        : null,
    [track],
  );
  const country = useMemo(
    () =>
      opportunity
        ? countries.find((item) => item.code === opportunity.countryCode) ?? null
        : null,
    [opportunity],
  );

  const nextTrack = useMemo(() => {
    if (!track) return null;
    const sameOpportunity = tracks.find(
      (item) =>
        item.id !== track.id &&
        item.opportunityId === track.opportunityId &&
        !state.completedTrackIds[item.id],
    );
    if (sameOpportunity) return sameOpportunity;

    return (
      tracks.find(
        (item) => item.id !== track.id && !state.completedTrackIds[item.id],
      ) ?? null
    );
  }, [track, state.completedTrackIds]);

  if (!track || !opportunity || !country) {
    return (
      <Card as="section" accent="leadership" padding="lg" className="mx-auto max-w-2xl">
        <div className="flex items-center gap-2">
          <Badge tone="amber" mono>
            404
          </Badge>
          <Badge tone="neutral">{t('track.heading')}</Badge>
        </div>
        <div className="mt-4 flex items-center gap-3">
          <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-control bg-amber-light text-amber-ink">
            <MapPinOff className="h-5 w-5" aria-hidden="true" />
          </span>
          <h1 className="font-heading text-2xl font-bold text-ink">
            {t('track.notFound')}
          </h1>
        </div>
        <p className="mt-3 text-sm leading-relaxed text-ink-muted">
          {L({
            id: 'Action track yang kamu cari tidak ditemukan. Kembali ke Explore untuk memilih track yang tersedia.',
            en: 'The action track you requested was not found. Return to Explore to pick an available track.',
          })}
        </p>
        <div className="mt-5">
          <Link
            to="/explore"
            className="inline-flex min-h-11 items-center gap-2 rounded-control bg-navy px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-navy-light motion-reduce:transition-none"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>{t('nav.explore')}</span>
          </Link>
        </div>
      </Card>
    );
  }

  const checkedStepIds = state.checkedStepIds[track.id] ?? [];
  const checkedSet = new Set(checkedStepIds);
  const allStepsChecked = track.steps.every((step) => checkedSet.has(step.id));
  const completedAt = state.completedTrackIds[track.id];
  const isCompleted = Boolean(completedAt);

  function handleClaim() {
    if (!track || !allStepsChecked || isCompleted) return;
    completeTrack(track.id);
    setJustClaimed(true);
    setToastOpen(true);
  }

  return (
    <div className="space-y-6">
      <div>
        <Link
          to={`/explore?country=${country.code}`}
          className="inline-flex min-h-11 items-center gap-2 rounded-control px-2 py-1.5 text-sm font-semibold text-navy transition-colors hover:bg-surface-muted motion-reduce:transition-none"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>{t('common.back')}</span>
        </Link>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,1.65fr)_minmax(0,1fr)] lg:items-start">
        <div className="space-y-6">
          <Card as="section" accent={track.category} padding="lg">
            <div className="flex flex-wrap items-center gap-2">
              <Badge category={track.category}>
                {t(`category.${track.category}`)}
              </Badge>
              <Badge tone="neutral">
                {t(`difficulty.${track.difficulty}`)}
              </Badge>
              <Badge tone="neutral" mono>
                <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                {track.durationMinutes} {t('common.minutes')}
              </Badge>
              <Badge tone="amber" mono>
                {track.xp} {t('common.xp')}
              </Badge>
            </div>

            <h1 className="mt-3 font-heading text-2xl font-bold text-ink sm:text-3xl">
              {L(track.title)}
            </h1>

            <div className="mt-3 rounded-control border border-line bg-paper p-3.5">
              <p className="text-xs font-semibold uppercase tracking-wide text-ink-muted">
                {t('track.objective')}
              </p>
              <p className="mt-1 text-sm leading-relaxed text-ink">
                {L(track.objective)}
              </p>
            </div>
          </Card>

          {!state.profile ? (
            <Card as="section" className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-start gap-3">
                <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-control bg-amber-light text-amber-ink">
                  <UserCircle2 className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-sm font-semibold text-ink">
                    {L({
                      id: 'Kamu menjelajah sebagai Explorer',
                      en: 'You are exploring as Explorer',
                    })}
                  </p>
                  <p className="text-xs text-ink-muted">
                    {L({
                      id: 'Progres track tetap tersimpan di perangkat ini dan bisa dilihat di Scholar Dossier.',
                      en: 'Your track progress is saved on this device and visible in Scholar Dossier.',
                    })}
                  </p>
                </div>
              </div>
              <Link
                to="/dossier"
                className="inline-flex min-h-11 shrink-0 items-center justify-center rounded-control border border-line bg-paper px-4 py-2 text-sm font-semibold text-navy transition-colors hover:bg-surface-muted motion-reduce:transition-none"
              >
                {t('home.dossierCta')}
              </Link>
            </Card>
          ) : null}

          <StepChecklist
            track={track}
            checkedStepIds={checkedStepIds}
            isCompleted={isCompleted}
            onToggleStep={(stepId) => toggleStep(track.id, stepId)}
          />

          {track.widget === 'cost-calculator' ? (
            <CostCalculator defaultCountryId={country.code} />
          ) : null}

          {track.widget === 'culture-coach' ? (
            <Card as="section" accent="language" className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <Globe2 className="h-5 w-5 text-teal" aria-hidden="true" />
                  <h2 className="font-heading text-lg font-bold text-ink">
                    {t('home.cultureHeading')} · {L(country.name)}
                  </h2>
                </div>
                <Badge tone="teal">{t('culture.phrases')}</Badge>
              </div>
              <p className="text-sm text-ink-muted">
                {L({
                  id: 'Pelajari frasa penting terkurasi untuk negara tujuan sebelum menyelesaikan track ini.',
                  en: 'Review curated essential phrases for your destination country before completing this track.',
                })}
              </p>
              <ul className="grid gap-3 sm:grid-cols-2">
                {country.phrases.map((phrase) => (
                  <li
                    key={phrase.text}
                    className="rounded-control border border-line bg-paper p-3.5"
                  >
                    <p className="font-heading text-base font-bold text-ink">
                      {phrase.text}
                    </p>
                    <p className="mt-0.5 font-mono text-xs text-teal-ink">
                      {t('culture.pronunciation')}: {phrase.pronunciation}
                    </p>
                    <p className="mt-1.5 text-sm text-ink-muted">
                      {L(phrase.meaning)}
                    </p>
                  </li>
                ))}
              </ul>
            </Card>
          ) : null}

          {nextTrack ? (
            <Card as="section" className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wide text-ink-muted">
                  {L({ id: 'Track berikutnya', en: 'Next track' })}
                </p>
                <p className="mt-0.5 font-heading text-base font-bold text-ink">
                  {L(nextTrack.title)}
                </p>
              </div>
              <Link
                to={`/tracks/${nextTrack.id}`}
                className="inline-flex min-h-11 shrink-0 items-center justify-center gap-2 rounded-control border border-line bg-paper px-4 py-2 text-sm font-semibold text-navy transition-colors hover:bg-surface-muted motion-reduce:transition-none"
              >
                <span>{L({ id: 'Buka track', en: 'Open track' })}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </Card>
          ) : null}
        </div>

        <ClaimPanel
          track={track}
          opportunity={opportunity}
          country={country}
          allStepsChecked={allStepsChecked}
          isCompleted={isCompleted}
          completedAt={completedAt}
          justClaimed={justClaimed}
          onClaim={handleClaim}
        />
      </div>

      <Toast
        message={toastOpen ? t('toast.trackCompleted') : null}
        tone="success"
        xpDelta={track.xp}
        dismissLabel={t('common.close')}
        onDismiss={() => setToastOpen(false)}
      />
    </div>
  );
}
