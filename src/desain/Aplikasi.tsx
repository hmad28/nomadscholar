import { lazy, Suspense, useEffect } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import { useSinkronAkun } from './akun';
import { useBahasa } from './bahasa';
import { metaUntuk } from './data/meta';
import { useAnimasiMasuk } from './komponen/animasiMasuk';
import { Kaki } from './komponen/Kaki';

// Tiap halaman diunduh saat dibutuhkan, supaya beranda tidak ikut membawa data 17 negara.
const HALAMAN = {
  Beranda: () => import('./halaman/Beranda').then((m) => ({ default: m.Beranda })),
  Checklist: () => import('./halaman/Checklist').then((m) => ({ default: m.Checklist })),
  DetailLangkah: () => import('./halaman/DetailLangkah').then((m) => ({ default: m.DetailLangkah })),
  HalamanBiaya: () => import('./halaman/HalamanBiaya').then((m) => ({ default: m.HalamanBiaya })),
  HalamanNegara: () => import('./halaman/HalamanNegara').then((m) => ({ default: m.HalamanNegara })),
  Komunitas: () => import('./halaman/Komunitas').then((m) => ({ default: m.Komunitas })),
  Masuk: () => import('./halaman/Masuk').then((m) => ({ default: m.Masuk })),
  Paspor: () => import('./halaman/Paspor').then((m) => ({ default: m.Paspor })),
  Tentang: () => import('./halaman/Tentang').then((m) => ({ default: m.Tentang })),
  TidakAda: () => import('./halaman/TidakAda').then((m) => ({ default: m.TidakAda })),
  TimBelajar: () => import('./halaman/TimBelajar').then((m) => ({ default: m.TimBelajar })),
};
const Beranda = lazy(HALAMAN.Beranda);
const Checklist = lazy(HALAMAN.Checklist);
const DetailLangkah = lazy(HALAMAN.DetailLangkah);
const HalamanBiaya = lazy(HALAMAN.HalamanBiaya);
const HalamanNegara = lazy(HALAMAN.HalamanNegara);
const Komunitas = lazy(HALAMAN.Komunitas);
const Masuk = lazy(HALAMAN.Masuk);
const Paspor = lazy(HALAMAN.Paspor);
const Tentang = lazy(HALAMAN.Tentang);
const TidakAda = lazy(HALAMAN.TidakAda);
const TimBelajar = lazy(HALAMAN.TimBelajar);

const TANPA_KAKI = ['/', '/masuk']; // Beranda memasang kakinya sendiri di dalam wadah gulir.

export function Aplikasi() {
  const { pathname, search } = useLocation();
  const { bahasa, tr } = useBahasa();
  useAnimasiMasuk();
  useSinkronAkun();
  useEffect(() => {
    document.documentElement.lang = bahasa;
    document.title = tr(metaUntuk(pathname).judul);
  }, [bahasa, tr, pathname]);
  useEffect(() => {
    // Jangan dikembalikan: di browser baru scrollTo menghasilkan Promise, bukan fungsi pembersih.
    window.scrollTo(0, 0);
  }, [pathname]);

  useEffect(() => {
    // Setelah halaman pertama tenang, siapkan halaman lain supaya pindahnya langsung.
    const id = window.setTimeout(() => {
      for (const muat of Object.values(HALAMAN)) void muat().catch(() => undefined);
    }, 6000);
    return () => window.clearTimeout(id);
  }, []);

  return (
    <Suspense fallback={<div style={{ minHeight: '100vh', background: '#1B0814' }} />}>
      <Routes>
        <Route path="/" element={<Beranda />} />
        <Route path="/explore" element={<HalamanNegara key={search} />} />
        <Route path="/biaya" element={<HalamanBiaya />} />
        <Route path="/checklist" element={<Checklist />} />
        <Route path="/tracks/:id" element={<DetailLangkah />} />
        <Route path="/dossier" element={<Paspor />} />
        <Route path="/komunitas" element={<Komunitas />} />
        <Route path="/squads" element={<TimBelajar />} />
        <Route path="/masuk" element={<Masuk />} />
        <Route path="/about" element={<Tentang />} />
        <Route path="*" element={<TidakAda />} />
      </Routes>
      {!TANPA_KAKI.includes(pathname) && <Kaki />}
    </Suspense>
  );
}
