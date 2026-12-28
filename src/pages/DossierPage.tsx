import { useMemo, useState } from 'react';
import {
  Bookmark,
  Compass,
  FileCheck2,
  Trash2,
  UserCircle2,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { DossierCard } from '../components/dossier/DossierCard';
import { GlobalChecklist } from '../components/dossier/GlobalChecklist';
import { ReadinessRing } from '../components/dossier/ReadinessRing';
import { VisaStamp } from '../components/dossier/VisaStamp';
import {
  Badge,
  Button,
  Card,
  Modal,
  ProgressBar,
  Toast,
  type ToastTone,
} from '../components/ui';
import { checklist } from '../data/checklist';
import { opportunities } from '../data/opportunities';
import { squads } from '../data/squads';
import { tracks } from '../data/tracks';
import { useApp } from '../hooks/useApp';
import type { Category, Opportunity } from '../types';
import { readinessScore } from '../utils/progress';

interface ToastNotice {
  message: string;
  tone: ToastTone;
}

const CATEGORY_ORDER: readonly Category[] = [
  'technology',
  'language',
  'leadership',
];

export function DossierPage() {
  const {
    state,
    totalXp,
    rank,
    nextRank,
    categoryProgress,
    globalReadiness,
    resetAll,
    t,
    L,
  } = useApp();

  const [resetModalOpen, setResetModalOpen] = useState(false);
  const [notice, setNotice] = useState<ToastNotice | null>(null);

  const opportunityById = useMemo(() => {
    const map = new Map<string, Opportunity>();
    for (const item of opportunities) {
      map.set(item.id, item);
    }
    return map;
  }, []);

  const joinedSquadName = useMemo(() => {
    if (!state.joinedSquadId) return null;
    return squads.find((squad) => squad.id === state.joinedSquadId)?.name ?? null;
  }, [state.joinedSquadId]);

  const bookmarkedOpportunities = useMemo(() => {
    const list: Opportunity[] = [];
    for (const id of state.bookmarkedOpportunityIds) {
      const found = opportunityById.get(id);
      if (found) list.push(found);
    }
    return list;
  }, [state.bookmarkedOpportunityIds, opportunityById]);

  const unlockedStampCount = useMemo(
    () =>
      tracks.filter((track) => Boolean(state.completedTrackIds[track.id])).length,
    [state.completedTrackIds],
  );

  const numberFormatter = useMemo(
    () => new Intl.NumberFormat(state.language === 'id' ? 'id-ID' : 'en-US'),
    [state.language],
  );

  const categoryLabels: Record<Category, string> = {
    technology: t('category.technology'),
    language: t('category.language'),
    leadership: t('category.leadership'),
  };

  function handleConfirmReset() {
    resetAll();
    setResetModalOpen(false);
    setNotice({
      message: L({
        id: 'Seluruh data di perangkat ini berhasil dihapus.',
        en: 'All data on this device has been cleared.',
      }),
      tone: 'warning',
    });
  }

  return (
    <div className="space-y-6">
      <Card as="section" accent="navy" padding="lg">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="min-w-0 max-w-2xl">
            <div className="flex flex-wrap items-center gap-2">
              <Badge tone="navy" icon={<FileCheck2 className="h-3.5 w-3.5" />}>
                {t('dossier.heading')}
              </Badge>
              <Badge tone="amber">{t('common.sample')}</Badge>
            </div>
            <h1 className="mt-3 font-heading text-2xl font-bold text-ink sm:text-3xl">
              {t('dossier.heading')}
            </h1>
            <p className="mt-2 text-sm leading-relaxed text-ink-muted sm:text-base">
              {L({
                id: 'Pantau progres kesiapan, koleksi Visa Stamp, dan kelengkapan dokumenmu. Semua data tersimpan di perangkat ini.',
                en: 'Track your readiness score, Visa Stamp collection, and document checklist. All data is stored on this device.',
              })}
            </p>
          </div>
        </div>
      </Card>

      {state.profile === null ? (
        <Card
          as="section"
          accent="leadership"
          className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between"
        >
          <div className="flex items-start gap-3">
            <span
              aria-hidden="true"
              className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-control bg-amber-light text-amber-ink"
            >
              <UserCircle2 className="h-5 w-5" />
            </span>
            <div>
              <h2 className="font-heading text-base font-bold text-ink">
                {L({
                  id: 'Lengkapi profil penjelajahmu',
                  en: 'Complete your explorer profile',
                })}
              </h2>
              <p className="mt-0.5 text-sm leading-relaxed text-ink-muted">
                {L({
                  id: 'Tambahkan nama, sekolah, dan minat agar nomor dossier serta rekomendasi belajarmu tampil sesuai profil.',
                  en: 'Add your name, school, and interests so your dossier number and learning focus match your profile.',
                })}
              </p>
            </div>
          </div>
          <Link
            to="/explore"
            className="inline-flex min-h-11 shrink-0 items-center justify-center rounded-control bg-navy px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-navy-light focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky motion-reduce:transition-none"
          >
            {t('home.exploreCta')}
          </Link>
        </Card>
      ) : null}

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="min-w-0 lg:col-span-2">
          <DossierCard
            profile={state.profile}
            xp={totalXp}
            rank={rank}
            nextRank={nextRank}
            joinedSquadName={joinedSquadName}
            unlockedStampCount={unlockedStampCount}
            totalStampCount={tracks.length}
          />
        </div>

        <Card
          as="section"
          accent="language"
          className="flex flex-col items-center justify-center gap-3"
        >
          <ReadinessRing
            score={globalReadiness}
            label={t('dossier.globalReadiness')}
            subtitle={L({
              id: '70% action track · 30% dokumen global',
              en: '70% action tracks · 30% global documents',
            })}
            size="lg"
            tone="teal"
          />
        </Card>
      </div>

      <Card as="section" accent="technology">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2.5">
            <Bookmark className="h-5 w-5 text-sky-dark" aria-hidden="true" />
            <h2 className="font-heading text-lg font-bold text-ink sm:text-xl">
              {L({
                id: 'Kesiapan peluang yang di-bookmark',
                en: 'Bookmarked opportunity readiness',
              })}
            </h2>
          </div>
          <Badge tone="sky" mono>
            {bookmarkedOpportunities.length}
          </Badge>
        </div>

        {bookmarkedOpportunities.length === 0 ? (
          <div className="mt-4 flex flex-col items-start gap-4 rounded-control border border-dashed border-slate-300 bg-paper p-5 sm:flex-row sm:items-center sm:justify-between">
            <div className="space-y-1">
              <p className="text-sm font-semibold text-ink">
                {t('dossier.emptyBookmarks')}
              </p>
              <p className="text-xs leading-relaxed text-ink-muted">
                {L({
                  id: 'Buka halaman Jelajahi peluang untuk menandai peluang yang sedang kamu siapkan.',
                  en: 'Open Explore opportunities to bookmark programs you are preparing for.',
                })}
              </p>
            </div>
            <Link
              to="/explore"
              className="inline-flex min-h-11 shrink-0 items-center justify-center gap-2 rounded-control bg-navy px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-navy-light focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky motion-reduce:transition-none"
            >
              <Compass className="h-4 w-4" aria-hidden="true" />
              <span>{t('home.exploreCta')}</span>
            </Link>
          </div>
        ) : (
          <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {bookmarkedOpportunities.map((opportunity) => {
              const score = readinessScore(opportunity, state, checklist.length);
              const doneTrackCount = opportunity.trackIds.filter((id) =>
                Boolean(state.completedTrackIds[id]),
              ).length;

              return (
                <div
                  key={opportunity.id}
                  data-testid={`bookmark-readiness-${opportunity.id}`}
                  className="flex flex-col items-center gap-3 rounded-card border border-line bg-paper p-4"
                >
                  <Badge tone="neutral" mono>
                    {opportunity.countryCode}
                  </Badge>
                  <ReadinessRing
                    score={score}
                    label={L(opportunity.title)}
                    subtitle={L({
                      id: `${doneTrackCount}/${opportunity.trackIds.length} track selesai`,
                      en: `${doneTrackCount}/${opportunity.trackIds.length} tracks done`,
                    })}
                    size="md"
                    tone="sky"
                  />
                </div>
              );
            })}
          </div>
        )}
      </Card>

      <Card as="section">
        <h2 className="font-heading text-lg font-bold text-ink sm:text-xl">
          {L({ id: 'Progres per kategori', en: 'Progress by category' })}
        </h2>
        <div className="mt-4 grid gap-4 md:grid-cols-3">
          {CATEGORY_ORDER.map((category) => {
            const prog = categoryProgress[category];
            const safeMax = prog.total > 0 ? prog.total : 1;

            return (
              <div
                key={category}
                className="rounded-control border border-line bg-paper p-3.5"
              >
                <div className="mb-2 flex items-center justify-between gap-2">
                  <span className="text-sm font-semibold text-ink">
                    {categoryLabels[category]}
                  </span>
                  <span className="font-mono text-xs font-semibold text-ink-muted">
                    {prog.done}/{prog.total}
                  </span>
                </div>
                <ProgressBar
                  category={category}
                  value={prog.done}
                  max={safeMax}
                  size="sm"
                  label={categoryLabels[category]}
                  showValue
                />
              </div>
            );
          })}
        </div>
      </Card>

      <Card as="section" accent="leadership">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="font-heading text-lg font-bold text-ink sm:text-xl">
              {t('dossier.visaStamps')}
            </h2>
            <p className="mt-0.5 text-sm text-ink-muted">
              {L({
                id: 'Pilih stempel terkunci untuk membuka langkah persiapan track terkait.',
                en: 'Select a locked stamp to open the preparation steps for its track.',
              })}
            </p>
          </div>
          <Badge tone="amber" mono>
            {unlockedStampCount}/{tracks.length}
          </Badge>
        </div>

        <ul className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
          {tracks.map((track) => {
            const completedAt = state.completedTrackIds[track.id];
            const unlocked = Boolean(completedAt);
            const countryCode = opportunityById.get(track.opportunityId)?.countryCode;

            return (
              <li key={track.id} className="min-w-0">
                <Link
                  to={`/tracks/${track.id}`}
                  aria-label={
                    unlocked
                      ? `${L(track.title)} — ${L({ id: 'Selesai', en: 'Claimed' })}`
                      : `${L(track.title)} — ${L({ id: 'Terkunci, buka action track', en: 'Locked, open action track' })}`
                  }
                  className={[
                    'flex h-full min-h-11 flex-col items-center gap-2 rounded-card border p-3 text-center transition-colors motion-reduce:transition-none',
                    'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky',
                    unlocked
                      ? 'border-line bg-surface hover:border-navy/40'
                      : 'border-dashed border-slate-300 bg-paper hover:border-navy/40 hover:bg-surface-muted',
                  ].join(' ')}
                >
                  <VisaStamp
                    track={track}
                    countryCode={countryCode}
                    unlocked={unlocked}
                    completedAt={completedAt}
                    size="sm"
                  />
                  <span className="line-clamp-2 break-words text-xs font-medium leading-snug text-ink">
                    {L(track.title)}
                  </span>
                  <span className="mt-auto font-mono text-[11px] font-semibold text-ink-muted">
                    {numberFormatter.format(track.xp)} {t('common.xp')}
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </Card>

      <GlobalChecklist />

      <Card
        as="section"
        className="flex flex-col gap-4 border-red-200 bg-surface sm:flex-row sm:items-center sm:justify-between"
      >
        <div>
          <h2 className="font-heading text-base font-bold text-ink">
            {L({ id: 'Kelola data lokal', en: 'Manage local data' })}
          </h2>
          <p className="mt-0.5 text-sm text-ink-muted">
            {L({
              id: 'Menghapus data akan mengosongkan profil, progres track, stempel, bookmark, squad, dan checklist dari perangkat ini.',
              en: 'Clearing data removes your profile, track progress, stamps, bookmarks, squad, and checklist from this device.',
            })}
          </p>
        </div>

        <Button
          variant="danger"
          leftIcon={<Trash2 className="h-4 w-4" />}
          onClick={() => setResetModalOpen(true)}
        >
          {L({ id: 'Hapus data di perangkat ini', en: 'Clear data on this device' })}
        </Button>
      </Card>

      <Modal
        open={resetModalOpen}
        onClose={() => setResetModalOpen(false)}
        title={L({
          id: 'Hapus semua data di perangkat ini?',
          en: 'Clear all data on this device?',
        })}
        description={L({
          id: 'Tindakan ini tidak bisa dibatalkan. Profil, XP, Visa Stamp, squad, bookmark, dan checklist akan kembali kosong.',
          en: 'This action cannot be undone. Your profile, XP, Visa Stamps, squad, bookmarks, and checklist will be reset.',
        })}
        closeLabel={t('common.close')}
        footer={
          <>
            <Button variant="ghost" onClick={() => setResetModalOpen(false)}>
              {t('common.cancel')}
            </Button>
            <Button variant="danger" onClick={handleConfirmReset}>
              {L({ id: 'Ya, hapus data', en: 'Yes, clear data' })}
            </Button>
          </>
        }
      >
        <p className="text-sm leading-relaxed text-ink-muted">
          {L({
            id: 'Gunakan opsi ini jika kamu ingin memulai ulang simulasi dari awal di browser ini.',
            en: 'Use this option if you want to restart the simulation from scratch in this browser.',
          })}
        </p>
      </Modal>

      <Toast
        message={notice?.message ?? null}
        tone={notice?.tone ?? 'info'}
        dismissLabel={t('common.close')}
        onDismiss={() => setNotice(null)}
      />
    </div>
  );
}

export default DossierPage;
