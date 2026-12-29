import { Link, useNavigate } from 'react-router-dom';
import { useBahasa } from '../bahasa';
import { LANGKAH } from '../data/langkah';
import { CaraKerja } from '../komponen/CaraKerja';
import { LEBAR } from '../komponen/gayaTulisan';
import { Halaman } from '../komponen/Halaman';
import { alamatMasuk, PerluAkun } from '../komponen/PerluAkun';
import { jumlahSelesai, poin, ubah, useRencana } from '../rencana';

/** Tim contoh. Angka di belakang nama adalah jumlah langkah checklist yang sudah dia selesaikan. */
const TIM: { nama: string; kota: string; anggota: [nama: string, langkah: number][] }[] = [
  {
    nama: 'Teman Tokyo',
    kota: 'Kota Bekasi',
    anggota: [
      ['Rafi', 7],
      ['Nadia', 4],
      ['Dimas', 2],
    ],
  },
  {
    nama: 'Rombongan Brunei',
    kota: 'Kota Bogor',
    anggota: [
      ['Salsa', 6],
      ['Ilham', 5],
      ['Putri', 3],
      ['Bagas', 1],
    ],
  },
  {
    nama: 'Berlin Bareng',
    kota: 'Kota Bandung',
    anggota: [
      ['Tiara', 6],
      ['Galih', 4],
    ],
  },
  {
    nama: 'Pejuang Madinah',
    kota: 'Kota Jember',
    anggota: [
      ['Hana', 4],
      ['Yusuf', 3],
      ['Zaki', 1],
    ],
  },
  {
    nama: 'Tim Toronto',
    kota: 'Kota Malang',
    anggota: [
      ['Citra', 3],
      ['Reno', 2],
    ],
  },
];
const N = LANGKAH.length;
/** Anggota contoh dianggap mengerjakan checklist berurutan dari atas. */
const poinContoh = (langkah: number) => LANGKAH.slice(0, langkah).reduce((a, l) => a + l.p, 0);

export function TimBelajar() {
  const { tr, locale } = useBahasa();
  const r = useRencana();
  const pergiKe = useNavigate();
  const punya = r.masuk && r.tim !== null ? TIM[r.tim] : null;
  const poinku = poin(r);
  const beres = jumlahSelesai(r);
  const lanjut = LANGKAH.find((l) => !r.selesai[l.id]);
  const urut = TIM.map((t, i) => {
    const aku = t === punya;
    return {
      ...t,
      i,
      aku,
      jumlah: t.anggota.length + (aku ? 1 : 0),
      poin: t.anggota.reduce((a, [, n]) => a + poinContoh(n), 0) + (aku ? poinku : 0),
    };
  }).sort((a, b) => b.poin - a.poin);
  const gabung = (i: number) => {
    if (!r.masuk) return void pergiKe(alamatMasuk('/squads'));
    ubah(() => ({ tim: i }));
    window.scrollTo(0, 0);
  };

  const caraKerja = (
    <CaraKerja
      judul="Cara kerjanya"
      langkah={[
        ['Pilih satu tim', 'Cari yang kotanya dekat atau negaranya sama. Boleh pindah kapan saja.'],
        ['Kerjakan checklist masing-masing', 'Nggak ada tugas tambahan. Kamu cukup mengerjakan checklist-mu sendiri.'],
        ['Poinmu masuk ke tim', 'Tiap langkah yang beres memberi 50 sampai 150 poin buat tim.'],
      ]}
    />
  );

  return (
    <Halaman
      aktif="tim"
      judul={tr('Tim belajar')}
      ket={tr('Kelompok kecil yang sama-sama menyiapkan kuliah di luar negeri, biar kamu nggak jalan sendirian.')}
    >
      <section className="tumpuk" style={{ ...LEBAR, padding: '48px clamp(20px, 5.5vw, 80px) 72px' }}>
        {punya && (
          <div className="timku">
            <div>
              <h2 className="judul2">{tr('Timmu: {nama}', { nama: tr(punya.nama) })}</h2>
              <p className="ket2">{tr('Ini sejauh mana tiap anggota mengerjakan checklist-nya.')}</p>
              <ul>
                {([[r.akun?.nama ?? '', beres, true], ...punya.anggota] as [string, number, boolean?][]).map(
                  ([nama, n, aku]) => (
                    <li key={nama + String(aku)}>
                      <b>{aku ? tr('{nama} (kamu)', { nama }) : nama}</b>
                      <span>{tr('{a} dari {b} langkah', { a: n, b: N })}</span>
                      <i aria-hidden="true">
                        <i style={{ width: `${(n / N) * 100}%` }} />
                      </i>
                    </li>
                  ),
                )}
              </ul>
              <button type="button" className="taut" onClick={() => ubah(() => ({ tim: null }))}>
                {tr('Keluar dari tim')}
              </button>
            </div>
            <aside>
              <h3>{tr('Sumbanganmu buat tim')}</h3>
              <p className="angka-besar">{tr('{n} poin', { n: poinku.toLocaleString(locale) })}</p>
              {lanjut ? (
                <>
                  <p>
                    {tr('Langkahmu berikutnya: {langkah}. Kalau beres, timmu dapat {p} poin.', {
                      langkah: tr(lanjut.t),
                      p: lanjut.p,
                    })}
                  </p>
                  <Link className="btn cta tombol" to={`/tracks/${lanjut.id}`}>
                    {tr('Kerjakan sekarang')}
                  </Link>
                </>
              ) : (
                <p>{tr('Semua langkahmu sudah beres.')}</p>
              )}
            </aside>
          </div>
        )}
        {!punya && caraKerja}
        {!r.masuk && (
          <PerluAkun
            judul="Mau gabung tim?"
            isi="Masuk dulu, supaya langkah yang kamu selesaikan bisa dihitung jadi poin tim."
            asal="/squads"
          />
        )}
        <div>
          <h2 className="judul2">{tr(punya ? 'Peringkat tim' : 'Pilih timmu')}</h2>
          <p className="ket2">{tr('Diurutkan dari poin terbanyak. Nama tim dan anggotanya masih contoh.')}</p>
          <ol className="daftar-tim">
            {urut.map((t, no) => (
              <li key={t.nama} className={t.aku ? 'aku' : undefined}>
                <span className="no">{no + 1}</span>
                <div>
                  <b>{tr(t.nama)}</b>
                  <p>
                    {tr(t.kota)}, {tr('{n} anggota', { n: t.jumlah })}
                  </p>
                </div>
                <b>{tr('{n} poin', { n: t.poin.toLocaleString(locale) })}</b>
                {t.aku ? (
                  <span className="tanda">{tr('Timmu')}</span>
                ) : (
                  <button type="button" className="btn tombol gelap" onClick={() => gabung(t.i)}>
                    {tr(punya ? 'Pindah' : 'Gabung')}
                  </button>
                )}
              </li>
            ))}
          </ol>
        </div>
        {punya && caraKerja}
      </section>
    </Halaman>
  );
}
