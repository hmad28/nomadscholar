import { useState } from 'react';
import {
  Award,
  Compass,
  FileCheck2,
  Globe2,
  MapPin,
  Users,
} from 'lucide-react';
import {
  Link,
  Route,
  Routes,
  useNavigate,
  useParams,
} from 'react-router-dom';
import {
  Footer,
  MobileNav,
  Navbar,
  SkipLink,
} from './components/layout';
import {
  Badge,
  Button,
  Card,
  ProgressBar,
  Toast,
} from './components/ui';
import { useApp } from './hooks/useApp';
import type { TranslationKey } from './data/translations';
import { NotFoundPage } from './pages/NotFoundPage';
import type { Category } from './types';

function HomeShellView() {
  const navigate = useNavigate();
  const { totalXp, rank, categoryProgress, globalReadiness, t, L } = useApp();

  const categories: { key: Category; label: string }[] = [
    { key: 'technology', label: t('category.technology') },
    { key: 'language', label: t('category.language') },
    { key: 'leadership', label: t('category.leadership') },
  ];

  return (
    <div className="space-y-6">
      <Card as="section" accent="navy" padding="lg">
        <div className="flex flex-wrap items-center gap-2">
          <Badge tone="navy" icon={<Compass className="h-3.5 w-3.5" />}>
            {t('app.name')}
          </Badge>
          <Badge tone="amber" mono>
            {totalXp} {t('common.xp')}
          </Badge>
          <Badge tone="neutral">{L(rank.name)}</Badge>
        </div>

        <h1 className="mt-3 font-heading text-2xl font-bold text-ink sm:text-3xl">
          {t('home.heading')}
        </h1>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-ink-muted sm:text-base">
          {t('home.description')}
        </p>

        <div className="mt-5 flex flex-wrap gap-3">
          <Button
            variant="primary"
            leftIcon={<Globe2 className="h-4 w-4" />}
            onClick={() => navigate('/explore')}
          >
            {t('home.exploreCta')}
          </Button>
          <Button
            variant="ghost"
            leftIcon={<FileCheck2 className="h-4 w-4" />}
            onClick={() => navigate('/dossier')}
          >
            {t('home.dossierCta')}
          </Button>
        </div>
      </Card>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card as="section" accent="technology">
          <div className="flex items-center justify-between gap-2">
            <h2 className="font-heading text-lg font-bold text-ink">
              {t('dossier.globalReadiness')}
            </h2>
            <Badge tone="teal" mono>
              {globalReadiness}%
            </Badge>
          </div>
          <p className="mt-1 text-sm text-ink-muted">
            {L({
              id: 'Ringkasan progres per kategori yang langsung mengikuti state AppContext.',
              en: 'Category progress summary synced directly with AppContext state.',
            })}
          </p>

          <div className="mt-4 space-y-3">
            {categories.map((cat) => {
              const prog = categoryProgress[cat.key];
              return (
                <ProgressBar
                  key={cat.key}
                  category={cat.key}
                  label={cat.label}
                  value={prog.done}
                  max={prog.total > 0 ? prog.total : 1}
                  showLabel
                  showValue
                />
              );
            })}
          </div>
        </Card>

        <Card as="section" accent="leadership">
          <h2 className="font-heading text-lg font-bold text-ink">
            {t('home.stepsHeading')}
          </h2>
          <p className="mt-1 text-sm text-ink-muted">
            {L({
              id: 'Shell navigasi, toggle bahasa ID/EN tanpa reload, dan MobileNav sudah aktif. Halaman penuh dipasang pada tahap M3–S4.',
              en: 'Global navigation shell, reload-free ID/EN toggle, and MobileNav are active. Full pages arrive in stages M3–S4.',
            })}
          </p>

          <div className="mt-4 flex flex-wrap gap-2.5">
            <Link
              to="/tracks/tech-jp-budget"
              className="inline-flex min-h-11 items-center gap-2 rounded-control border border-line bg-paper px-4 py-2 text-sm font-medium text-navy transition-colors hover:bg-surface-muted motion-reduce:transition-none"
            >
              <Award className="h-4 w-4" aria-hidden="true" />
              <span>{t('track.heading')}</span>
            </Link>
            <Link
              to="/squads"
              className="inline-flex min-h-11 items-center gap-2 rounded-control border border-line bg-paper px-4 py-2 text-sm font-medium text-navy transition-colors hover:bg-surface-muted motion-reduce:transition-none"
            >
              <Users className="h-4 w-4" aria-hidden="true" />
              <span>{t('nav.squads')}</span>
            </Link>
          </div>
        </Card>
      </div>
    </div>
  );
}

function RoutePlaceholderView({
  title,
  stageCode,
  summary,
  icon,
}: {
  title: string;
  stageCode: string;
  summary: string;
  icon: 'explore' | 'dossier' | 'squads' | 'about';
}) {
  const { t } = useApp();
  const IconComponent =
    icon === 'explore'
      ? MapPin
      : icon === 'dossier'
        ? FileCheck2
        : icon === 'squads'
          ? Users
          : Globe2;

  return (
    <Card as="section" accent="navy" padding="lg">
      <div className="flex flex-wrap items-center gap-2">
        <Badge tone="navy" mono>
          {stageCode}
        </Badge>
        <Badge tone="neutral">{t('common.sample')}</Badge>
      </div>
      <div className="mt-3 flex items-center gap-2.5">
        <IconComponent className="h-6 w-6 text-navy" aria-hidden="true" />
        <h1 className="font-heading text-2xl font-bold text-ink">{title}</h1>
      </div>
      <p className="mt-2 max-w-xl text-sm leading-relaxed text-ink-muted sm:text-base">
        {summary}
      </p>
      <div className="mt-5">
        <Link
          to="/"
          className="inline-flex min-h-11 items-center justify-center rounded-control bg-navy px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-navy-light motion-reduce:transition-none"
        >
          {t('common.back')}
        </Link>
      </div>
    </Card>
  );
}

function TrackDetailPlaceholderView() {
  const { id } = useParams<{ id: string }>();
  const { t, L } = useApp();

  return (
    <Card as="section" accent="technology" padding="lg">
      <div className="flex flex-wrap items-center gap-2">
        <Badge tone="navy" mono>
          M4
        </Badge>
        <Badge category="technology" mono>
          {id ?? 'track-id'}
        </Badge>
      </div>
      <h1 className="mt-3 font-heading text-2xl font-bold text-ink">
        {t('track.heading')}
      </h1>
      <p className="mt-2 max-w-xl text-sm leading-relaxed text-ink-muted sm:text-base">
        {L({
          id: 'Rute dinamis aktif untuk Action Track dengan ID:',
          en: 'Dynamic route active for Action Track ID:',
        })}{' '}
        <code className="rounded bg-surface-muted px-1.5 py-0.5 font-mono text-xs text-ink">
          {id}
        </code>
      </p>
      <div className="mt-5 flex flex-wrap gap-3">
        <Link
          to="/explore"
          className="inline-flex min-h-11 items-center justify-center rounded-control bg-navy px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-navy-light motion-reduce:transition-none"
        >
          {t('nav.explore')}
        </Link>
        <Link
          to="/"
          className="inline-flex min-h-11 items-center justify-center rounded-control border border-line bg-surface px-5 py-2.5 text-sm font-semibold text-navy transition-colors hover:bg-surface-muted motion-reduce:transition-none"
        >
          {t('common.back')}
        </Link>
      </div>
    </Card>
  );
}

export function App() {
  const { t, L } = useApp();
  const [toastKey, setToastKey] = useState<TranslationKey | null>(null);

  return (
    <div className="flex min-h-screen flex-col bg-paper pb-20 text-ink md:pb-0">
      <SkipLink />
      <Navbar onLanguageChange={() => setToastKey('toast.languageChanged')} />

      <main
        id="main-content"
        tabIndex={-1}
        className="mx-auto w-full max-w-6xl flex-1 px-4 py-6 sm:px-6 sm:py-8"
      >
        <Routes>
          <Route path="/" element={<HomeShellView />} />
          <Route
            path="/explore"
            element={
              <RoutePlaceholderView
                title={t('explore.heading')}
                stageCode="M3"
                icon="explore"
                summary={L({
                  id: 'Peta Peluang Interaktif, pencarian, dan filter 12 Action Track akan dibangun pada tugas M3.',
                  en: 'Interactive Opportunity Map, search, and 12 Action Track filters will be built in task M3.',
                })}
              />
            }
          />
          <Route path="/tracks/:id" element={<TrackDetailPlaceholderView />} />
          <Route
            path="/dossier"
            element={
              <RoutePlaceholderView
                title={t('dossier.heading')}
                stageCode="A4"
                icon="dossier"
                summary={L({
                  id: 'Scholar Dossier, Readiness Ring, koleksi Visa Stamp, dan checklist dokumen akan dibangun pada tugas A4.',
                  en: 'Scholar Dossier, Readiness Ring, Visa Stamp collection, and document checklist will be built in task A4.',
                })}
              />
            }
          />
          <Route
            path="/squads"
            element={
              <RoutePlaceholderView
                title={t('squads.heading')}
                stageCode="A3"
                icon="squads"
                summary={L({
                  id: 'Podium peringkat Study Squad lintas sekolah dan tombol gabung squad sedang disiapkan pada tugas A3.',
                  en: 'Cross-school Study Squad leaderboard podium and join controls are being built in task A3.',
                })}
              />
            }
          />
          <Route
            path="/about"
            element={
              <RoutePlaceholderView
                title={t('about.heading')}
                stageCode="S4"
                icon="about"
                summary={L({
                  id: 'Misi Young Explorers Network, pemetaan fitur brief, dan privasi penyimpanan lokal akan hadir pada tugas S4.',
                  en: 'Young Explorers Network mission, brief feature mapping, and local storage privacy will be added in task S4.',
                })}
              />
            }
          />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>

      <Footer />
      <MobileNav />

      <Toast
        message={toastKey ? t(toastKey) : null}
        tone="info"
        dismissLabel={t('common.close')}
        onDismiss={() => setToastKey(null)}
      />
    </div>
  );
}

export default App;
