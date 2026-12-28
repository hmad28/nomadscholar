import { Award, FileBadge2, School, Users } from 'lucide-react';
import { useApp } from '../../hooks/useApp';
import type { UserState } from '../../types';
import type { Rank } from '../../utils/progress';
import { Badge, Card, ProgressBar } from '../ui';

export interface DossierCardProps {
  profile: UserState['profile'];
  xp: number;
  rank: Rank;
  nextRank: Rank | null;
  joinedSquadName: string | null;
  unlockedStampCount: number;
  totalStampCount: number;
}

function getInitials(name: string | null | undefined): string {
  if (!name) return 'NS';
  const parts = name
    .trim()
    .split(/\s+/)
    .filter(Boolean);
  if (parts.length === 0) return 'NS';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0] ?? ''}${parts[1][0] ?? ''}`.toUpperCase();
}

export function buildDossierNumber(name: string | null | undefined, xp: number): string {
  const safeName = (name ?? '').trim();
  const safeXp = Number.isFinite(xp) && xp > 0 ? Math.round(xp) : 0;
  const initials = getInitials(safeName);
  const seed = `${safeName.toLowerCase()}:${safeXp}`;

  let hash = 7;
  for (let i = 0; i < seed.length; i += 1) {
    hash = (hash * 37 + seed.charCodeAt(i)) % 997;
  }

  const checkDigits = String(hash).padStart(3, '0');
  const xpPart = String(safeXp).padStart(4, '0');
  return `NS-${initials}-${xpPart}-${checkDigits}`;
}

export function DossierCard({
  profile,
  xp,
  rank,
  nextRank,
  joinedSquadName,
  unlockedStampCount,
  totalStampCount,
}: DossierCardProps) {
  const { state, t, L } = useApp();
  const safeXp = Number.isFinite(xp) && xp > 0 ? Math.round(xp) : 0;
  const initials = getInitials(profile?.name);
  const dossierNumber = buildDossierNumber(profile?.name, safeXp);
  const numberFormatter = new Intl.NumberFormat(
    state.language === 'id' ? 'id-ID' : 'en-US',
  );

  const progressCurrent = nextRank
    ? Math.max(0, safeXp - rank.min)
    : 1;
  const progressMax = nextRank
    ? Math.max(1, nextRank.min - rank.min)
    : 1;
  const xpRemaining = nextRank ? Math.max(0, nextRank.min - safeXp) : 0;

  return (
    <Card as="section" padding="none" className="overflow-hidden">
      <div className="bg-navy px-5 py-4 text-white sm:px-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-200">
            <FileBadge2 className="h-4 w-4 text-amber-bright" aria-hidden="true" />
            <span>{t('dossier.profile')}</span>
          </div>
          <span
            data-testid="dossier-number"
            className="rounded-pill bg-navy-light px-2.5 py-1 font-mono text-xs font-semibold text-amber-bright"
          >
            {dossierNumber}
          </span>
        </div>

        <div className="mt-4 flex flex-wrap items-center gap-4">
          <div
            aria-hidden="true"
            className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full border-2 border-amber-bright bg-navy-light font-heading text-lg font-bold text-white"
          >
            {initials}
          </div>

          <div className="min-w-0 flex-1">
            <h2 className="break-words font-heading text-xl font-bold text-white sm:text-2xl">
              {profile?.name ??
                L({ id: 'Penjelajah NomadScholar', en: 'NomadScholar Explorer' })}
            </h2>
            <p className="mt-1 flex items-center gap-1.5 break-words text-sm text-slate-200">
              <School className="h-4 w-4 shrink-0 text-slate-300" aria-hidden="true" />
              <span>
                {profile?.school ??
                  L({ id: 'Sekolah belum diisi', en: 'School not added yet' })}
              </span>
            </p>
          </div>
        </div>
      </div>

      <div className="space-y-4 p-5 sm:p-6">
        <div className="grid gap-3 sm:grid-cols-3">
          <div className="rounded-control border border-line bg-paper p-3">
            <p className="text-xs font-medium text-ink-muted">
              {L({ id: 'Peringkat', en: 'Rank' })}
            </p>
            <div className="mt-1.5">
              <Badge tone="amber" icon={<Award className="h-3.5 w-3.5" />}>
                {L(rank.name)}
              </Badge>
            </div>
          </div>

          <div className="rounded-control border border-line bg-paper p-3">
            <p className="text-xs font-medium text-ink-muted">
              {L({ id: 'Total XP', en: 'Total XP' })}
            </p>
            <p
              data-testid="dossier-total-xp"
              className="mt-1 font-mono text-lg font-bold text-navy"
            >
              {numberFormatter.format(safeXp)} {t('common.xp')}
            </p>
          </div>

          <div className="rounded-control border border-line bg-paper p-3">
            <p className="text-xs font-medium text-ink-muted">
              {t('squads.heading')}
            </p>
            <p className="mt-1 flex items-center gap-1.5 break-words text-sm font-semibold text-ink">
              <Users className="h-4 w-4 shrink-0 text-ink-muted" aria-hidden="true" />
              <span>
                {joinedSquadName ??
                  L({ id: 'Belum bergabung', en: 'Not joined yet' })}
              </span>
            </p>
          </div>
        </div>

        <div className="rounded-control border border-line bg-paper p-3.5">
          <div className="mb-2 flex flex-wrap items-center justify-between gap-2 text-xs">
            <span className="font-semibold text-ink">
              {nextRank
                ? L({
                    id: `Menuju ${nextRank.name.id}`,
                    en: `Next rank: ${nextRank.name.en}`,
                  })
                : L({
                    id: 'Peringkat tertinggi tercapai',
                    en: 'Highest rank reached',
                  })}
            </span>
            <span className="font-mono font-semibold text-ink-muted">
              {nextRank
                ? L({
                    id: `Kurang ${numberFormatter.format(xpRemaining)} XP`,
                    en: `${numberFormatter.format(xpRemaining)} XP to go`,
                  })
                : `${unlockedStampCount}/${totalStampCount} ${t('dossier.visaStamps')}`}
            </span>
          </div>

          <ProgressBar
            value={progressCurrent}
            max={progressMax}
            tone="amber"
            size="sm"
            label={
              nextRank
                ? L({
                    id: `Progres menuju peringkat ${nextRank.name.id}`,
                    en: `Progress toward rank ${nextRank.name.en}`,
                  })
                : L({
                    id: 'Progres peringkat maksimal',
                    en: 'Maximum rank progress',
                  })
            }
          />

          <p className="mt-2 font-mono text-xs text-ink-muted">
            {t('dossier.visaStamps')}: {unlockedStampCount}/{totalStampCount}
          </p>
        </div>
      </div>
    </Card>
  );
}
