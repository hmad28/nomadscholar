import { useBahasa } from '../bahasa';

/** Tiga langkah singkat yang menjelaskan cara memakai sebuah halaman. */
export function CaraKerja({ judul, langkah }: { judul: string; langkah: [judul: string, isi: string][] }) {
  const { tr } = useBahasa();
  return (
    <div>
      <h2 className="judul2">{tr(judul)}</h2>
      <ol className="cara">
        {langkah.map(([a, b], i) => (
          <li key={a}>
            <span aria-hidden="true">{i + 1}</span>
            <div>
              <b>{tr(a)}</b>
              <p>{tr(b)}</p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}
