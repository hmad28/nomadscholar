import { Link } from 'react-router-dom';
import { useBahasa } from '../bahasa';

/** Alamat halaman masuk yang mengingat asal pengunjung, dan negara yang tadi mau dipilih. */
export const alamatMasuk = (asal: string, target?: string): string =>
  `/masuk?${new URLSearchParams({ asal, ...(target ? { target } : {}) }).toString()}`;

/** Ajakan masuk untuk bagian yang menyimpan isian. Bacaannya sendiri tidak pernah dikunci. */
export function PerluAkun({ judul, isi, asal }: { judul: string; isi: string; asal: string }) {
  const { tr } = useBahasa();
  return (
    <aside className="perlu">
      <div>
        <b>{tr(judul)}</b>
        <p>{tr(isi)}</p>
      </div>
      <Link className="btn cta tombol" to={alamatMasuk(asal)}>
        {tr('Masuk atau bikin akun')}
      </Link>
    </aside>
  );
}
