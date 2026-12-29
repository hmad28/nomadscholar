import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { useBahasa } from '../bahasa';
import { ubah, useRencana } from '../rencana';

const KOTA = [
  { c: 'JP', kota: 'Tokyo', zona: 'Asia/Tokyo' },
  { c: 'BN', kota: 'Bandar Seri Begawan', zona: 'Asia/Brunei' },
  { c: 'SA', kota: 'Riyadh', zona: 'Asia/Riyadh' },
  { c: 'TR', kota: 'Istanbul', zona: 'Europe/Istanbul' },
  { c: 'DE', kota: 'Berlin', zona: 'Europe/Berlin' },
  { c: 'CA', kota: 'Toronto', zona: 'America/Toronto' },
];
const JELAJAH = [
  ['/explore', 'Negara'],
  ['/biaya', 'Kalkulator'],
  ['/checklist', 'Checklist'],
  ['/komunitas', 'Komunitas'],
  ['/squads', 'Tim belajar'],
];

const jamDi = (zona: string, kini: Date) =>
  kini.toLocaleTimeString('en-GB', { timeZone: zona, hour: '2-digit', minute: '2-digit' });

export function Kaki() {
  const { tr, bahasa } = useBahasa();
  const { masuk } = useRencana();
  const kaki = useRef<HTMLElement>(null);
  const [kini, setKini] = useState(() => new Date());

  useEffect(() => {
    const id = window.setInterval(() => setKini(new Date()), 10_000);
    return () => window.clearInterval(id);
  }, []);

  const keAtas = () => {
    const tenang = matchMedia('(prefers-reduced-motion: reduce)').matches;
    // Beranda punya wadah gulir sendiri, halaman lain memakai jendela.
    const wadah = kaki.current?.closest('[data-gulir]') ?? window;
    wadah.scrollTo({ top: 0, behavior: tenang ? 'auto' : 'smooth' });
  };
  const ikuti = (e: React.PointerEvent<HTMLElement>) => {
    const kotak = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--x', `${((e.clientX - kotak.left) / kotak.width) * 100}%`);
  };

  return (
    <footer ref={kaki} className="kaki" onPointerMove={ikuti}>
      <div className="kaki-isi">
        <div className="kaki-atas">
          <div className="kaki-ajak">
            <h2>{tr('Mulai dari satu langkah kecil hari ini.')}</h2>
            <Link className="btn cta" to="/checklist">
              {tr('Mulai checklist')}
            </Link>
          </div>
          <nav className="kaki-tautan" aria-label={tr('Tautan bawah')}>
            <ul>
              {JELAJAH.map(([ke, nama]) => (
                <li key={ke}>
                  <Link to={ke}>{tr(nama)}</Link>
                </li>
              ))}
            </ul>
            <ul>
              <li>
                <Link to={masuk ? '/dossier' : '/masuk'}>{tr(masuk ? 'Paspor saya' : 'Masuk')}</Link>
              </li>
              <li>
                <Link to="/about">{tr('Tentang kami')}</Link>
              </li>
              <li>
                <button type="button" onClick={() => ubah(() => ({ bahasa: bahasa === 'id' ? 'en' : 'id' }))}>
                  {bahasa === 'id' ? 'English' : 'Bahasa Indonesia'}
                </button>
              </li>
              <li>
                <button type="button" onClick={keAtas}>
                  {tr('Kembali ke atas')}
                </button>
              </li>
            </ul>
          </nav>
        </div>

        <section aria-label={tr('Jam di negara tujuan')}>
          <p className="kaki-jam-judul">{tr('Di sana sekarang jam berapa?')}</p>
          <ul className="kaki-jam">
            {KOTA.map(({ c, kota, zona }) => (
              <li key={c}>
                <Link to={`/explore?negara=${c}`}>
                  <time>{jamDi(zona, kini)}</time>
                  <span>
                    <img src={`/gambar/bendera/${c.toLowerCase()}.webp`} alt="" loading="lazy" width="24" height="18" />
                    {kota}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <div className="kaki-catatan">
          <span>© 2026 Young Explorers Network</span>
          <span>{tr('Angka rupiah memakai kurs 24 Desember 2026.')}</span>
        </div>
      </div>
      <p className="kaki-nama" aria-hidden="true">
        NomadScholar
      </p>
    </footer>
  );
}
