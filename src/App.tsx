import { useState } from 'react';
import {
  Compass,
  FileCheck2,
  Globe2,
  Layers,
  MapPin,
  RotateCcw,
  Sparkles,
  Users,
} from 'lucide-react';
import {
  Link,
  NavLink,
  Route,
  Routes,
  useLocation,
  useNavigate,
  useParams,
} from 'react-router-dom';
import type { Category } from './types';
import {
  Badge,
  Button,
  Card,
  Modal,
  ProgressBar,
  Toast,
} from './components/ui';

interface RouteLinkItem {
  to: string;
  label: string;
  end?: boolean;
}

const PRIMARY_ROUTES: RouteLinkItem[] = [
  { to: '/', label: 'Beranda', end: true },
  { to: '/explore', label: 'Explore' },
  { to: '/tracks/tech-jp-budget', label: 'Detail Track' },
  { to: '/dossier', label: 'Scholar Dossier' },
  { to: '/squads', label: 'Study Squad' },
  { to: '/about', label: 'Tentang YEN' },
];

const COLOR_TOKENS = [
  { name: 'navy', hex: '#0F2942', swatchClass: 'bg-navy', usage: 'Header, kartu Dossier, tombol utama' },
  { name: 'sky', hex: '#2563EB', swatchClass: 'bg-sky', usage: 'Tautan, fokus aktif, kategori Technology' },
  { name: 'teal', hex: '#0D9488', swatchClass: 'bg-teal', usage: 'Kategori Language, Culture Coach, selesai' },
  { name: 'amber', hex: '#D97706', swatchClass: 'bg-amber', usage: 'XP, kategori Leadership, Visa Stamp' },
  { name: 'paper', hex: '#F8FAFC', swatchClass: 'bg-paper border border-line', usage: 'Latar halaman utama' },
  { name: 'ink', hex: '#0F172A', swatchClass: 'bg-ink', usage: 'Teks utama kontras tinggi' },
] as const;

const CATEGORY_META: {
  key: Category;
  label: string;
  sampleTrack: string;
}[] = [
  {
    key: 'technology',
    label: 'Technology',
    sampleTrack: 'Simulasi Biaya Hidup Tokyo (contoh)',
  },
  {
    key: 'language',
    label: 'Language',
    sampleTrack: 'Kuasai 3 Sapaan & Etika Membungkuk (contoh)',
  },
  {
    key: 'leadership',
    label: 'Leadership',
    sampleTrack: 'Manajemen Waktu Tim Lintas Zona Waktu (contoh)',
  },
];

function FoundationHomeView({
  onTriggerToast,
  onOpenModal,
}: {
  onTriggerToast: (message: string, xp?: number) => void;
  onOpenModal: () => void;
}) {
  const navigate = useNavigate();
  const [selectedCategory, setSelectedCategory] =
    useState<Category>('technology');
  const [progressByCategory, setProgressByCategory] = useState<
    Record<Category, number>
  >({
    technology: 67,
    language: 33,
    leadership: 100,
  });

  const activeMeta =
    CATEGORY_META.find((item) => item.key === selectedCategory) ??
    CATEGORY_META[0];

  function handleAdvanceProgress() {
    setProgressByCategory((prev) => {
      const nextVal = prev[selectedCategory] >= 100 ? 100 : Math.min(prev[selectedCategory] + 33, 100);
      return { ...prev, [selectedCategory]: nextVal };
    });
    onTriggerToast(
      `Progres contoh ${activeMeta.label} diperbarui pada pratinjau fondasi.`,
    );
  }

  function handleResetProgress() {
    setProgressByCategory({
      technology: 67,
      language: 33,
      leadership: 100,
    });
    onTriggerToast('Nilai pratinjau progres dikembalikan ke posisi awal.');
  }

  return (
    <div className="space-y-6">
      <Card as="section" accent="navy" padding="lg">
        <div className="flex flex-wrap items-center gap-2">
          <Badge tone="navy" icon={<Compass className="h-3.5 w-3.5" />}>
            Fondasi M1
          </Badge>
          <Badge tone="amber" mono>
            ID / EN Ready
          </Badge>
          <Badge tone="neutral" mono>
            Contoh Pratinjau UI
          </Badge>
        </div>

        <h1 className="mt-3 font-heading text-2xl font-bold text-ink sm:text-3xl">
          Temukan peluang globalmu, bangun kesiapan langkah demi langkah
        </h1>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-ink-muted sm:text-base">
          Fondasi sistem desain NomadScholar untuk Young Explorers Network.
          Halaman ini memverifikasi token warna, tipografi, komponen dasar
          aksesibel, serta kerangka rute enam halaman utama sebelum konten penuh
          dipasang pada tahap berikutnya.
        </p>

        <div className="mt-5 flex flex-wrap gap-3">
          <Button
            variant="primary"
            leftIcon={<Globe2 className="h-4 w-4" />}
            onClick={() => navigate('/explore')}
          >
            Buka rute Explore
          </Button>
          <Button
            variant="secondary"
            leftIcon={<Sparkles className="h-4 w-4" />}
            onClick={() =>
              onTriggerToast(
                'Contoh klaim Visa Stamp berhasil dicatat pada pratinjau.',
                150,
              )
            }
          >
            Uji Toast +150 XP
          </Button>
          <Button
            variant="ghost"
            leftIcon={<FileCheck2 className="h-4 w-4" />}
            onClick={onOpenModal}
          >
            Buka Dialog Contoh
          </Button>
          <Button variant="ghost" disabled>
            Tombol Nonaktif
          </Button>
        </div>
      </Card>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card as="section" accent={selectedCategory}>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="font-heading text-lg font-bold text-ink">
              Komponen Kategori &amp; Progres
            </h2>
            <Badge category={selectedCategory}>{activeMeta.label}</Badge>
          </div>
          <p className="mt-1 text-sm text-ink-muted">
            Pilih kategori untuk memeriksa kontras badge dan pembaruan{' '}
            <code className="rounded bg-surface-muted px-1.5 py-0.5 font-mono text-xs text-ink">
              role=&quot;progressbar&quot;
            </code>{' '}
            menggunakan keyboard atau klik.
          </p>

          <div
            className="mt-4 flex flex-wrap gap-2"
            role="group"
            aria-label="Pilih kategori contoh"
          >
            {CATEGORY_META.map((item) => {
              const active = item.key === selectedCategory;
              return (
                <Button
                  key={item.key}
                  size="sm"
                  variant={active ? 'primary' : 'ghost'}
                  aria-pressed={active}
                  onClick={() => setSelectedCategory(item.key)}
                >
                  {item.label}
                </Button>
              );
            })}
          </div>

          <div className="mt-4 rounded-control border border-line bg-paper p-3.5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-sm font-medium text-ink">
                {activeMeta.sampleTrack}
              </span>
              <div className="flex items-center gap-1.5">
                <Badge tone="neutral" mono>
                  JP
                </Badge>
                <Badge tone="amber" mono>
                  150 XP
                </Badge>
              </div>
            </div>
          </div>

          <div className="mt-4 space-y-3">
            {CATEGORY_META.map((item) => (
              <ProgressBar
                key={item.key}
                category={item.key}
                label={`Kesiapan ${item.label} (contoh)`}
                value={progressByCategory[item.key]}
                showLabel
                showValue
              />
            ))}
          </div>

          <div className="mt-5 flex flex-wrap gap-2.5">
            <Button size="sm" variant="secondary" onClick={handleAdvanceProgress}>
              Tambah Progres {activeMeta.label}
            </Button>
            <Button
              size="sm"
              variant="ghost"
              leftIcon={<RotateCcw className="h-4 w-4" />}
              onClick={handleResetProgress}
            >
              Atur Ulang Nilai
            </Button>
          </div>
        </Card>

        <Card as="section">
          <div className="flex items-center justify-between gap-2">
            <h2 className="font-heading text-lg font-bold text-ink">
              Token Desain &amp; Tipografi
            </h2>
            <Badge tone="teal" icon={<Layers className="h-3.5 w-3.5" />}>
              WCAG AA
            </Badge>
          </div>
          <p className="mt-1 text-sm text-ink-muted">
            Palet jurnal perjalanan modern dan pasangan huruf sesuai spesifikasi
            dokumen sistem desain.
          </p>

          <div className="mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-3">
            {COLOR_TOKENS.map((token) => (
              <div
                key={token.name}
                className="rounded-control border border-line bg-paper p-2.5"
              >
                <div
                  aria-hidden="true"
                  className={[
                    'h-7 w-full rounded-md',
                    token.swatchClass,
                  ].join(' ')}
                />
                <div className="mt-2 flex items-center justify-between gap-1 font-mono text-xs font-semibold text-ink">
                  <span>{token.name}</span>
                  <span className="text-ink-muted">{token.hex}</span>
                </div>
                <p className="mt-1 text-xs leading-snug text-ink-muted">
                  {token.usage}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-4 space-y-2 rounded-control border border-line bg-paper p-3.5 text-sm">
            <p className="font-heading font-bold text-ink">
              Plus Jakarta Sans — Judul Halaman &amp; Kartu Peluang
            </p>
            <p className="font-sans text-ink-muted">
              Inter — Teks isi yang tetap nyaman dibaca pada layar ponsel 360px.
            </p>
            <p className="font-mono text-xs font-semibold text-navy">
              JetBrains Mono — NS-2026-0150 · JP · 67% Readiness (contoh)
            </p>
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
        <Badge tone="neutral">Kerangka Rute M1</Badge>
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
          className="inline-flex min-h-11 items-center justify-center rounded-control bg-navy px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-navy-light"
        >
          Kembali ke Beranda
        </Link>
      </div>
    </Card>
  );
}

function TrackDetailPlaceholderView() {
  const { id } = useParams<{ id: string }>();

  return (
    <Card as="section" accent="technology" padding="lg">
      <div className="flex flex-wrap items-center gap-2">
        <Badge tone="navy" mono>
          Tahap M4
        </Badge>
        <Badge category="technology" mono>
          {id ?? 'track-id'}
        </Badge>
      </div>
      <h1 className="mt-3 font-heading text-2xl font-bold text-ink">
        Detail Action Track
      </h1>
      <p className="mt-2 max-w-xl text-sm leading-relaxed text-ink-muted sm:text-base">
        Rute dinamis <code className="font-mono text-ink">/tracks/:id</code>{' '}
        aktif dan menerima parameter{' '}
        <code className="rounded bg-surface-muted px-1.5 py-0.5 font-mono text-xs text-ink">
          {id}
        </code>
        . Checklist langkah, widget kontekstual, dan panel klaim Visa Stamp akan
        diisi pada tugas M4.
      </p>
      <div className="mt-5 flex flex-wrap gap-3">
        <Link
          to="/explore"
          className="inline-flex min-h-11 items-center justify-center rounded-control bg-navy px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-navy-light"
        >
          Ke Rute Explore
        </Link>
        <Link
          to="/"
          className="inline-flex min-h-11 items-center justify-center rounded-control border border-line bg-surface px-5 py-2.5 text-sm font-semibold text-navy transition-colors hover:bg-surface-muted"
        >
          Kembali ke Beranda
        </Link>
      </div>
    </Card>
  );
}

function NotFoundPlaceholderView() {
  const location = useLocation();

  return (
    <Card as="section" accent="leadership" padding="lg">
      <Badge tone="amber" mono>
        404
      </Badge>
      <h1 className="mt-3 font-heading text-2xl font-bold text-ink">
        Halaman tidak ditemukan
      </h1>
      <p className="mt-2 max-w-xl text-sm leading-relaxed text-ink-muted sm:text-base">
        Alamat{' '}
        <code className="rounded bg-surface-muted px-1.5 py-0.5 font-mono text-xs text-ink">
          {location.pathname}
        </code>{' '}
        tidak terdaftar pada rute NomadScholar. Periksa kembali tautan atau
        kembali ke halaman utama.
      </p>
      <div className="mt-5">
        <Link
          to="/"
          className="inline-flex min-h-11 items-center justify-center rounded-control bg-navy px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-navy-light"
        >
          Kembali ke Beranda
        </Link>
      </div>
    </Card>
  );
}

export function App() {
  const [toastState, setToastState] = useState<{
    message: string | null;
    xp?: number;
  }>({ message: null });
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <div className="min-h-screen bg-paper text-ink flex flex-col">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-control focus:bg-navy focus:px-4 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-white focus:shadow-elevated"
      >
        Lewati ke konten utama
      </a>

      <header className="border-b border-navy-light bg-navy text-white">
        <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 py-3.5 sm:px-6 lg:flex-row lg:items-center lg:justify-between">
          <Link
            to="/"
            className="inline-flex min-h-11 items-center gap-2.5 self-start rounded-control px-1 font-heading text-lg font-bold tracking-tight text-white"
          >
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-amber-bright text-navy-dark">
              <Compass className="h-5 w-5" aria-hidden="true" />
            </span>
            <span>
              Nomad<span className="text-amber-bright">Scholar</span>
            </span>
          </Link>

          <nav aria-label="Navigasi rute utama">
            <ul className="flex flex-wrap items-center gap-1.5">
              {PRIMARY_ROUTES.map((route) => (
                <li key={route.to}>
                  <NavLink
                    to={route.to}
                    end={route.end}
                    className={({ isActive }) =>
                      [
                        'inline-flex min-h-11 items-center rounded-control px-3 py-2 text-sm font-medium transition-colors',
                        isActive
                          ? 'bg-amber-bright font-semibold text-navy-dark'
                          : 'text-slate-200 hover:bg-navy-light hover:text-white',
                      ].join(' ')
                    }
                  >
                    {route.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </header>

      <main
        id="main-content"
        tabIndex={-1}
        className="mx-auto w-full max-w-6xl flex-1 px-4 py-6 sm:px-6 sm:py-8"
      >
        <Routes>
          <Route
            path="/"
            element={
              <FoundationHomeView
                onTriggerToast={(message, xp) =>
                  setToastState({ message, xp })
                }
                onOpenModal={() => setModalOpen(true)}
              />
            }
          />
          <Route
            path="/explore"
            element={
              <RoutePlaceholderView
                title="Explore: Peluang & Action Track"
                stageCode="Tahap M3"
                icon="explore"
                summary="Halaman pencarian peluang global, Peta Peluang Interaktif, dan filter 12 Action Track akan dibangun pada tugas M3 setelah data dan AppContext tersedia."
              />
            }
          />
          <Route path="/tracks/:id" element={<TrackDetailPlaceholderView />} />
          <Route
            path="/dossier"
            element={
              <RoutePlaceholderView
                title="Scholar Dossier"
                stageCode="Tahap A4"
                icon="dossier"
                summary="Halaman profil kesiapan global, Readiness Ring per peluang, koleksi 12 Visa Stamp, dan checklist dokumen disiapkan untuk tugas A4."
              />
            }
          />
          <Route
            path="/squads"
            element={
              <RoutePlaceholderView
                title="Study Squad"
                stageCode="Tahap A3"
                icon="squads"
                summary="Podium peringkat squad lintas sekolah dan fitur gabung tim belajar akan diimplementasikan pada tugas A3."
              />
            }
          />
          <Route
            path="/about"
            element={
              <RoutePlaceholderView
                title="Tentang Young Explorers Network"
                stageCode="Tahap S4"
                icon="about"
                summary="Penjelasan misi YEN, tabel pemetaan fitur wajib brief, privasi penyimpanan lokal, dan profil tim akan hadir pada tugas S4."
              />
            }
          />
          <Route path="*" element={<NotFoundPlaceholderView />} />
        </Routes>
      </main>

      <footer className="border-t border-line bg-surface">
        <div className="mx-auto flex max-w-6xl flex-col gap-1 px-4 py-4 text-xs text-ink-muted sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <p>NomadScholar — Global Opportunity Hub untuk Young Explorers Network</p>
          <p className="font-mono">Fondasi UI &amp; Router (M1)</p>
        </div>
      </footer>

      <Modal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title="Contoh Dialog Aksesibel"
        description="Dialog ini mengunci fokus keyboard di dalam panel dan dapat ditutup dengan tombol Escape atau klik area luar."
        footer={
          <>
            <Button variant="ghost" onClick={() => setModalOpen(false)}>
              Tutup
            </Button>
            <Button
              variant="primary"
              onClick={() => {
                setModalOpen(false);
                setToastState({
                  message: 'Konfirmasi dialog contoh berhasil dijalankan.',
                });
              }}
            >
              Konfirmasi Contoh
            </Button>
          </>
        }
      >
        <p className="leading-relaxed text-ink-muted">
          Komponen <code className="font-mono text-ink">Modal</code> disiapkan
          untuk form profil singkat, ringkasan pengurus, dan konfirmasi
          penghapusan data lokal pada tahap berikutnya.
        </p>
      </Modal>

      <Toast
        message={toastState.message}
        tone="success"
        xpDelta={toastState.xp}
        onDismiss={() => setToastState({ message: null })}
      />
    </div>
  );
}

export default App;
