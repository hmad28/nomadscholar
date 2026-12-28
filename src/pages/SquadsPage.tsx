import { useMemo, useState } from 'react';
import { UserCircle2, Users } from 'lucide-react';
import { Link } from 'react-router-dom';
import { SquadPodium } from '../components/squad/SquadPodium';
import { SquadRow } from '../components/squad/SquadRow';
import { Badge, Card, Toast, type ToastTone } from '../components/ui';
import { opportunities } from '../data/opportunities';
import { useApp } from '../hooks/useApp';
import type { LocalizedText } from '../types';

interface ToastNotice {
  message: string;
  tone: ToastTone;
}

export function SquadsPage() {
  const { state, squadRanking, joinSquad, leaveSquad, totalXp, t, L } = useApp();
  const [notice, setNotice] = useState<ToastNotice | null>(null);

  const opportunityTitles = useMemo(() => {
    const map = new Map<string, LocalizedText>();
    for (const item of opportunities) {
      map.set(item.id, item.title);
    }
    return map;
  }, []);

  const joinedSquad = useMemo(
    () => squadRanking.find((squad) => squad.isJoined) ?? null,
    [squadRanking],
  );

  const numberFormatter = useMemo(
    () => new Intl.NumberFormat(state.language === 'id' ? 'id-ID' : 'en-US'),
    [state.language],
  );

  function handleJoin(squadId: string) {
    const target = squadRanking.find((squad) => squad.id === squadId);
    if (!target) return;

    joinSquad(squadId);
    setNotice({
      message: `${t('toast.joinedSquad')} (${target.name})`,
      tone: 'success',
    });
  }

  function handleLeave() {
    leaveSquad();
    setNotice({
      message: t('toast.leftSquad'),
      tone: 'info',
    });
  }

  return (
    <div className="space-y-6">
      <Card as="section" accent="navy" padding="lg">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="min-w-0 max-w-2xl">
            <div className="flex flex-wrap items-center gap-2">
              <Badge tone="navy" icon={<Users className="h-3.5 w-3.5" />}>
                {t('squads.heading')}
              </Badge>
              <Badge tone="amber">{t('common.sample')}</Badge>
            </div>
            <h1 className="mt-3 font-heading text-2xl font-bold text-ink sm:text-3xl">
              {t('squads.heading')}
            </h1>
            <p className="mt-2 text-sm leading-relaxed text-ink-muted sm:text-base">
              {L({
                id: 'Gabung ke satu squad belajar untuk menyatukan XP dari action track yang sudah kamu selesaikan. Data squad dan XP dasar adalah contoh.',
                en: 'Join one study squad to combine XP from the action tracks you have completed. Squad names and base XP figures are samples.',
              })}
            </p>
          </div>

          <div className="flex w-full flex-col gap-2 rounded-control border border-line bg-paper p-3.5 sm:w-auto sm:min-w-52">
            <div className="flex items-center justify-between gap-4 text-xs text-ink-muted">
              <span>{L({ id: 'XP kamu', en: 'Your XP' })}</span>
              <span className="font-mono text-sm font-bold text-navy">
                {numberFormatter.format(totalXp)} {t('common.xp')}
              </span>
            </div>
            <div className="flex items-center justify-between gap-4 border-t border-line pt-2 text-xs text-ink-muted">
              <span>{t('squads.yourSquad')}</span>
              <span className="break-words text-right font-semibold text-ink">
                {joinedSquad
                  ? joinedSquad.name
                  : L({ id: 'Belum bergabung', en: 'Not joined yet' })}
              </span>
            </div>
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
                  id: 'Kamu tetap bisa bergabung ke squad sekarang. Isi nama, sekolah, dan minat di halaman Dossier agar progres belajarmu tercatat lengkap.',
                  en: 'You can still join a squad now. Add your name, school, and interests in the Dossier page to complete your profile.',
                })}
              </p>
            </div>
          </div>
          <Link
            to="/dossier"
            className="inline-flex min-h-11 shrink-0 items-center justify-center rounded-control bg-navy px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-navy-light focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky motion-reduce:transition-none"
          >
            {t('home.dossierCta')}
          </Link>
        </Card>
      ) : null}

      {squadRanking.length === 0 ? (
        <Card as="section">
          <p className="text-sm text-ink-muted">{t('squads.empty')}</p>
        </Card>
      ) : (
        <>
          <SquadPodium
            squads={squadRanking}
            opportunityTitles={opportunityTitles}
            onJoin={handleJoin}
            onLeave={handleLeave}
          />

          <section aria-labelledby="squad-leaderboard-heading" className="space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2
                id="squad-leaderboard-heading"
                className="font-heading text-lg font-bold text-ink sm:text-xl"
              >
                {t('squads.leaderboard')}
              </h2>
              <span className="font-mono text-xs font-semibold text-ink-muted">
                {numberFormatter.format(squadRanking.length)}{' '}
                {L({ id: 'squad', en: 'squads' })}
              </span>
            </div>

            <div
              aria-hidden="true"
              className="hidden rounded-control border border-line bg-surface-muted px-4 py-2.5 text-xs font-semibold uppercase tracking-wide text-ink-muted lg:grid lg:grid-cols-[3.5rem_minmax(0,1.4fr)_minmax(0,1.2fr)_6rem_7rem_11.5rem] lg:items-center lg:gap-4"
            >
              <span>{L({ id: 'Pos', en: 'Rank' })}</span>
              <span>{L({ id: 'Squad & sekolah', en: 'Squad & schools' })}</span>
              <span>{L({ id: 'Target peluang', en: 'Target opportunity' })}</span>
              <span>{L({ id: 'Anggota', en: 'Members' })}</span>
              <span>{L({ id: 'Total XP', en: 'Total XP' })}</span>
              <span className="text-right">{L({ id: 'Aksi', en: 'Action' })}</span>
            </div>

            <ul className="space-y-3">
              {squadRanking.map((squad, index) => (
                <SquadRow
                  key={squad.id}
                  rank={index + 1}
                  squad={squad}
                  targetTitle={opportunityTitles.get(squad.targetOpportunityId)}
                  onJoin={handleJoin}
                  onLeave={handleLeave}
                />
              ))}
            </ul>
          </section>
        </>
      )}

      <Toast
        message={notice?.message ?? null}
        tone={notice?.tone ?? 'info'}
        dismissLabel={t('common.close')}
        onDismiss={() => setNotice(null)}
      />
    </div>
  );
}

export default SquadsPage;
