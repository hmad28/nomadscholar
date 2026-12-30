import { cloneElement, type InputHTMLAttributes, type ReactElement, type ReactNode, useRef, useState } from 'react';
import { Link, Navigate, useSearchParams } from 'react-router-dom';
import { DOKUMEN, KELAS, MAKS_FOKUS, NEGARA_FOKUS } from '../data/fokus';
import { BenderaKibar } from '../komponen/BenderaKibar';
import { BumiPutar } from '../komponen/BumiPutar';
import { Nav } from '../komponen/Nav';
import { daftarAkun, masukAkun } from '../akun';
import { pilihFokus, balik as tukar, ubah, useRencana } from '../rencana';
import { useBahasa } from '../bahasa';

const JUDUL_SISI = [
  'Simpan rencanamu, lanjut kapan saja.',
  'Setiap negara punya syarat yang beda.',
  'Sedikit lagi, paspormu siap dipakai.',
];

const gabung = (isi: string[], dan: string) =>
  isi.length > 1 ? `${isi.slice(0, -1).join(', ')} ${dan} ${isi[isi.length - 1]}` : (isi[0] ?? '');

/** Usul nama pengguna dari nama panggilan: huruf kecil, tanpa spasi dan tanda baca. */
const rapikan = (x: string) =>
  x
    .toLowerCase()
    .normalize('NFD')
    .replace(/[^a-z0-9_]/g, '')
    .slice(0, 20);

type Kolom = 'nama' | 'pengguna' | 'sandi' | 'umum';

/** Satu kolom isian: judul, input, lalu keterangan atau pesan salahnya. */
function Isian({
  label,
  nama,
  salah,
  bantuan,
  sisi,
  children,
}: {
  label: string;
  nama: Kolom;
  salah?: string;
  bantuan?: string;
  sisi?: ReactNode;
  children: ReactElement<InputHTMLAttributes<HTMLInputElement>>;
}) {
  const ket = `${nama}-ket`;
  return (
    <div className={salah ? 'isian salah' : 'isian'}>
      <label htmlFor={`isi-${nama}`}>{label}</label>
      <div className="wadah">
        {cloneElement(children, {
          id: `isi-${nama}`,
          name: nama,
          'aria-invalid': salah ? true : undefined,
          'aria-describedby': salah || bantuan ? ket : undefined,
        })}
        {sisi}
      </div>
      {(salah || bantuan) && (
        <p id={ket} role={salah ? 'alert' : undefined}>
          {salah ?? bantuan}
        </p>
      )}
    </div>
  );
}

/** Akunnya langsung jadi di langkah 1. Langkah 2 dan 3 cuma melengkapi, jadi boleh dilewati. */
export function Masuk() {
  const { tr } = useBahasa();
  const r = useRencana();
  const [cari] = useSearchParams();
  const tuju = cari.get('asal') ?? '';
  // Hanya alamat di dalam situs ini, supaya link masuk tidak bisa dipakai mengarahkan ke situs lain.
  const asal = /^\/(?![/\\])/.test(tuju) ? tuju : '/dossier';
  const target = NEGARA_FOKUS.find((n) => n.c === cari.get('target'))?.c;
  const denganTarget = (isi: string[]) => (target && !isi.includes(target) ? pilihFokus(isi, target) : isi);
  const [no, setNo] = useState(1);
  const [baru, setBaru] = useState(!r.akun?.pengguna);
  const [k, setK] = useState(r.akun?.kelas ?? 2);
  const [f, setF] = useState(() => denganTarget(r.fokus));
  const [punya, setPunya] = useState(r.dokumen);
  const [nama, setNama] = useState('');
  const [pengguna, setPengguna] = useState(r.akun?.pengguna ?? '');
  const [ketikSendiri, setKetikSendiri] = useState(false);
  const [sandi, setSandi] = useState('');
  const [lihat, setLihat] = useState(false);
  const [sibuk, setSibuk] = useState(false);
  const [lokal, setLokal] = useState(false);
  const [usul, setUsul] = useState('');
  const [salah, setSalah] = useState<{ di: Kolom; teks: string } | null>(null);
  const form = useRef<HTMLFormElement>(null);

  if (r.masuk && no === 1 && !sibuk) return <Navigate to={asal} replace />;

  const gagal = (di: Kolom, teks: string) => {
    setSalah({ di, teks });
    form.current?.querySelector<HTMLInputElement>(`[name="${di}"]`)?.focus();
  };
  const ganti = (b: boolean) => {
    setBaru(b);
    setSalah(null);
    setUsul('');
  };
  const kirim = async (e: React.FormEvent) => {
    e.preventDefault();
    if (sibuk) return;
    const id = pengguna.trim().toLowerCase();
    if (baru && !nama.trim()) return gagal('nama', 'Isi nama panggilanmu dulu.');
    if (id.includes('@')) return gagal('pengguna', 'Pakai nama pengguna, bukan email. Contoh: alya_27.');
    if (!/^[a-z0-9_]{3,20}$/.test(id)) {
      return gagal('pengguna', 'Pakai 3 sampai 20 huruf kecil, angka, atau garis bawah, tanpa spasi.');
    }
    if (sandi.length < 8) return gagal('sandi', 'Kata sandi minimal 8 huruf atau angka.');
    setSalah(null);
    setUsul('');
    setSibuk(true);
    const hasil = baru ? await daftarAkun(id, nama.trim(), sandi) : await masukAkun(id, sandi, r);
    if (hasil.salah) {
      setSibuk(false);
      if (hasil.dipakai) setUsul(`${id.slice(0, 16)}_${Math.floor(10 + Math.random() * 90)}`);
      return gagal(hasil.dipakai ? 'pengguna' : 'umum', hasil.salah);
    }
    if (baru) {
      setLokal(hasil.lokal === true);
      setNo(2);
    } else if (target) ubah((x) => ({ fokus: denganTarget(x.fokus) }));
    setSibuk(false);
  };

  const galat = (di: Kolom) => (salah?.di === di ? tr(salah.teks) : undefined);

  const pilihan = NEGARA_FOKUS.filter((n) => f.includes(n.c));
  const ada = pilihan.length > 0;
  const namaNegara = gabung(
    pilihan.map((n) => tr(n.n)),
    tr('dan'),
  );
  const tab = (on: boolean) => (on ? ['#FFFFFF', '#2A0B20'] : ['transparent', '#FFFFFF']);
  const v = {
    no,
    lebar: no === 1 ? '540px' : '760px',
    a: no === 1,
    b: no === 2,
    c: no === 3,
    daftar: baru,
    lama: !baru,
    judul: tr(baru ? 'Bikin akun' : 'Masuk lagi'),
    tombol: tr(sibuk ? 'Sebentar, ya...' : baru ? 'Bikin akun' : 'Masuk'),
    besar: tr(JUDUL_SISI[no - 1]),
    kedaftar: () => ganti(true),
    kemasuk: () => ganti(false),
    b1: tab(baru)[0],
    i1: tab(baru)[1],
    b2: tab(!baru)[0],
    i2: tab(!baru)[1],
    kelas: KELAS.map((t, i) => ({
      t: tr(t),
      on: k === i,
      bg: k === i ? '#62E6C3' : 'rgba(255,255,255,0.14)',
      ink: k === i ? '#2A0B20' : '#FFFFFF',
      pick: () => setK(i),
    })),
    negara: NEGARA_FOKUS.map((n) => {
      const on = f.includes(n.c);
      const off = !on && f.length >= MAKS_FOKUS;
      return {
        n: tr(n.n),
        img: n.img,
        on,
        off,
        op: off ? 0.45 : 1,
        bg: on ? 'rgba(98,230,195,0.2)' : 'rgba(27,8,20,0.45)',
        ring: on ? 'inset 0 0 0 3px #62E6C3' : 'none',
        pick: () => setF((x) => pilihFokus(x, n.c)),
      };
    }),
    belum: !ada,
    lBg: ada ? '#FF5A4A' : 'rgba(255,255,255,0.14)',
    lInk: ada ? '#2A0B20' : '#EBD3E1',
    lanjut: () => {
      ubah((x) => ({ fokus: f, akun: x.akun && { ...x.akun, kelas: k } }));
      setNo(3);
    },
    balik: () => setNo(2),
    pilihan: ada ? tr('Kamu pilih {negara}', { negara: namaNegara }) : tr('Belum ada yang dipilih'),
    namaNegara,
    dok: Object.keys(DOKUMEN)
      .filter((d) => pilihan.some((n) => n.d.includes(d)))
      .map((d) => ({
        t: tr(DOKUMEN[d][0]),
        on: punya.includes(d),
        tick: () => setPunya((x) => tukar(x, d)),
      })),
    simpan: () => ubah(() => ({ dokumen: punya })),
  };
  return (
    <div
      style={{
        background: '#1B0814',
        color: '#FFFFFF',
        fontFamily: "'Figtree', system-ui, sans-serif",
        fontSize: '17px',
        lineHeight: '1.55',
        minHeight: '100vh',
      }}
    >
      <div style={{ position: 'sticky', top: 0, zIndex: 5 }}>
        <Nav active="" />
      </div>
      <div className="msk2">
        <aside className="sisi">
          <div className="isi">
            <p
              style={{
                margin: 0,
                fontFamily: "'Bricolage Grotesque', system-ui, sans-serif",
                fontWeight: 800,
                letterSpacing: '-0.03em',
                fontSize: 'clamp(28px, 3.4vw, 50px)',
                lineHeight: '1.1',
                textWrap: 'balance',
              }}
            >
              {v.besar}
            </p>
            <BumiPutar tanda={f} geser={no > 1} />
          </div>
        </aside>
        <main className="utama">
          <div className="kaca" style={{ maxWidth: v.lebar }}>
            {(baru || no > 1) && (
              <ol className="maju" aria-label={tr('Bagian {n} dari 3', { n: no })}>
                {['Akun', 'Negara', 'Dokumen'].map((t, i) => (
                  <li
                    key={t}
                    className={i < no ? 'sampai' : undefined}
                    aria-current={i === no - 1 ? 'step' : undefined}
                  >
                    {tr(t)}
                  </li>
                ))}
              </ol>
            )}
            {v.a && (
              <form ref={form} className="muncul masuk" onSubmit={kirim} noValidate>
                <h1>{v.judul}</h1>
                <div className="pilah" role="group" aria-label={tr('Pilih')}>
                  <button type="button" onClick={v.kedaftar} aria-pressed={v.daftar}>
                    {tr('Belum punya akun')}
                  </button>
                  <button type="button" onClick={v.kemasuk} aria-pressed={v.lama}>
                    {tr('Sudah punya akun')}
                  </button>
                </div>
                {v.daftar && (
                  <Isian label={tr('Nama panggilan')} nama="nama" salah={galat('nama')}>
                    <input
                      autoComplete="nickname"
                      maxLength={40}
                      value={nama}
                      onChange={(e) => {
                        setNama(e.target.value);
                        if (!ketikSendiri) setPengguna(rapikan(e.target.value));
                      }}
                      placeholder={tr('Contoh: Alya')}
                    />
                  </Isian>
                )}
                <Isian
                  label={tr('Nama pengguna')}
                  nama="pengguna"
                  salah={galat('pengguna')}
                  bantuan={v.daftar ? tr('Dipakai buat masuk lagi nanti, jadi dicatat ya.') : undefined}
                >
                  <input
                    autoComplete="username"
                    autoCapitalize="none"
                    autoCorrect="off"
                    spellCheck={false}
                    maxLength={40}
                    value={pengguna}
                    onChange={(e) => {
                      setKetikSendiri(true);
                      setPengguna(e.target.value.toLowerCase());
                    }}
                    placeholder={tr('Contoh: alya_27')}
                  />
                </Isian>
                {usul && (
                  <button
                    type="button"
                    className="usul"
                    onClick={() => {
                      setPengguna(usul);
                      setKetikSendiri(true);
                      setSalah(null);
                      setUsul('');
                    }}
                  >
                    {tr('Pakai {nama}', { nama: usul })}
                  </button>
                )}
                <Isian
                  label={tr('Kata sandi')}
                  nama="sandi"
                  salah={galat('sandi')}
                  bantuan={v.daftar ? tr('Minimal 8 huruf atau angka') : undefined}
                  sisi={
                    <button type="button" className="lihat" onClick={() => setLihat(!lihat)}>
                      {tr(lihat ? 'Sembunyikan' : 'Lihat')}
                    </button>
                  }
                >
                  <input
                    type={lihat ? 'text' : 'password'}
                    autoComplete={baru ? 'new-password' : 'current-password'}
                    autoCapitalize="none"
                    maxLength={128}
                    value={sandi}
                    onChange={(e) => setSandi(e.target.value)}
                  />
                </Isian>
                {salah?.di === 'umum' && (
                  <p role="alert" className="galat">
                    {tr(salah.teks)}
                  </p>
                )}
                <button className="btn cta kirim" type="submit" aria-busy={sibuk}>
                  {sibuk && <span className="putar" aria-hidden="true" />}
                  {v.tombol}
                </button>
                <Link className="lewati" to="/explore">
                  {tr('Lihat-lihat dulu tanpa akun')}
                </Link>
              </form>
            )}
            {no === 2 && (
              <p className={lokal ? 'kabar lokal' : 'kabar'} role="status">
                <b>{tr('Halo, {nama}! Akunmu sudah jadi.', { nama: r.akun?.nama ?? '' })}</b>
                {lokal
                  ? tr('Server lagi nggak bisa dihubungi, jadi akunmu baru tersimpan di browser ini.')
                  : tr('Masuk lagi pakai nama pengguna {id} dari perangkat mana pun.', { id: r.akun?.pengguna ?? '' })}
              </p>
            )}
            {v.b && (
              <div className="muncul" style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                <div>
                  <h1
                    style={{
                      margin: 0,
                      fontFamily: "'Bricolage Grotesque', system-ui, sans-serif",
                      fontWeight: 800,
                      letterSpacing: '-0.03em',
                      fontSize: 'clamp(28px, 3.1vw, 44px)',
                      lineHeight: '1.1',
                    }}
                  >
                    {tr('Pilih negara targetmu')}
                  </h1>
                  <p style={{ margin: '8px 0 0', fontSize: '18px', color: '#EBD3E1' }}>
                    {tr('Pilih satu sampai tiga. Bisa diganti kapan saja.')}
                  </p>
                </div>
                <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '8px' }}>
                  <span style={{ fontWeight: 600, marginRight: '6px' }}>{tr('Kamu sekarang')}</span>
                  {v.kelas.map((k, i) => (
                    <button
                      key={i}
                      type="button"
                      onClick={k.pick}
                      aria-pressed={k.on}
                      style={{
                        minHeight: '44px',
                        padding: '0 16px',
                        border: 0,
                        borderRadius: '11px',
                        background: k.bg,
                        color: k.ink,
                        fontWeight: 600,
                      }}
                    >
                      {k.t}
                    </button>
                  ))}
                </div>
                <div
                  role="group"
                  aria-label={tr('Negara target')}
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fill, minmax(min(124px, 30%), 1fr))',
                    gap: '10px',
                  }}
                >
                  {v.negara.map((n, i) => (
                    <button
                      key={i}
                      type="button"
                      onClick={n.pick}
                      aria-pressed={n.on}
                      disabled={n.off}
                      style={{
                        padding: '16px 6px 13px',
                        border: 0,
                        borderRadius: '16px',
                        background: n.bg,
                        boxShadow: n.ring,
                        color: '#FFFFFF',
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                      }}
                    >
                      {n.on ? (
                        <BenderaKibar src={n.img} lebar={66} />
                      ) : (
                        <img
                          className="fl"
                          src={n.img}
                          alt=""
                          style={{ width: '66px', marginBottom: '9px', opacity: n.op }}
                        />
                      )}
                      <b style={{ fontSize: '16px', lineHeight: '1.2' }}>{n.n}</b>
                    </button>
                  ))}
                </div>
                <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '12px 22px' }}>
                  <button
                    className="btn"
                    type="button"
                    onClick={v.lanjut}
                    disabled={v.belum}
                    style={{
                      minHeight: '52px',
                      padding: '0 26px',
                      border: 0,
                      borderRadius: '12px',
                      fontWeight: 700,
                      background: v.lBg,
                      color: v.lInk,
                    }}
                  >
                    {tr('Lanjut')}
                  </button>
                  <span aria-live="polite" style={{ fontWeight: 600 }}>
                    {v.pilihan}
                  </span>
                  <Link className="lewati" to={asal}>
                    {tr('Nanti saja')}
                  </Link>
                </div>
              </div>
            )}
            {v.c && (
              <div className="muncul" style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
                <div>
                  <h1
                    style={{
                      margin: 0,
                      fontFamily: "'Bricolage Grotesque', system-ui, sans-serif",
                      fontWeight: 800,
                      letterSpacing: '-0.03em',
                      fontSize: 'clamp(28px, 3.1vw, 44px)',
                      lineHeight: '1.1',
                    }}
                  >
                    {tr('Dokumen apa yang sudah kamu punya?')}
                  </h1>
                  <p style={{ margin: '8px 0 0', fontSize: '18px', color: '#EBD3E1' }}>
                    {tr('Ini daftar untuk')} {v.namaNegara}
                    {tr('. Belum punya semuanya juga nggak apa-apa.')}
                  </p>
                </div>
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(min(300px, 100%), 1fr))',
                    gap: '0 40px',
                  }}
                >
                  {v.dok.map((d, i) => (
                    <label
                      key={i}
                      className="row"
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '14px',
                        minHeight: '58px',
                        borderTop: '1.5px solid rgba(255,255,255,0.22)',
                        fontSize: '18px',
                        lineHeight: '1.3',
                        cursor: 'pointer',
                      }}
                    >
                      <input
                        type="checkbox"
                        checked={d.on}
                        onChange={d.tick}
                        style={{ flex: 'none', width: '25px', height: '25px', margin: 0, accentColor: '#62E6C3' }}
                      />
                      <span>{d.t}</span>
                    </label>
                  ))}
                </div>
                <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '12px 22px' }}>
                  <Link
                    className="btn cta"
                    to={asal}
                    onClick={v.simpan}
                    style={{
                      boxSizing: 'border-box',
                      minHeight: '52px',
                      padding: '0 26px',
                      border: 0,
                      borderRadius: '12px',
                      fontWeight: 700,
                      display: 'flex',
                      alignItems: 'center',
                      background: '#FF5A4A',
                      color: '#2A0B20',
                      textDecoration: 'none',
                    }}
                  >
                    {tr(asal === '/dossier' ? 'Buka paspor saya' : 'Simpan dan lanjut')}
                  </Link>
                  <button
                    type="button"
                    onClick={v.balik}
                    style={{
                      minHeight: '48px',
                      padding: 0,
                      border: 0,
                      background: 'transparent',
                      color: '#DCCBFF',
                      fontWeight: 700,
                    }}
                  >
                    {tr('Ganti negara')}
                  </button>
                </div>
              </div>
            )}
          </div>
        </main>
      </div>
    </div>
  );
}
