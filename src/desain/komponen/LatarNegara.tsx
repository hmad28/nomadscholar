import { useState } from 'react';
import { IKON } from '../data/ikon';

/** Foto ikonik negara sebagai latar. Foto lama tetap di bawah sampai yang baru selesai dimuat, lalu berganti halus. */
export function LatarNegara({ kode }: { kode: string }) {
  const [lapis, setLapis] = useState([kode]);
  const [siap, setSiap] = useState<string[]>([]);
  if (lapis[lapis.length - 1] !== kode) setLapis([...lapis.slice(-1), kode]);
  return (
    <div className="latar" aria-hidden="true">
      {lapis.map((c) => {
        const alamat = `/gambar/ikon/${c.toLowerCase()}`;
        return (
          <img
            key={c}
            src={`${alamat}.webp`}
            srcSet={`${alamat}-kecil.webp 800w, ${alamat}.webp 1600w`}
            sizes="100vw"
            alt=""
            className={siap.includes(c) ? 'siap' : undefined}
            style={{ objectPosition: `50% ${IKON[c].y}%` }}
            onLoad={() => setSiap((s) => (s.includes(c) ? s : [...s, c]))}
          />
        );
      })}
    </div>
  );
}
