import { ArrowLeft, Compass, MapPinOff } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { Badge, Card } from '../components/ui';
import { useApp } from '../hooks/useApp';

export function NotFoundPage() {
  const location = useLocation();
  const { t, L } = useApp();

  return (
    <Card as="section" accent="leadership" padding="lg" className="mx-auto max-w-2xl">
      <div className="flex items-center gap-2">
        <Badge tone="amber" mono>
          404
        </Badge>
        <Badge tone="neutral">
          {L({ id: 'Rute tidak tersedia', en: 'Route unavailable' })}
        </Badge>
      </div>

      <div className="mt-4 flex items-center gap-3">
        <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-control bg-amber-light text-amber-ink">
          <MapPinOff className="h-5 w-5" aria-hidden="true" />
        </span>
        <h1 className="font-heading text-2xl font-bold text-ink">
          {L({ id: 'Halaman tidak ditemukan', en: 'Page not found' })}
        </h1>
      </div>

      <p className="mt-3 text-sm leading-relaxed text-ink-muted sm:text-base">
        {L({
          id: 'Alamat yang kamu buka belum terdaftar di NomadScholar:',
          en: 'The address you opened is not registered in NomadScholar:',
        })}{' '}
        <code className="rounded bg-surface-muted px-1.5 py-0.5 font-mono text-xs text-ink">
          {location.pathname}
        </code>
      </p>

      <div className="mt-6 flex flex-wrap gap-3">
        <Link
          to="/"
          className="inline-flex min-h-11 items-center justify-center gap-2 rounded-control bg-navy px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-navy-light motion-reduce:transition-none"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>{t('common.back')}</span>
        </Link>
        <Link
          to="/explore"
          className="inline-flex min-h-11 items-center justify-center gap-2 rounded-control border border-line bg-surface px-5 py-2.5 text-sm font-semibold text-navy transition-colors hover:bg-surface-muted motion-reduce:transition-none"
        >
          <Compass className="h-4 w-4" aria-hidden="true" />
          <span>{t('nav.explore')}</span>
        </Link>
      </div>
    </Card>
  );
}
