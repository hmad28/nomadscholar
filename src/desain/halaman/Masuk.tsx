import { useState } from 'react';
import { Link, Navigate, useSearchParams } from 'react-router-dom';
import { DOKUMEN, KELAS, MAKS_FOKUS, NEGARA_FOKUS } from '../data/fokus';
import { BenderaKibar } from '../komponen/BenderaKibar';
import { BumiPutar } from '../komponen/BumiPutar';
import { Nav } from '../komponen/Nav';
import { KOSONG, pilihFokus, balik as tukar, ubah, useRencana } from '../rencana';
import { useBahasa } from '../bahasa';

const JUDUL_SISI = [
  'Simpan rencanamu, lanjut kapan saja.',
  'Setiap negara punya syarat yang beda.',
  'Sedikit lagi, paspormu siap dipakai.',
];

const gabung = (isi: string[], dan: string) =>
  isi.length > 1 ? `${isi.slice(0, -1).join(', ')} ${dan} ${isi[isi.length - 1]}` : (isi[0] ?? '');

/**
 * Versi demo: akun hanya ada di browser ini. Kata sandi tidak disimpan dan tidak dicek,
 * sampai halaman ini disambungkan ke src/api/client.ts.
 */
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
  const [baru, setBaru] = useState(r.akun === null);
  const [k, setK] = useState(2);
  const [f, setF] = useState(() => denganTarget(r.akun ? [] : r.fokus));
  const [punya, setPunya] = useState(r.akun ? [] : r.dokumen);
  const [nama, setNama] = useState('');
  const [email, setEmail] = useState('');
  const [kataSandi, setKataSandi] = useState('');
  const [salah, setSalah] = useState('');

  if (r.masuk) return <Navigate to={asal} replace />;

  const ganti = (b: boolean) => {
    setBaru(b);
    setSalah('');
  };
  const kirim = (e: React.FormEvent) => {
    e.preventDefault();
    if (baru && !nama.trim()) return setSalah('Isi nama panggilanmu dulu.');
    if (!/^\S+@\S+\.\S+$/.test(email.trim())) return setSalah('Emailnya belum lengkap. Contoh: nama@email.com.');
    if (kataSandi.length < 8) return setSalah('Kata sandi minimal 8 huruf atau angka.');
    setSalah('');
    if (baru) return setNo(2);
    if (r.akun?.email !== email.trim().toLowerCase()) {
      return setSalah('Belum ada akun dengan email itu di browser ini. Bikin akun dulu, yuk.');
    }
    ubah((x) => ({ masuk: true, fokus: denganTarget(x.fokus) }));
  };

  const pilihan = NEGARA_FOKUS.filter((n) => f.includes(n.c));
  const ada = pilihan.length > 0;
  const namaNegara = gabung(
    pilihan.map((n) => tr(n.n)),
    tr('dan'),
  );
  const tab = (on: boolean) => (on ? ['#FFFFFF', '#2A0B20'] : ['transparent', '#FFFFFF']);
  const v = {
    no,
    urut: no > 1 || baru,
    sandi: tr(baru ? 'Minimal 8 huruf atau angka' : 'Kata sandimu'),
    sandiAuto: baru ? 'new-password' : 'current-password',
    lebar: no === 1 ? '540px' : '760px',
    a: no === 1,
    b: no === 2,
    c: no === 3,
    daftar: baru,
    lama: !baru,
    judul: tr(baru ? 'Bikin akun' : 'Masuk lagi'),
    tombol: tr(baru ? 'Bikin akun' : 'Masuk'),
    besar: tr(JUDUL_SISI[no - 1]),
    kedaftar: () => ganti(true),
    kemasuk: () => ganti(false),
    b1: tab(baru)[0],
    i1: tab(baru)[1],
    b2: tab(!baru)[0],
    i2: tab(!baru)[1],
    nama,
    onNama: (e: React.ChangeEvent<HTMLInputElement>) => setNama(e.target.value),
    email,
    onEmail: (e: React.ChangeEvent<HTMLInputElement>) => setEmail(e.target.value),
    kataSandi,
    onSandi: (e: React.ChangeEvent<HTMLInputElement>) => setKataSandi(e.target.value),
    salah: tr(salah),
    kirim,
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
    lanjut: () => setNo(3),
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
    simpan: () =>
      ubah((x) => ({
        // Akun lama di browser ini diganti, jadi isiannya tidak boleh ikut ke akun baru.
        ...(x.akun ? { ...KOSONG, bahasa: x.bahasa } : {}),
        akun: { nama: nama.trim(), email: email.trim().toLowerCase(), kelas: k },
        masuk: true,
        fokus: f,
        dokumen: punya,
      })),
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
            {v.urut && (
              <p style={{ margin: 0, fontWeight: 600, color: '#EBD3E1' }}>
                {tr('Bagian')} {v.no} {tr('dari 3')}
              </p>
            )}
            {v.a && (
              <form
                className="muncul"
                onSubmit={v.kirim}
                style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}
              >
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
                  {v.judul}
                </h1>
                <div
                  role="group"
                  aria-label={tr('Pilih')}
                  style={{
                    display: 'flex',
                    borderRadius: '12px',
                    overflow: 'hidden',
                    background: 'rgba(255,255,255,0.14)',
                  }}
                >
                  <button
                    type="button"
                    onClick={v.kedaftar}
                    aria-pressed={v.daftar}
                    style={{ flex: 1, minHeight: '50px', border: 0, background: v.b1, color: v.i1, fontWeight: 700 }}
                  >
                    {tr('Belum punya akun')}
                  </button>
                  <button
                    type="button"
                    onClick={v.kemasuk}
                    aria-pressed={v.lama}
                    style={{ flex: 1, minHeight: '50px', border: 0, background: v.b2, color: v.i2, fontWeight: 700 }}
                  >
                    {tr('Sudah punya akun')}
                  </button>
                </div>
                {v.daftar && (
                  <label style={{ display: 'flex', flexDirection: 'column', gap: '6px', fontWeight: 600 }}>
                    <span>{tr('Nama panggilan')}</span>
                    <input
                      type="text"
                      autoComplete="nickname"
                      maxLength={40}
                      value={v.nama}
                      onChange={v.onNama}
                      placeholder={tr('Contoh: Alya')}
                      style={{
                        minHeight: '54px',
                        boxSizing: 'border-box',
                        width: '100%',
                        padding: '0 16px',
                        border: '1.5px solid rgba(255,255,255,0.5)',
                        borderRadius: '12px',
                        background: 'rgba(27,8,20,0.4)',
                        color: '#FFFFFF',
                        fontSize: '18px',
                      }}
                    />
                  </label>
                )}
                <label style={{ display: 'flex', flexDirection: 'column', gap: '6px', fontWeight: 600 }}>
                  <span>{tr('Email')}</span>
                  <input
                    type="email"
                    autoComplete="email"
                    maxLength={120}
                    value={v.email}
                    onChange={v.onEmail}
                    placeholder={tr('nama@email.com')}
                    style={{
                      minHeight: '54px',
                      boxSizing: 'border-box',
                      width: '100%',
                      padding: '0 16px',
                      border: '1.5px solid rgba(255,255,255,0.5)',
                      borderRadius: '12px',
                      background: 'rgba(27,8,20,0.4)',
                      color: '#FFFFFF',
                      fontSize: '18px',
                    }}
                  />
                </label>
                <label style={{ display: 'flex', flexDirection: 'column', gap: '6px', fontWeight: 600 }}>
                  <span>{tr('Kata sandi')}</span>
                  <input
                    type="password"
                    autoComplete={v.sandiAuto}
                    maxLength={128}
                    value={v.kataSandi}
                    onChange={v.onSandi}
                    placeholder={v.sandi}
                    style={{
                      minHeight: '54px',
                      boxSizing: 'border-box',
                      width: '100%',
                      padding: '0 16px',
                      border: '1.5px solid rgba(255,255,255,0.5)',
                      borderRadius: '12px',
                      background: 'rgba(27,8,20,0.4)',
                      color: '#FFFFFF',
                      fontSize: '18px',
                    }}
                  />
                </label>
                <button
                  className="btn cta"
                  type="submit"
                  style={{
                    minHeight: '52px',
                    padding: '0 26px',
                    border: 0,
                    borderRadius: '12px',
                    fontWeight: 700,
                    background: '#FF5A4A',
                    color: '#2A0B20',
                    fontSize: '18px',
                  }}
                >
                  {v.tombol}
                </button>
                {v.daftar && r.akun && (
                  <p style={{ margin: 0, color: '#EBD3E1' }}>
                    {tr('Browser ini sudah punya akun {nama}. Kalau bikin akun baru, isian yang lama dihapus.', {
                      nama: r.akun.nama,
                    })}
                  </p>
                )}
                {v.salah && (
                  <p role="alert" style={{ margin: 0, fontWeight: 600, color: '#FFC9C2' }}>
                    {v.salah}
                  </p>
                )}
                <Link
                  to="/explore"
                  style={{
                    minHeight: '44px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontWeight: 700,
                  }}
                >
                  {tr('Lihat-lihat dulu tanpa akun')}
                </Link>
              </form>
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
