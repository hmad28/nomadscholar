import { useEffect, useRef, useState } from 'react';
import { useBahasa } from '../bahasa';
import type { Globe, TitikPandang } from '../globe/mesin.js';
import { muatGlobe } from '../globe/muat';

const AWAL: [number, number] = [6, 116];
const TAN15 = Math.tan(Math.PI / 12);

/** Di layar lebar Bumi tampil utuh di belakang kartu kaca. Di HP separuhnya muncul dari bawah supaya tetap besar. */
function pandang(kanvas: HTMLElement, [lat, lon]: [number, number], geser: boolean): TitikPandang {
  const { clientWidth: W, clientHeight: H } = kanvas;
  const hp = window.innerWidth <= 860;
  const jari = hp ? Math.min(W * 0.46, H * 0.68) : Math.min(W * 0.34, H * 0.46);
  return {
    lat,
    lon,
    tr: 0,
    pitch: 0,
    d: Math.hypot(1, H / (2 * jari * TAN15)),
    ox: hp ? 0 : geser ? -0.23 : -0.1,
    oy: hp ? 0.47 : 0.04,
  };
}

/** Bumi 3D yang bisa diputar. Negara di `tanda` diberi tiang bendera, dan Bumi berputar ke yang terakhir dipilih. */
export function BumiPutar({ tanda, geser }: { tanda: string[]; geser: boolean }) {
  const { tr } = useBahasa();
  const [siap, setSiap] = useState(false);
  const kanvas = useRef<HTMLCanvasElement>(null);
  const globe = useRef<Globe | null>(null);
  const arah = useRef(AWAL);
  const tandaRef = useRef(tanda);
  const geserRef = useRef(geser);

  useEffect(() => {
    const cv = kanvas.current;
    if (!cv) return;
    let pergi = false;
    muatGlobe()
      .then(({ mount, bentuk, tekstur }) => {
        if (pergi) return;
        const titik = pandang(cv, arah.current, geserRef.current);
        globe.current = mount(cv, {
          bentuk,
          tekstur,
          stops: [titik, titik],
          route: false,
          speed: 5,
          dragOn: cv,
          keepDrag: true,
          sentuh: true,
          putar: 5,
          tanda: tandaRef.current,
          onReady: () => setSiap(true),
        });
      })
      .catch(() => undefined); // Tanpa WebGL, gambar Buminya tetap tampil.
    const ukur = () => globe.current?.set(pandang(cv, arah.current, geserRef.current));
    window.addEventListener('resize', ukur);
    return () => {
      pergi = true;
      window.removeEventListener('resize', ukur);
      globe.current?.destroy();
      globe.current = null;
    };
  }, []);

  useEffect(() => {
    const baru = tanda.find((c) => !tandaRef.current.includes(c));
    tandaRef.current = tanda;
    globe.current?.tandai(tanda);
    if (baru && globe.current && kanvas.current) {
      arah.current = globe.current.wajah(baru);
      globe.current.fly(pandang(kanvas.current, arah.current, geserRef.current));
    }
  }, [tanda]);

  useEffect(() => {
    // Kartunya melebar di langkah 2 dan 3, jadi Buminya bergeser ke kiri.
    if (geserRef.current === geser) return;
    geserRef.current = geser;
    if (kanvas.current) globe.current?.fly(pandang(kanvas.current, arah.current, geser));
  }, [geser]);

  const tombol = (e: React.KeyboardEvent) => {
    const x = { ArrowLeft: -20, ArrowRight: 20 }[e.key] ?? 0;
    const y = { ArrowUp: 12, ArrowDown: -12 }[e.key] ?? 0;
    if (!x && !y) return;
    e.preventDefault();
    globe.current?.geser(x, y);
  };

  return (
    <div className="bumi">
      {!siap && <img src="/gambar/portal/id.webp" alt="" />}
      <canvas
        ref={kanvas}
        role="img"
        tabIndex={0}
        aria-label={tr('Bumi 3D yang bisa diputar dengan digeser atau tombol panah')}
        onKeyDown={tombol}
        style={{ opacity: siap ? 1 : 0 }}
      />
      {siap && <p className="bumi-petunjuk">{tr('Geser untuk memutar Bumi')}</p>}
    </div>
  );
}
