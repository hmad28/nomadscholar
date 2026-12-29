import { useEffect } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import { useBahasa } from './bahasa';
import { Beranda } from './halaman/Beranda';
import { Checklist } from './halaman/Checklist';
import { DetailLangkah } from './halaman/DetailLangkah';
import { HalamanNegara } from './halaman/HalamanNegara';
import { Komunitas } from './halaman/Komunitas';
import { Masuk } from './halaman/Masuk';
import { Paspor } from './halaman/Paspor';
import { Tentang } from './halaman/Tentang';
import { TidakAda } from './halaman/TidakAda';
import { TimBelajar } from './halaman/TimBelajar';

export function Aplikasi() {
  const { pathname } = useLocation();
  const { bahasa, tr } = useBahasa();
  useEffect(() => {
    document.documentElement.lang = bahasa;
    document.title = tr('NomadScholar: persiapan kuliah di luar negeri');
  }, [bahasa, tr]);
  useEffect(() => {
    // Jangan dikembalikan: di browser baru scrollTo menghasilkan Promise, bukan fungsi pembersih.
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <Routes>
      <Route path="/" element={<Beranda />} />
      <Route path="/explore" element={<HalamanNegara />} />
      <Route path="/checklist" element={<Checklist />} />
      <Route path="/tracks/:id" element={<DetailLangkah />} />
      <Route path="/dossier" element={<Paspor />} />
      <Route path="/komunitas" element={<Komunitas />} />
      <Route path="/squads" element={<TimBelajar />} />
      <Route path="/masuk" element={<Masuk />} />
      <Route path="/about" element={<Tentang />} />
      <Route path="*" element={<TidakAda />} />
    </Routes>
  );
}
