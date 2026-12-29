import { useEffect, useRef, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { MAKS_FOKUS } from '../data/fokus';
import { NEGARA, type Pasangan } from '../data/negara';
import type { Globe } from '../globe/mesin.js';
import { muatGlobe, muatTeksturTajam } from '../globe/muat';
import { Kalkulator } from '../komponen/Kalkulator';
import { Nav } from '../komponen/Nav';
import { alamatMasuk } from '../komponen/PerluAkun';
import { balik, pilihFokus, ubah, useRencana } from '../rencana';
import { useBahasa } from '../bahasa';

const TOPIK = [
  ['bea', 'Beasiswa'],
  ['kam', 'Kampus'],
  ['bia', 'Biaya hidup'],
  ['sya', 'Syarat dan dokumen'],
  ['car', 'Cara daftar'],
  ['bah', 'Bahasa dan budaya'],
];
const SARING = [
  ['', 'Semua 17 negara'],
  ['buka', 'Pendaftaran sudah dekat'],
  ['gratis', 'Kuliah gratis'],
  ['sebagian', 'Bantuan sebagian'],
  ['s2', 'Setelah lulus S1'],
];
const WARNA_BIAYA = ['#FF5A4A', '#7C4DFF', '#12A583'];
const KAMPUS_AWAL = 12;
const FOTO_SEBARIS = 5;

const ab = (isi: Pasangan[]) => isi.map(([a, b]) => ({ a, b }));

/** Di layar sempit kamera dimundurkan supaya negaranya tetap kelihatan utuh. */
function pandang(globe: Globe, kode: string, lebar: number) {
  const p = globe.pose(kode);
  if (lebar < 760) return { ...p, ox: 0, oy: -0.06, d: p.d * 1.45 };
  return lebar < 900 ? { ...p, ox: 0.1, oy: -0.2, d: p.d * 1.7 } : p;
}

export function HalamanNegara() {
  const { tr, trs } = useBahasa();
  const [cari] = useSearchParams();
  const { masuk, fokus, dokumen } = useRencana();
  const [at, setAt] = useState(() => NEGARA.find((x) => x.c === cari.get('negara'))?.c ?? 'JP');
  const [tab, setTab] = useState(() => TOPIK.find((t) => t[0] === cari.get('tab'))?.[0] ?? 'bea');
  const [g, setG] = useState('');
  const [live, setLive] = useState(false);
  const [ans, setAns] = useState(-1);
  const [kq, setKq] = useState('');
  const [kAll, setKAll] = useState(false);
  const cvRef = useRef<HTMLCanvasElement>(null);
  const boxRef = useRef<HTMLElement>(null);
  const globe = useRef<Globe | null>(null);
  const atRef = useRef(at);
  const jajarRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Di HP benderanya satu baris yang bisa digeser, jadi yang terpilih dibawa ke tengah.
    const baris = jajarRef.current;
    const aktif = baris?.querySelector<HTMLElement>('[aria-pressed=true]');
    if (baris && aktif) baris.scrollLeft = aktif.offsetLeft - (baris.clientWidth - aktif.offsetWidth) / 2;
  }, [at, g]);

  useEffect(() => {
    let pergi = false;
    let tajam = 0;
    muatGlobe()
      .then(({ mount, bentuk, tekstur }) => {
        const cv = cvRef.current;
        if (pergi || !cv) return;
        const awal = { lat: 14, lon: 96, tr: 0, d: 4.4, pitch: 0, ox: 0.18 };
        globe.current = mount(cv, {
          bentuk,
          tekstur,
          stops: [awal, awal],
          route: false,
          speed: 2.6,
          dragOn: boxRef.current,
          onReady: () => {
            setLive(true);
            tajam = window.setTimeout(() => {
              void muatTeksturTajam().then((g) => {
                if (g && !pergi) globe.current?.pasang('day', g);
              });
            }, 1500);
            if (globe.current) globe.current.fly(pandang(globe.current, atRef.current, cv.clientWidth));
          },
        });
      })
      .catch(() => undefined); // Tanpa WebGL, foto negaranya tetap tampil.
    return () => {
      pergi = true;
      window.clearTimeout(tajam);
      globe.current?.destroy();
      globe.current = null;
    };
  }, []);

  const pilih = (c: string) => {
    if (c === at) return;
    atRef.current = c;
    setAt(c);
    setAns(-1);
    setKq('');
    setKAll(false);
    if (globe.current && cvRef.current) globe.current.fly(pandang(globe.current, c, cvRef.current.clientWidth));
  };

  const asli = NEGARA.find((x) => x.c === at) ?? NEGARA[0];
  const n = trs(asli);
  const saved = masuk && fokus.includes(at);
  const penuh = !saved && fokus.length >= MAKS_FOKUS;
  const top = Math.max(...n.biaya.map((b) => b[3]));
  const o = n.opt[ans];
  const kata = kq.trim().toLowerCase();
  const cocok = n.kampus.filter((k) => !kata || `${k[0]} ${k[1]}`.toLowerCase().includes(kata));
  const tampil = kAll || kata ? cocok : cocok.slice(0, KAMPUS_AWAL);
  const baris = Math.ceil(n.fotoN / FOTO_SEBARIS);
  const v = {
    cvRef,
    boxRef,
    n,
    glow: live ? 1 : 0,
    is: {
      bea: tab === 'bea',
      kam: tab === 'kam',
      bia: tab === 'bia',
      sya: tab === 'sya',
      car: tab === 'car',
      bah: tab === 'bah',
    },
    kq,
    onKq: (e: React.ChangeEvent<HTMLInputElement>) => setKq(e.target.value),
    kLagi: tampil.length < cocok.length,
    kNihil: cocok.length === 0,
    kSemua: () => setKAll(true),
    kTombol: tr('Lihat semua {n} kampus', { n: cocok.length }),
    kampus: tampil.map(([a, b, i, kred = '', url = '', fotoKota = '']) => ({
      a,
      b,
      kota: b.split(',')[0],
      ada: i >= 0,
      kosong: i < 0,
      bs: `${FOTO_SEBARIS * 100}% ${baris * 100}%`,
      bp: `${(i % FOTO_SEBARIS) * 25}% ${baris > 1 ? (Math.floor(i / FOTO_SEBARIS) / (baris - 1)) * 100 : 0}%`,
      kred,
      url,
      labelKota: fotoKota && tr('Foto kota {kota}', { kota: fotoKota }),
    })),
    saved,
    penuh,
    asal: `/explore?negara=${at}&tab=${tab}`,
    balikTarget: () => ubah((r) => ({ fokus: pilihFokus(r.fokus, at) })),
    grps: SARING.map(([k, t]) => ({
      t: tr(t),
      on: g === k,
      bg: g === k ? '#62E6C3' : '#4A1A3A',
      ink: g === k ? '#2A0B20' : '#FFFFFF',
      pick: () => setG(k),
    })),
    tiles: NEGARA.filter((x) => !g || (g === 'buka' ? x.buka : x.grp === g)).map((x) => ({
      name: tr(x.name),
      img: x.img,
      on: x.c === at,
      target: masuk && fokus.includes(x.c),
      bg: x.c === at ? '#1B0814' : 'transparent',
      ring: x.c === at ? 'inset 0 0 0 3px #62E6C3' : 'none',
      pick: () => pilih(x.c),
    })),
    tabs: TOPIK.map(([k, t]) => ({
      t: tr(t),
      on: tab === k,
      ink: tab === k ? '#2A0B20' : '#6B4A60',
      line: tab === k ? 'inset 0 -5px 0 #FF5A4A' : 'none',
      pick: () => setTab(k),
    })),
    dapat: ab(n.dapat),
    syarat: ab(n.syarat),
    cara: ab(n.cara),
    frasa: ab(n.frasa),
    biaya: n.biaya.map(([a, loc, idr, nilai], i) => ({
      a,
      loc,
      idr,
      w: `${top ? (nilai / top) * 100 : 0}%`,
      color: WARNA_BIAYA[i],
    })),
    hasTot: n.tot !== null,
    dok: n.dok.map((t, i) => ({
      t,
      on: dokumen.includes(asli.dk[i]),
      tick: () => ubah((r) => ({ dokumen: balik(r.dokumen, asli.dk[i]) })),
    })),
    dokN: asli.dk.filter((k) => dokumen.includes(k)).length,
    dokT: n.dok.length,
    syaN: `${at === 'JP' ? `${tr('Batas umur dan nilai memakai aturan angkatan 2024.')} ` : ''}${tr('Syarat bisa berubah tiap tahun, jadi cek lagi situs resminya sebelum daftar.')}`,
    situs: n.situs[0],
    url: n.situs[1],
    opt: n.opt.map(([t, benar], i) => ({
      t,
      on: ans === i,
      bg: '#FFFFFF',
      bd: ans === i ? (benar ? '#0B6E57' : '#B3261A') : '#8FCFBC',
      pick: () => setAns(i),
    })),
    hasil: o ? `${tr(o[1] ? 'Betul.' : 'Kurang tepat.')} ${n.why}` : tr('Pilih satu jawaban.'),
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
        <Nav active="negara" />
      </div>
      <section
        className="negara-atas"
        aria-label={tr('Negara pilihan')}
        ref={v.boxRef}
        style={{ position: 'relative', overflow: 'hidden', background: '#1B0814', color: '#FFFFFF' }}
      >
        <img
          src={v.n.big}
          alt=""
          style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }}
        />
        <canvas
          ref={v.cvRef}
          role="img"
          aria-label={tr('Globe 3D yang menyorot negara pilihan')}
          style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', display: 'block', opacity: v.glow }}
        />
        <div
          className="negara-isi"
          style={{
            position: 'relative',
            maxWidth: '1440px',
            margin: '0 auto',
            boxSizing: 'border-box',
            padding: '44px clamp(20px, 5.5vw, 80px)',
            minHeight: '470px',
            display: 'flex',
            alignItems: 'center',
            pointerEvents: 'none',
          }}
        >
          <div
            key={at}
            style={{
              width: 'min(500px, 100%)',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'flex-start',
              gap: '16px',
              textShadow: '0 1px 16px #1B0814, 0 0 4px #1B0814',
            }}
          >
            <div className="negara-nama">
              <img className="fl" src={v.n.img} alt={`${tr('Bendera')} ${v.n.name}`} style={{ width: '72px' }} />
              <h1
                style={{
                  margin: 0,
                  fontFamily: "'Bricolage Grotesque', system-ui, sans-serif",
                  fontWeight: 800,
                  letterSpacing: '-0.03em',
                  fontSize: 'clamp(48px, 6.2vw, 88px)',
                  lineHeight: '1.02',
                }}
              >
                {v.n.name}
              </h1>
            </div>
            <p className="negara-ring">{v.n.ring}</p>
            <div className="target">
              {!masuk && (
                <>
                  <Link className="btn cta tombol" to={alamatMasuk(v.asal, at)}>
                    {tr('Masuk untuk pilih target')}
                  </Link>
                  <p>{tr('Baca info di bawah bebas, tanpa akun.')}</p>
                </>
              )}
              {masuk && v.saved && (
                <>
                  <p className="tanda">{tr('{negara} sudah jadi targetmu', { negara: v.n.name })}</p>
                  <div>
                    <Link className="btn cta tombol" to="/dossier">
                      {tr('Lihat persiapannya')}
                    </Link>
                    <button type="button" className="taut" onClick={v.balikTarget}>
                      {tr('Hapus dari target')}
                    </button>
                  </div>
                </>
              )}
              {masuk && !v.saved && !v.penuh && (
                <>
                  <button type="button" className="btn cta tombol" onClick={v.balikTarget}>
                    {tr('Jadikan negara target')}
                  </button>
                  <p>{tr('Dokumennya nanti masuk ke daftar di paspormu. Maksimal {n} negara.', { n: MAKS_FOKUS })}</p>
                </>
              )}
              {masuk && v.penuh && (
                <>
                  <p>{tr('Targetmu sudah {n} negara. Hapus satu dulu kalau mau ganti.', { n: MAKS_FOKUS })}</p>
                  <Link className="btn cta tombol" to="/dossier">
                    {tr('Atur target di paspor')}
                  </Link>
                </>
              )}
            </div>
          </div>
        </div>
      </section>
      <div style={{ background: '#2A0B20', color: '#FFFFFF' }}>
        <div
          style={{
            maxWidth: '1440px',
            margin: '0 auto',
            boxSizing: 'border-box',
            padding: '22px clamp(20px, 5.5vw, 80px)',
            display: 'flex',
            flexDirection: 'column',
            gap: '14px',
          }}
        >
          <p style={{ margin: 0, fontSize: '20px', fontWeight: 700 }}>{tr('Mau baca tentang negara mana?')}</p>
          <div
            className="jajar"
            role="group"
            aria-label={tr('Saring negara')}
            style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}
          >
            {v.grps.map((g, i) => (
              <button
                key={i}
                type="button"
                onClick={g.pick}
                aria-pressed={g.on}
                style={{
                  minHeight: '44px',
                  padding: '0 16px',
                  border: 0,
                  borderRadius: '11px',
                  background: g.bg,
                  color: g.ink,
                  fontWeight: 600,
                  fontSize: '16px',
                }}
              >
                {g.t}
              </button>
            ))}
          </div>
          <div
            ref={jajarRef}
            className="jajar bendera"
            role="group"
            aria-label={tr('Pilih negara')}
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(min(112px, 29%), 1fr))',
              gap: '6px',
            }}
          >
            {v.tiles.map((t, i) => (
              <button
                key={i}
                type="button"
                onClick={t.pick}
                aria-pressed={t.on}
                style={{
                  padding: '14px 4px 11px',
                  border: 0,
                  borderRadius: '14px',
                  boxShadow: t.ring,
                  background: t.bg,
                  color: '#FFFFFF',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                }}
              >
                <img className="fl" src={t.img} alt="" style={{ width: '60px', marginBottom: '9px' }} />
                <span style={{ fontWeight: 700, fontSize: '15px', lineHeight: '1.2' }}>{t.name}</span>
                {t.target && <span className="lencana">{tr('Target')}</span>}
              </button>
            ))}
          </div>
        </div>
      </div>
      <div style={{ background: '#FFFFFF', borderBottom: '1.5px solid #E3CDDB' }}>
        <div
          role="tablist"
          aria-label={tr('Topik')}
          style={{
            maxWidth: '1440px',
            margin: '0 auto',
            boxSizing: 'border-box',
            padding: '0 clamp(20px, 5.5vw, 80px)',
            display: 'flex',
            overflowX: 'auto',
            gap: '30px',
          }}
        >
          {v.tabs.map((t, i) => (
            <button
              key={i}
              type="button"
              role="tab"
              onClick={t.pick}
              aria-selected={t.on}
              style={{
                flex: 'none',
                minHeight: '66px',
                padding: 0,
                border: 0,
                background: 'transparent',
                color: t.ink,
                fontWeight: 700,
                fontSize: '18px',
                boxShadow: t.line,
              }}
            >
              {t.t}
            </button>
          ))}
        </div>
      </div>
      <section
        style={{
          maxWidth: '1440px',
          margin: '0 auto',
          boxSizing: 'border-box',
          padding: '56px clamp(20px, 5.5vw, 80px)',
          minHeight: '620px',
        }}
      >
        {v.is.bea && (
          <div key={at} role="tabpanel" style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
            <div style={{ maxWidth: '720px' }}>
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
                {v.n.bea}
              </h2>
              <p style={{ margin: '10px 0 0', fontSize: '19px', color: '#553447' }}>{v.n.beaK}</p>
            </div>
            <div>
              <h3 style={{ margin: '0 0 14px', fontSize: '21px' }}>{tr('Yang kamu dapat')}</h3>
              <dl style={{ margin: 0 }}>
                {v.dapat.map((d, i) => (
                  <div
                    key={i}
                    style={{
                      display: 'grid',
                      gridTemplateColumns: 'repeat(auto-fit, minmax(min(240px, 100%), 1fr))',
                      gap: '4px 32px',
                      padding: '18px 0',
                      borderTop: '1.5px solid #E3CDDB',
                    }}
                  >
                    <dt style={{ fontWeight: 700, fontSize: '19px' }}>{d.a}</dt>
                    <dd style={{ margin: 0, gridColumn: 'span 2', fontSize: '18px' }}>{d.b}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        )}
        {v.is.kam && (
          <div key={at} role="tabpanel" style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                alignItems: 'flex-end',
                justifyContent: 'space-between',
                gap: '18px 40px',
              }}
            >
              <div style={{ maxWidth: '720px' }}>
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
                  {tr('Kampus yang bisa kamu pilih')}
                </h2>
                <p style={{ margin: '10px 0 0', fontSize: '19px', color: '#553447' }}>{v.n.kamK}</p>
              </div>
              <input
                type="search"
                aria-label={tr('Cari kampus')}
                placeholder={tr('Cari kampus atau kota')}
                value={v.kq}
                onChange={v.onKq}
                style={{
                  flex: '0 1 300px',
                  minWidth: '0',
                  minHeight: '50px',
                  boxSizing: 'border-box',
                  padding: '0 16px',
                  border: '1.5px solid #8F6A82',
                  borderRadius: '12px',
                  background: '#FFFFFF',
                  color: '#2A0B20',
                }}
              />
            </div>
            <ul
              style={{
                margin: 0,
                padding: 0,
                listStyle: 'none',
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fill, minmax(min(250px, 46%), 1fr))',
                gap: '30px 20px',
              }}
            >
              {v.kampus.map((d, i) => (
                <li key={i} className="kk">
                  <div className="kf">
                    {d.ada && (
                      <>
                        <div
                          className="ki"
                          role="img"
                          aria-label={d.labelKota || `${tr('Foto')} ${d.a}`}
                          style={{
                            backgroundImage: `url(${v.n.foto})`,
                            backgroundSize: d.bs,
                            backgroundPosition: d.bp,
                          }}
                        />
                        {d.labelKota && <span className="kota-label">{d.labelKota}</span>}
                        <a
                          className="kc"
                          href={d.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`${tr('Sumber foto')} ${d.a}`}
                        >
                          {d.kred}
                        </a>
                      </>
                    )}
                    {d.kosong && (
                      <div className="kn">
                        <svg
                          aria-hidden="true"
                          viewBox="0 0 300 200"
                          preserveAspectRatio="xMidYMax slice"
                          fill="none"
                          stroke="#C9B0FF"
                          strokeWidth="2.5"
                          strokeLinejoin="round"
                          strokeLinecap="round"
                        >
                          <path d="M0 184h300M70 184V118h160v66M58 118L150 74l92 44zM92 184v-46M122 184v-46M178 184v-46M208 184v-46M138 184v-34h24v34M150 74V52l22 7-22 7M20 184v-40h34M280 184v-40h-34" />
                        </svg>
                        <span>{d.kota}</span>
                      </div>
                    )}
                  </div>
                  <b style={{ display: 'block', marginTop: '12px', fontSize: '18px', lineHeight: '1.3' }}>{d.a}</b>
                  <span style={{ color: '#6B4A60', fontSize: '16px' }}>{d.b}</span>
                </li>
              ))}
            </ul>
            {v.kLagi && (
              <button
                className="btn"
                type="button"
                onClick={v.kSemua}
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
                {v.kTombol}
              </button>
            )}
            {v.kNihil && (
              <p style={{ margin: 0, fontSize: '19px' }}>{tr('Kampus itu nggak ada di daftar ini. Coba kata lain.')}</p>
            )}
            <p style={{ margin: 0, fontSize: '16px', color: '#6B4A60' }}>
              {tr('Foto dari Wikimedia Commons. Tekan nama fotografer buat lihat sumber dan lisensinya.')}
            </p>
          </div>
        )}
        {v.is.bia && (
          <div key={at} role="tabpanel" style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
            <div style={{ maxWidth: '720px' }}>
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
                {tr('Berapa biaya hidup di')} {v.n.kota}?
              </h2>
              <p style={{ margin: '10px 0 0', fontSize: '19px', color: '#553447' }}>
                {tr('Ini perkiraan uang yang kamu keluarkan untuk hidup di sana, bukan biaya kuliah.')} {v.n.biK}
              </p>
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '40px 72px', alignItems: 'flex-start' }}>
              <div
                style={{ flex: '999 1 440px', minWidth: '0', display: 'flex', flexDirection: 'column', gap: '20px' }}
              >
                {v.biaya.map((d, i) => (
                  <div key={i}>
                    <div
                      style={{
                        display: 'flex',
                        flexWrap: 'wrap',
                        justifyContent: 'space-between',
                        gap: '2px 16px',
                        fontSize: '19px',
                      }}
                    >
                      <b>{d.a}</b>
                      <span>
                        <b>{d.idr}</b> <span style={{ color: '#6B4A60' }}>({d.loc})</span>
                      </span>
                    </div>
                    {v.hasTot && (
                      <div
                        className="bar"
                        style={{
                          height: '16px',
                          marginTop: '8px',
                          width: d.w,
                          background: d.color,
                          borderRadius: '0 4px 4px 0',
                        }}
                      />
                    )}
                  </div>
                ))}
              </div>
            </div>
            {v.hasTot && (
              <div>
                <h3 style={{ margin: '0 0 16px', fontSize: '26px', lineHeight: 1.2 }}>
                  {tr('Hitung sesuai kebutuhanmu')}
                </h3>
                <Kalkulator key={at} kode={at} />
              </div>
            )}
            <p
              style={{
                margin: 0,
                maxWidth: '760px',
                padding: '20px 24px',
                borderRadius: '14px',
                background: '#C8F7E9',
                fontSize: '19px',
              }}
            >
              <b>{tr('Jadi, cukup nggak?')}</b>
              <br />
              {v.n.verd}
            </p>
          </div>
        )}
        {v.is.sya && (
          <div key={at} role="tabpanel" style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
            <div style={{ maxWidth: '720px' }}>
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
                {tr('Kamu bisa daftar kalau')}
              </h2>
              <p style={{ margin: '10px 0 0', fontSize: '19px', color: '#553447' }}>
                {tr('Cek satu-satu. Kalau ada yang belum masuk, coba negara lain dulu.')}
              </p>
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '40px 72px' }}>
              <ul style={{ flex: '1 1 400px', margin: 0, padding: 0, listStyle: 'none' }}>
                {v.syarat.map((d, i) => (
                  <li
                    key={i}
                    style={{ display: 'flex', gap: '14px', padding: '16px 0', borderTop: '1.5px solid #E3CDDB' }}
                  >
                    <svg
                      aria-hidden="true"
                      width="20"
                      height="20"
                      viewBox="0 0 16 16"
                      fill="none"
                      stroke="#0B6E57"
                      strokeWidth="2.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      style={{ flex: 'none', marginTop: '4px' }}
                    >
                      <path d="M2.5 8.5l3.5 3.5 7.5-8" />
                    </svg>
                    <span>
                      <b style={{ fontSize: '19px' }}>{d.a}</b>
                      <br />
                      <span style={{ color: '#553447' }}>{d.b}</span>
                    </span>
                  </li>
                ))}
              </ul>
              <div
                style={{
                  flex: '1 1 400px',
                  boxSizing: 'border-box',
                  padding: '26px 30px',
                  borderRadius: '18px',
                  background: '#E9DEFF',
                }}
              >
                <h3 style={{ margin: '0 0 6px', fontSize: '23px' }}>{tr('Dokumen yang disiapkan')}</h3>
                <p style={{ margin: '0 0 10px', color: '#43209F', fontWeight: 600 }}>
                  {masuk ? (
                    tr('{a} dari {b} sudah ada. Centangmu ikut masuk ke paspor.', { a: v.dokN, b: v.dokT })
                  ) : (
                    <Link to={alamatMasuk(v.asal, at)}>{tr('Masuk untuk mencentang yang sudah kamu punya')}</Link>
                  )}
                </p>
                {v.dok.map((d, i) => (
                  <label
                    key={i}
                    className="row"
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '14px',
                      minHeight: '50px',
                      borderTop: '1px solid #C4B0EE',
                      fontSize: '18px',
                      lineHeight: '1.3',
                      cursor: masuk ? 'pointer' : 'default',
                    }}
                  >
                    {masuk && (
                      <input
                        type="checkbox"
                        checked={d.on}
                        onChange={d.tick}
                        style={{ flex: 'none', width: '24px', height: '24px', margin: 0, accentColor: '#0B6E57' }}
                      />
                    )}
                    <span>{d.t}</span>
                  </label>
                ))}
              </div>
            </div>
            <p style={{ margin: 0, color: '#6B4A60' }}>{v.syaN}</p>
          </div>
        )}
        {v.is.car && (
          <div key={at} role="tabpanel" style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
            <div style={{ maxWidth: '720px' }}>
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
                {tr('Cara daftarnya')}
              </h2>
              <p style={{ margin: '10px 0 0', fontSize: '19px', color: '#553447' }}>{v.n.caraN}</p>
            </div>
            <ol style={{ margin: 0, padding: 0, listStyle: 'none', maxWidth: '860px' }}>
              {v.cara.map((d, i) => (
                <li
                  key={i}
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(min(240px, 100%), 1fr))',
                    gap: '4px 32px',
                    padding: '18px 0',
                    borderTop: '1.5px solid #E3CDDB',
                  }}
                >
                  <b style={{ fontSize: '19px', color: '#5B2FD6' }}>{d.a}</b>
                  <span style={{ gridColumn: 'span 2', fontSize: '19px' }}>{d.b}</span>
                </li>
              ))}
            </ol>
            <a
              className="btn"
              href={v.url}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                alignSelf: 'flex-start',
                boxSizing: 'border-box',
                minHeight: '52px',
                padding: '0 26px',
                border: 0,
                borderRadius: '12px',
                fontWeight: 700,
                display: 'flex',
                alignItems: 'center',
                background: '#3A0F2D',
                color: '#FFFFFF',
                textDecoration: 'none',
              }}
            >
              <span>
                {tr('Buka situs')} {v.situs}
              </span>
            </a>
          </div>
        )}
        {v.is.bah && (
          <div key={at} role="tabpanel" style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
            <div style={{ maxWidth: '720px' }}>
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
                {tr('Kenalan sama bahasa dan budayanya')}
              </h2>
              <p style={{ margin: '10px 0 0', fontSize: '19px', color: '#553447' }}>
                {tr('Tiga ucapan yang langsung kepakai, plus satu situasi buat latihan.')}
              </p>
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '40px 72px' }}>
              <dl style={{ flex: '1 1 360px', margin: 0 }}>
                {v.frasa.map((d, i) => (
                  <div key={i} style={{ padding: '16px 0', borderTop: '1.5px solid #E3CDDB' }}>
                    <dt
                      style={{
                        fontFamily: "'Fraunces', Georgia, serif",
                        fontStyle: 'italic',
                        fontWeight: 500,
                        fontSize: '30px',
                        lineHeight: '1.25',
                        color: '#5B2FD6',
                      }}
                    >
                      {d.a}
                    </dt>
                    <dd style={{ margin: '2px 0 0', fontSize: '18px' }}>{d.b}</dd>
                  </div>
                ))}
              </dl>
              <div
                style={{
                  flex: '1 1 420px',
                  boxSizing: 'border-box',
                  padding: '28px 30px',
                  borderRadius: '18px',
                  background: '#C8F7E9',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '14px',
                }}
              >
                <h3 style={{ margin: 0, fontSize: '23px', lineHeight: '1.3' }}>{v.n.q}</h3>
                {v.opt.map((d, i) => (
                  <button
                    key={i}
                    className="btn"
                    type="button"
                    onClick={d.pick}
                    aria-pressed={d.on}
                    style={{
                      minHeight: '56px',
                      padding: '10px 18px',
                      textAlign: 'left',
                      border: `2px solid ${d.bd}`,
                      borderRadius: '12px',
                      background: d.bg,
                      color: '#2A0B20',
                      fontWeight: 600,
                    }}
                  >
                    {d.t}
                  </button>
                ))}
                <p aria-live="polite" style={{ margin: 0, minHeight: '52px', fontSize: '18px' }}>
                  {v.hasil}
                </p>
              </div>
            </div>
          </div>
        )}
      </section>
      <section style={{ background: '#C9B0FF' }}>
        <div
          style={{
            maxWidth: '1440px',
            margin: '0 auto',
            boxSizing: 'border-box',
            padding: '40px clamp(20px, 5.5vw, 80px)',
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '20px 40px',
          }}
        >
          <p
            style={{
              margin: 0,
              fontFamily: "'Bricolage Grotesque', system-ui, sans-serif",
              fontWeight: 800,
              letterSpacing: '-0.03em',
              fontSize: '30px',
              lineHeight: '1.15',
            }}
          >
            {tr('Cocok? Lanjut siapkan dirimu.')}
          </p>
          <Link
            className="btn"
            to="/checklist"
            style={{
              boxSizing: 'border-box',
              minHeight: '52px',
              padding: '0 26px',
              border: 0,
              borderRadius: '12px',
              fontWeight: 700,
              display: 'flex',
              alignItems: 'center',
              background: '#3A0F2D',
              color: '#FFFFFF',
              textDecoration: 'none',
            }}
          >
            {tr('Buka checklist persiapan')}
          </Link>
        </div>
      </section>
    </div>
  );
}
