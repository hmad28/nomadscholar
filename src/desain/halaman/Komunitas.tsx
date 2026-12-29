import { Link } from 'react-router-dom';
import { useState } from 'react';
import { NAMA_NEGARA, TOPIK, UTAS_CONTOH, WARNA_AVATAR, type Balasan, type Utas } from '../data/komunitas';
import { Nav } from '../komponen/Nav';
import { balik, sudahLama, ubah, useRencana } from '../rencana';
import { useBahasa } from '../bahasa';

const avatar = (nama: string) => WARNA_AVATAR[nama.charCodeAt(0) % WARNA_AVATAR.length];
const klik = (kunci: string) => () => ubah((r) => ({ bantu: balik(r.bantu, kunci) }));

type Isian = React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>;

export function Komunitas() {
  const { tr, trs } = useBahasa();
  const label = (u: Utas) => tr(u.t) + (u.c ? `, ${tr(NAMA_NEGARA[u.c])}` : '');
  const r = useRencana();
  const [id, setId] = useState(0);
  const [t, setT] = useState('');
  const [neg, setNeg] = useState('');
  const [urut, setUrut] = useState('baru');
  const [form, setForm] = useState(false);
  const [jd, setJd] = useState('');
  const [isi, setIsi] = useState('');
  const [ft, setFt] = useState(TOPIK[0]);
  const [fc, setFc] = useState('');
  const [bls, setBls] = useState('');

  const aku = r.akun?.nama ?? '';
  const milikku: Utas[] = r.utas.map((u) => {
    const lama = sudahLama(u.pada, tr);
    return { id: u.id, j: u.j, i: u.i, c: u.c, t: u.t, o: aku, w: lama.teks, h: lama.jam, b: 0, s: 0, r: [] };
  });
  // Topik (t) tetap kata aslinya karena dipakai untuk menyaring.
  const contoh = UTAS_CONTOH.map((u) => ({ ...trs(u), t: u.t }));
  const semua = [...milikku, ...contoh].map((u) => ({
    ...u,
    r: [
      ...u.r,
      ...r.balasan.filter((b) => b.utas === u.id).map((b): Balasan => [aku, sudahLama(b.pada, tr).teks, b.i, 0, 0]),
    ],
  }));
  const plus = (kunci: string) => (r.bantu.includes(kunci) ? 1 : 0);
  const terlihat = semua
    .filter((u) => (!t || u.t === t) && (!neg || u.c === neg) && (urut !== 'belum' || !u.s))
    .sort((a, b) => (urut === 'bantu' ? b.b - a.b : a.h - b.h));
  const x = semua.find((u) => u.id === id);
  const siap = Boolean(jd.trim() && isi.trim());

  const kirimUtas = (e: React.FormEvent) => {
    e.preventDefault();
    if (!siap) return;
    const baru = { id: Date.now(), j: jd.trim(), i: isi.trim(), c: fc, t: ft, pada: new Date().toISOString() };
    ubah((z) => ({ utas: [baru, ...z.utas] }));
    setForm(false);
    setJd('');
    setIsi('');
    setT('');
    setNeg('');
    setUrut('baru');
  };
  const kirimBal = (e: React.FormEvent) => {
    e.preventDefault();
    if (!bls.trim() || !x) return;
    ubah((z) => ({ balasan: [...z.balasan, { utas: x.id, i: bls.trim(), pada: new Date().toISOString() }] }));
    setBls('');
  };

  const v = {
    masuk: r.masuk,
    tamu: !r.masuk,
    daftar: r.masuk && !x,
    detail: r.masuk && Boolean(x),
    form,
    tulis: () => {
      setForm(true);
      setId(0);
    },
    batal: () => setForm(false),
    jd,
    isi,
    ft,
    fc,
    onJd: (e: Isian) => setJd(e.target.value),
    onIsi: (e: Isian) => setIsi(e.target.value),
    onFt: (e: Isian) => setFt(e.target.value),
    onFc: (e: Isian) => setFc(e.target.value),
    kurang: !siap,
    kBg: siap ? '#FF5A4A' : '#F0E1EA',
    kInk: siap ? '#2A0B20' : '#6B4A60',
    kirimUtas,
    topik: ['', ...TOPIK].map((nama) => ({
      t: tr(nama || 'Semua'),
      on: t === nama,
      bg: t === nama ? '#3A0F2D' : '#F0E1EA',
      ink: t === nama ? '#FFFFFF' : '#2A0B20',
      pick: () => setT(nama),
    })),
    neg,
    onNeg: (e: Isian) => setNeg(e.target.value),
    urut,
    onUrut: (e: Isian) => setUrut(e.target.value),
    utas: terlihat.map((u) => ({
      j: u.j,
      i: u.i,
      o: u.o,
      w: u.w,
      b: u.b + plus(`u${u.id}`),
      tag: label(u),
      a: u.o[0],
      av: avatar(u.o),
      n: u.r.length,
      jt: tr(u.s ? 'terjawab' : 'balasan'),
      jb: u.s ? '#C8F7E9' : '#F0E1EA',
      buka: () => {
        setId(u.id);
        setForm(false);
        window.scrollTo(0, 0);
      },
    })),
    kosong: terlihat.length === 0,
    kembali: () => {
      setId(0);
      setBls('');
    },
    x: {
      j: x?.j ?? '',
      o: x?.o ?? '',
      w: x?.w ?? '',
      i: x?.i ?? '',
      tag: x ? label(x) : '',
      a: x?.o[0] ?? '',
      av: x ? avatar(x.o) : '',
      b: x ? x.b + plus(`u${x.id}`) : 0,
      sud: r.bantu.includes(`u${id}`),
      bb: r.bantu.includes(`u${id}`) ? '#62E6C3' : '#F0E1EA',
      bantu: klik(`u${id}`),
      lt: tr(r.lapor.includes(id) ? 'Laporan terkirim' : 'Laporkan'),
      lapor: () => ubah((z) => ({ lapor: z.lapor.includes(id) ? z.lapor : [...z.lapor, id] })),
      nt: x?.r.length ? tr('{n} balasan', { n: x.r.length }) : tr('Belum ada balasan'),
    },
    bal: (x?.r ?? []).map(([o, w, teks, b, terpilih], n) => {
      const kunci = `r${id}_${n}`;
      return {
        o,
        w,
        i: teks,
        b: b + plus(kunci),
        sud: r.bantu.includes(kunci),
        ok: terpilih ? tr('Jawaban terpilih') : '',
        bg: terpilih ? '#C8F7E9' : '#FFFFFF',
        a: o[0],
        av: avatar(o),
        bantu: klik(kunci),
      };
    }),
    bls,
    onBls: (e: Isian) => setBls(e.target.value),
    kirimBal,
  };
  return (
    <div
      style={{
        background: '#FDF6FA',
        color: '#2A0B20',
        fontFamily: "'Figtree', system-ui, sans-serif",
        fontSize: '17px',
        lineHeight: '1.55',
        minHeight: '100vh',
      }}
    >
      <div style={{ position: 'sticky', top: 0, zIndex: 5 }}>
        <Nav active="komunitas" />
      </div>
      <section className="kepala" style={{ background: '#3A0F2D', color: '#FFFFFF' }}>
        <div
          style={{
            maxWidth: '1440px',
            margin: '0 auto',
            boxSizing: 'border-box',
            padding: '48px clamp(20px, 5.5vw, 80px)',
            minHeight: '232px',
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '24px 64px',
          }}
        >
          <div style={{ flex: '999 1 460px', minWidth: '0' }}>
            <h1
              style={{
                margin: 0,
                fontFamily: "'Bricolage Grotesque', system-ui, sans-serif",
                fontWeight: 800,
                letterSpacing: '-0.03em',
                fontSize: 'clamp(38px, 4.8vw, 66px)',
                lineHeight: '1.05',
              }}
            >
              {tr('Komunitas')}
            </h1>
            <p style={{ margin: '12px 0 0', maxWidth: '620px', fontSize: '20px', color: '#F7E4EE' }}>
              {tr('Tanya, berbagi pengalaman, dan cari teman seperjuangan.')}
            </p>
          </div>
          {v.masuk && (
            <button
              className="btn cta"
              type="button"
              onClick={v.tulis}
              style={{
                minHeight: '52px',
                padding: '0 26px',
                border: 0,
                borderRadius: '12px',
                fontWeight: 700,
                background: '#FF5A4A',
                color: '#2A0B20',
              }}
            >
              {tr('Buka utas baru')}
            </button>
          )}
        </div>
      </section>
      {v.tamu && (
        <section
          style={{
            maxWidth: '1440px',
            margin: '0 auto',
            boxSizing: 'border-box',
            padding: '72px clamp(20px, 5.5vw, 80px)',
            display: 'flex',
            flexWrap: 'wrap',
            gap: '40px 72px',
            alignItems: 'flex-start',
          }}
        >
          <div
            style={{
              flex: '1 1 380px',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'flex-start',
              gap: '16px',
            }}
          >
            <h2
              style={{
                margin: 0,
                fontFamily: "'Bricolage Grotesque', system-ui, sans-serif",
                fontWeight: 800,
                letterSpacing: '-0.03em',
                fontSize: 'clamp(28px, 3.1vw, 44px)',
                lineHeight: '1.1',
              }}
            >
              {tr('Masuk dulu buat ikut ngobrol')}
            </h2>
            <p style={{ margin: 0, fontSize: '19px', color: '#553447' }}>
              {tr('Komunitas cuma bisa dibuka anggota, biar obrolannya nyaman dan nggak ada akun iseng.')}
            </p>
            <Link
              className="btn cta"
              to="/masuk"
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
              {tr('Masuk atau bikin akun')}
            </Link>
          </div>
          <div style={{ flex: '1 1 480px' }}>
            <p style={{ margin: '0 0 8px', fontWeight: 600, color: '#6B4A60' }}>{tr('Yang lagi dibahas')}</p>
            <div style={{ padding: '18px 0', borderTop: '1.5px solid #E3CDDB', fontSize: '20px', fontWeight: 700 }}>
              {tr('Batas Hungaria itu 15 Januari atau 1 Februari?')}
            </div>
            <div style={{ padding: '18px 0', borderTop: '1.5px solid #E3CDDB', fontSize: '20px', fontWeight: 700 }}>
              {tr('Umur belum 17, bikin paspor harus sama siapa?')}
            </div>
            <div style={{ padding: '18px 0', borderTop: '1.5px solid #E3CDDB', fontSize: '20px', fontWeight: 700 }}>
              {tr('Cara minta surat pra-penerimaan ke kampus China')}
            </div>
            <div style={{ padding: '18px 0', borderTop: '1.5px solid #E3CDDB', fontSize: '20px', fontWeight: 700 }}>
              {tr('Uang saku Turki cukup nggak buat di Istanbul?')}
            </div>
          </div>
        </section>
      )}
      {v.daftar && (
        <section
          style={{
            maxWidth: '1440px',
            margin: '0 auto',
            boxSizing: 'border-box',
            padding: '36px clamp(20px, 5.5vw, 80px)',
            display: 'flex',
            flexDirection: 'column',
            gap: '24px',
          }}
        >
          {v.form && (
            <form
              className="muncul"
              onSubmit={v.kirimUtas}
              style={{
                boxSizing: 'border-box',
                padding: '28px 30px',
                borderRadius: '18px',
                background: '#FFFFFF',
                border: '1.5px solid #E3CDDB',
                display: 'flex',
                flexDirection: 'column',
                gap: '14px',
              }}
            >
              <h2 style={{ margin: 0, fontSize: '24px' }}>{tr('Buka utas baru')}</h2>
              <label style={{ display: 'flex', flexDirection: 'column', gap: '6px', fontWeight: 600 }}>
                {tr('Judul')}
                <input
                  maxLength={120}
                  value={v.jd}
                  onChange={v.onJd}
                  placeholder={tr('Tulis pertanyaanmu dalam satu kalimat')}
                  style={{
                    minHeight: '54px',
                    boxSizing: 'border-box',
                    width: '100%',
                    padding: '0 16px',
                    border: '1.5px solid #8F6A82',
                    borderRadius: '12px',
                    background: '#FFFFFF',
                    color: '#2A0B20',
                    fontSize: '18px',
                  }}
                />
              </label>
              <label style={{ display: 'flex', flexDirection: 'column', gap: '6px', fontWeight: 600 }}>
                {tr('Isi')}
                <textarea
                  rows={4}
                  maxLength={2000}
                  value={v.isi}
                  onChange={v.onIsi}
                  placeholder={tr('Ceritakan yang sudah kamu coba')}
                  style={{
                    minHeight: '54px',
                    boxSizing: 'border-box',
                    width: '100%',
                    border: '1.5px solid #8F6A82',
                    borderRadius: '12px',
                    background: '#FFFFFF',
                    color: '#2A0B20',
                    fontSize: '18px',
                    padding: '12px 16px',
                    fontFamily: 'inherit',
                    resize: 'vertical',
                  }}
                />
              </label>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px' }}>
                <select
                  aria-label={tr('Topik')}
                  value={v.ft}
                  onChange={v.onFt}
                  style={{
                    minHeight: '54px',
                    boxSizing: 'border-box',
                    padding: '0 16px',
                    border: '1.5px solid #8F6A82',
                    borderRadius: '12px',
                    background: '#FFFFFF',
                    color: '#2A0B20',
                    fontSize: '18px',
                    width: 'auto',
                  }}
                >
                  <option value="Beasiswa">{tr('Beasiswa')}</option>
                  <option value="Dokumen">{tr('Dokumen')}</option>
                  <option value="Biaya hidup">{tr('Biaya hidup')}</option>
                  <option value="Cari teman">{tr('Cari teman')}</option>
                  <option value="Cerita">{tr('Cerita')}</option>
                </select>
                <select
                  aria-label={tr('Negara')}
                  value={v.fc}
                  onChange={v.onFc}
                  style={{
                    minHeight: '54px',
                    boxSizing: 'border-box',
                    padding: '0 16px',
                    border: '1.5px solid #8F6A82',
                    borderRadius: '12px',
                    background: '#FFFFFF',
                    color: '#2A0B20',
                    fontSize: '18px',
                    width: 'auto',
                  }}
                >
                  <option value="">{tr('Semua negara')}</option>
                  <option value="JP">{tr('Jepang')}</option>
                  <option value="KR">{tr('Korea Selatan')}</option>
                  <option value="CN">{tr('China')}</option>
                  <option value="TR">{tr('Turki')}</option>
                  <option value="HU">{tr('Hungaria')}</option>
                  <option value="BN">{tr('Brunei')}</option>
                  <option value="SA">{tr('Arab Saudi')}</option>
                  <option value="DE">{tr('Jerman')}</option>
                  <option value="RU">{tr('Rusia')}</option>
                  <option value="CA">{tr('Kanada')}</option>
                  <option value="TW">{tr('Taiwan')}</option>
                  <option value="FI">{tr('Finlandia')}</option>
                  <option value="NL">{tr('Belanda')}</option>
                  <option value="AU">{tr('Australia')}</option>
                  <option value="NO">{tr('Norwegia')}</option>
                  <option value="CH">{tr('Swiss')}</option>
                  <option value="CO">{tr('Kolombia')}</option>
                </select>
              </div>
              <p style={{ margin: 0, color: '#6B4A60' }}>
                {tr('Jangan tulis nomor HP, alamat, atau foto dokumenmu di sini.')}
              </p>
              <div style={{ display: 'flex', gap: '12px' }}>
                <button
                  className="btn"
                  type="submit"
                  disabled={v.kurang}
                  style={{
                    minHeight: '52px',
                    padding: '0 26px',
                    border: 0,
                    borderRadius: '12px',
                    fontWeight: 700,
                    background: v.kBg,
                    color: v.kInk,
                  }}
                >
                  {tr('Kirim utas')}
                </button>
                <button
                  type="button"
                  onClick={v.batal}
                  style={{
                    minHeight: '52px',
                    padding: '0 12px',
                    border: 0,
                    background: 'transparent',
                    color: '#5B2FD6',
                    fontWeight: 700,
                  }}
                >
                  {tr('Batal')}
                </button>
              </div>
            </form>
          )}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
            <div
              role="group"
              aria-label={tr('Topik')}
              style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', flex: '1 1 auto' }}
            >
              {v.topik.map((t, i) => (
                <button
                  key={i}
                  className="btn"
                  type="button"
                  onClick={t.pick}
                  aria-pressed={t.on}
                  style={{
                    minHeight: '48px',
                    padding: '0 17px',
                    border: 0,
                    borderRadius: '12px',
                    background: t.bg,
                    color: t.ink,
                    fontWeight: 600,
                  }}
                >
                  {t.t}
                </button>
              ))}
            </div>
            <select
              aria-label={tr('Negara')}
              value={v.neg}
              onChange={v.onNeg}
              style={{
                boxSizing: 'border-box',
                padding: '0 16px',
                border: '1.5px solid #8F6A82',
                borderRadius: '12px',
                background: '#FFFFFF',
                color: '#2A0B20',
                width: 'auto',
                minHeight: '48px',
                fontSize: '17px',
              }}
            >
              <option value="">{tr('Semua negara')}</option>
              <option value="JP">{tr('Jepang')}</option>
              <option value="KR">{tr('Korea Selatan')}</option>
              <option value="CN">{tr('China')}</option>
              <option value="TR">{tr('Turki')}</option>
              <option value="HU">{tr('Hungaria')}</option>
              <option value="BN">{tr('Brunei')}</option>
              <option value="SA">{tr('Arab Saudi')}</option>
              <option value="DE">{tr('Jerman')}</option>
              <option value="RU">{tr('Rusia')}</option>
              <option value="CA">{tr('Kanada')}</option>
              <option value="TW">{tr('Taiwan')}</option>
              <option value="FI">{tr('Finlandia')}</option>
              <option value="NL">{tr('Belanda')}</option>
              <option value="AU">{tr('Australia')}</option>
              <option value="NO">{tr('Norwegia')}</option>
              <option value="CH">{tr('Swiss')}</option>
              <option value="CO">{tr('Kolombia')}</option>
            </select>
            <select
              aria-label={tr('Urutkan')}
              value={v.urut}
              onChange={v.onUrut}
              style={{
                boxSizing: 'border-box',
                padding: '0 16px',
                border: '1.5px solid #8F6A82',
                borderRadius: '12px',
                background: '#FFFFFF',
                color: '#2A0B20',
                width: 'auto',
                minHeight: '48px',
                fontSize: '17px',
              }}
            >
              <option value="baru">{tr('Terbaru')}</option>
              <option value="bantu">{tr('Paling membantu')}</option>
              <option value="belum">{tr('Belum terjawab')}</option>
            </select>
          </div>
          <ul style={{ margin: 0, padding: 0, listStyle: 'none' }}>
            {v.utas.map((u, i) => (
              <li key={i}>
                <button
                  type="button"
                  className="ut"
                  onClick={u.buka}
                  style={{
                    width: '100%',
                    padding: '20px 0',
                    border: 0,
                    borderTop: '1.5px solid #E3CDDB',
                    background: 'transparent',
                    color: '#2A0B20',
                    textAlign: 'left',
                    display: 'flex',
                    alignItems: 'flex-start',
                    gap: '18px',
                  }}
                >
                  <span
                    aria-hidden="true"
                    style={{
                      flex: 'none',
                      width: '48px',
                      height: '48px',
                      borderRadius: '12px',
                      display: 'grid',
                      placeItems: 'center',
                      background: u.av,
                      color: '#2A0B20',
                      fontWeight: 700,
                    }}
                  >
                    {u.a}
                  </span>
                  <span style={{ flex: 1, minWidth: '0' }}>
                    <b style={{ display: 'block', fontSize: '21px', lineHeight: '1.3' }}>{u.j}</b>
                    <span
                      style={{
                        display: 'block',
                        margin: '4px 0 6px',
                        color: '#553447',
                        fontSize: '17px',
                        lineHeight: '1.45',
                      }}
                    >
                      {u.i}
                    </span>
                    <span
                      style={{ display: 'flex', flexWrap: 'wrap', gap: '2px 18px', fontSize: '15px', color: '#6B4A60' }}
                    >
                      <b style={{ color: '#5B2FD6' }}>{u.tag}</b>
                      <span>
                        {u.o}, {u.w}
                      </span>
                      <span>
                        {u.b} {tr('orang terbantu')}
                      </span>
                    </span>
                  </span>
                  <span
                    style={{
                      flex: 'none',
                      minWidth: '92px',
                      textAlign: 'center',
                      padding: '8px 10px',
                      borderRadius: '12px',
                      background: u.jb,
                      fontSize: '15px',
                      lineHeight: '1.3',
                    }}
                  >
                    <b style={{ display: 'block', fontSize: '22px' }}>{u.n}</b>
                    {u.jt}
                  </span>
                </button>
              </li>
            ))}
          </ul>
          {v.kosong && (
            <div>
              <p style={{ margin: '0 0 14px', fontSize: '20px' }}>
                {tr('Belum ada utas di sini. Jadi yang pertama, yuk.')}
              </p>
              <button
                className="btn"
                type="button"
                onClick={v.tulis}
                style={{
                  minHeight: '52px',
                  padding: '0 26px',
                  border: 0,
                  borderRadius: '12px',
                  fontWeight: 700,
                  background: '#3A0F2D',
                  color: '#FFFFFF',
                }}
              >
                {tr('Buka utas baru')}
              </button>
            </div>
          )}
          <p style={{ margin: 0, fontSize: '16px', color: '#6B4A60' }}>
            {tr('Nama dan isi utas di halaman ini contoh.')}
          </p>
        </section>
      )}
      {v.detail && (
        <section
          style={{
            maxWidth: '1440px',
            margin: '0 auto',
            boxSizing: 'border-box',
            padding: '32px clamp(20px, 5.5vw, 80px)',
          }}
        >
          <div style={{ maxWidth: '820px', display: 'flex', flexDirection: 'column', gap: '22px' }}>
            <button
              type="button"
              onClick={v.kembali}
              style={{
                alignSelf: 'flex-start',
                minHeight: '44px',
                padding: 0,
                border: 0,
                background: 'transparent',
                color: '#5B2FD6',
                fontWeight: 700,
              }}
            >
              {tr('Kembali ke semua utas')}
            </button>
            <article style={{ display: 'flex', gap: '18px' }}>
              <span
                aria-hidden="true"
                style={{
                  flex: 'none',
                  width: '52px',
                  height: '52px',
                  borderRadius: '12px',
                  display: 'grid',
                  placeItems: 'center',
                  background: v.x.av,
                  color: '#2A0B20',
                  fontWeight: 700,
                }}
              >
                {v.x.a}
              </span>
              <div style={{ flex: 1, minWidth: '0' }}>
                <h2
                  style={{
                    margin: 0,
                    fontFamily: "'Bricolage Grotesque', system-ui, sans-serif",
                    fontWeight: 800,
                    letterSpacing: '-0.03em',
                    lineHeight: '1.1',
                    fontSize: 'clamp(26px, 2.6vw, 36px)',
                  }}
                >
                  {v.x.j}
                </h2>
                <p style={{ margin: '6px 0 12px', color: '#6B4A60' }}>
                  {v.x.o}, {v.x.w}. <b style={{ color: '#5B2FD6' }}>{v.x.tag}</b>
                </p>
                <p style={{ margin: '0 0 14px', fontSize: '19px' }}>{v.x.i}</p>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
                  <button
                    type="button"
                    onClick={v.x.bantu}
                    aria-pressed={v.x.sud}
                    style={{
                      minHeight: '46px',
                      padding: '0 16px',
                      border: 0,
                      borderRadius: '11px',
                      background: v.x.bb,
                      color: '#2A0B20',
                      fontWeight: 700,
                    }}
                  >
                    {tr('Terbantu (')}
                    {v.x.b})
                  </button>
                  <button
                    type="button"
                    onClick={v.x.lapor}
                    style={{
                      minHeight: '46px',
                      padding: '0 12px',
                      border: 0,
                      background: 'transparent',
                      color: '#B3261A',
                      fontWeight: 700,
                    }}
                  >
                    {v.x.lt}
                  </button>
                </div>
              </div>
            </article>
            <h3 style={{ margin: '12px 0 0', fontSize: '22px' }}>{v.x.nt}</h3>
            <div
              style={{
                borderLeft: '4px solid #C9B0FF',
                paddingLeft: '24px',
                display: 'flex',
                flexDirection: 'column',
                gap: '14px',
              }}
            >
              {v.bal.map((r, i) => (
                <div
                  key={i}
                  className="muncul"
                  style={{ display: 'flex', gap: '14px', padding: '16px 18px', borderRadius: '14px', background: r.bg }}
                >
                  <span
                    aria-hidden="true"
                    style={{
                      flex: 'none',
                      width: '44px',
                      height: '44px',
                      borderRadius: '12px',
                      display: 'grid',
                      placeItems: 'center',
                      background: r.av,
                      color: '#2A0B20',
                      fontWeight: 700,
                    }}
                  >
                    {r.a}
                  </span>
                  <div style={{ flex: 1, minWidth: '0' }}>
                    <p style={{ margin: 0, color: '#553447' }}>
                      <b style={{ color: '#2A0B20' }}>{r.o}</b>, {r.w} <b style={{ color: '#0B6E57' }}>{r.ok}</b>
                    </p>
                    <p style={{ margin: '4px 0 6px', fontSize: '18px' }}>{r.i}</p>
                    <button
                      type="button"
                      onClick={r.bantu}
                      aria-pressed={r.sud}
                      style={{
                        minHeight: '44px',
                        padding: 0,
                        border: 0,
                        background: 'transparent',
                        color: '#5B2FD6',
                        fontWeight: 700,
                      }}
                    >
                      {tr('Terbantu (')}
                      {r.b})
                    </button>
                  </div>
                </div>
              ))}
            </div>
            <form onSubmit={v.kirimBal} style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <label style={{ display: 'flex', flexDirection: 'column', gap: '6px', fontWeight: 600 }}>
                {tr('Balas utas ini')}
                <textarea
                  rows={3}
                  maxLength={1000}
                  value={v.bls}
                  onChange={v.onBls}
                  placeholder={tr('Tulis dengan sopan dan jelas')}
                  style={{
                    minHeight: '54px',
                    boxSizing: 'border-box',
                    width: '100%',
                    border: '1.5px solid #8F6A82',
                    borderRadius: '12px',
                    background: '#FFFFFF',
                    color: '#2A0B20',
                    fontSize: '18px',
                    padding: '12px 16px',
                    fontFamily: 'inherit',
                    resize: 'vertical',
                  }}
                />
              </label>
              <button
                className="btn"
                type="submit"
                style={{
                  alignSelf: 'flex-start',
                  minHeight: '52px',
                  padding: '0 26px',
                  border: 0,
                  borderRadius: '12px',
                  fontWeight: 700,
                  background: '#3A0F2D',
                  color: '#FFFFFF',
                }}
              >
                {tr('Kirim balasan')}
              </button>
            </form>
          </div>
        </section>
      )}
    </div>
  );
}
