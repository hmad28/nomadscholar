import { useState } from 'react';
import { BarChart3 } from 'lucide-react';
import { Link } from 'react-router-dom';
import { opportunities } from '../../data/opportunities';
import { squads } from '../../data/squads';
import { tracks } from '../../data/tracks';
import { useApp } from '../../hooks/useApp';
import { Badge, Button, Modal } from '../ui';

export function Footer() {
  const { t, L } = useApp();
  const [summaryOpen, setSummaryOpen] = useState(false);

  const totalExampleMembers = squads.reduce(
    (sum, squad) => sum + squad.memberCount,
    0,
  );
  const topGrowthSquad = squads.reduce(
    (best, current) =>
      current.weeklyGrowth > best.weeklyGrowth ? current : best,
    squads[0],
  );

  return (
    <footer className="border-t border-line bg-surface">
      <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 py-5 text-xs text-ink-muted sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <div className="space-y-1">
          <p className="font-heading text-sm font-bold text-ink">
            {t('app.name')}{' '}
            <span className="font-sans text-xs font-normal text-ink-muted">
              — {t('footer.tagline')}
            </span>
          </p>
          <p>{t('footer.disclaimer')}</p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <Link
            to="/about"
            className="inline-flex min-h-11 items-center rounded-control px-2.5 py-2 font-medium text-navy underline-offset-4 hover:underline"
          >
            {t('footer.about')}
          </Link>
          <button
            type="button"
            onClick={() => setSummaryOpen(true)}
            className="inline-flex min-h-11 items-center gap-1.5 rounded-control border border-line bg-paper px-3 py-2 font-medium text-ink transition-colors hover:border-navy/40 hover:bg-surface-muted motion-reduce:transition-none"
          >
            <BarChart3 className="h-4 w-4 text-navy" aria-hidden="true" />
            <span>
              {L({
                id: 'Ringkasan pengurus (contoh)',
                en: 'Coordinator summary (sample)',
              })}
            </span>
          </button>
        </div>
      </div>

      <Modal
        open={summaryOpen}
        onClose={() => setSummaryOpen(false)}
        closeLabel={t('common.close')}
        title={L({
          id: 'Ringkasan Pengurus YEN (Contoh)',
          en: 'YEN Coordinator Summary (Sample)',
        })}
        description={L({
          id: 'Statistik ringkas dari data contoh statis untuk memantau aktivitas peluang dan Study Squad.',
          en: 'Summary metrics from static sample data to track opportunity and Study Squad activity.',
        })}
        footer={
          <Button variant="primary" onClick={() => setSummaryOpen(false)}>
            {t('common.close')}
          </Button>
        }
      >
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <Badge tone="neutral" mono>
              {t('common.sample')}
            </Badge>
            <span className="text-xs text-ink-muted">IDN IT Fest 2026</span>
          </div>

          <dl className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
            <div className="rounded-control border border-line bg-paper p-3">
              <dt className="text-xs text-ink-muted">
                {L({ id: 'Peluang & Track', en: 'Opportunities & Tracks' })}
              </dt>
              <dd className="mt-1 font-mono text-base font-bold text-ink">
                {opportunities.length} / {tracks.length}
              </dd>
            </div>
            <div className="rounded-control border border-line bg-paper p-3">
              <dt className="text-xs text-ink-muted">
                {L({
                  id: 'Anggota squad (contoh)',
                  en: 'Squad members (sample)',
                })}
              </dt>
              <dd className="mt-1 font-mono text-base font-bold text-ink">
                {totalExampleMembers}
              </dd>
            </div>
          </dl>

          {topGrowthSquad ? (
            <div className="rounded-control border border-line bg-paper p-3">
              <p className="text-xs text-ink-muted">
                {L({
                  id: 'Pertumbuhan mingguan tertinggi (contoh)',
                  en: 'Highest weekly growth (sample)',
                })}
              </p>
              <p className="mt-1 font-semibold text-ink">
                {topGrowthSquad.name}{' '}
                <span className="font-mono text-teal-ink">
                  (+{topGrowthSquad.weeklyGrowth} {t('common.xp')})
                </span>
              </p>
            </div>
          ) : null}
        </div>
      </Modal>
    </footer>
  );
}
