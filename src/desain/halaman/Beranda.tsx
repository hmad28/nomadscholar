import { Link } from 'react-router-dom';
import { useCallback, useEffect, useRef, useState } from 'react';
import type { BingkaiGlobe, Globe } from '../globe/mesin.js';
import { muatGlobe, muatTeksturTajam } from '../globe/muat';
import { Kaki } from '../komponen/Kaki';
import { Nav } from '../komponen/Nav';
import { tutupPembuka } from '../komponen/pembuka';
import { useBahasa } from '../bahasa';

const TUJUAN = [
  {
    c: 'JP',
    name: 'Jepang',
    kota: 'Tokyo',
    title: 'Beasiswa MEXT',
    who: 'Lulusan SMA, SMK, atau MA',
    fee: 'Gratis, plus 1 tahun sekolah bahasa',
    pocket: 'Ya, sekitar Rp13,3 juta per bulan',
  },
  {
    c: 'SA',
    name: 'Arab Saudi',
    kota: 'Riyadh',
    title: 'Beasiswa Study in Saudi',
    who: 'Lulusan SMA, SMK, atau MA, umur 17 sampai 25',
    fee: 'Gratis, asramanya juga',
    pocket: 'Ya, mulai Rp4,2 juta per bulan',
  },
  {
    c: 'DE',
    name: 'Jerman',
    kota: 'Berlin',
    title: 'Kuliah tanpa UKT',
    who: 'Lulusan SMA atau SMK, lewat kelas persiapan',
    fee: 'Hampir gratis, iuran mulai €70 per semester',
    pocket: 'Tidak, biaya hidup ditanggung sendiri',
  },
  {
    c: 'BN',
    name: 'Brunei',
    kota: 'Bandar Seri Begawan',
    title: 'Beasiswa BDGS, lagi dibuka',
    who: 'Umur 18 sampai 25, daftar sampai 15 Februari 2027',
    fee: 'Gratis, asramanya juga',
    pocket: 'Ya, sekitar Rp9,2 juta per bulan',
  },
];

/** Negara yang dipilih selalu jadi perhentian pertama. */
const urutkan = (sel: string) => [...TUJUAN.filter((x) => x.c === sel), ...TUJUAN.filter((x) => x.c !== sel)];
const kodeUrut = (sel: string) => urutkan(sel).map((x) => x.c);

function geser(el: HTMLElement | null, x: number, y: number, on: boolean, tap: boolean) {
  if (!el) return;
  el.style.transform = `translate(${x.toFixed(1)}px,${y.toFixed(1)}px)`;
  el.style.opacity = on ? '1' : '0';
  el.style.visibility = on ? 'visible' : 'hidden';
  el.style.pointerEvents = on && tap ? 'auto' : 'none';
}

const TUNGGU_MAKS = 5000;

export function Beranda() {
  const { tr, trs } = useBahasa();
  const [sel, setSel] = useState('JP');
  const [i, setI] = useState(0);
  const [solid, setSolid] = useState(false);
  const [no3d, setNo3d] = useState(false);
  const [lambat, setLambat] = useState(false);
  const cvRef = useRef<HTMLCanvasElement>(null);
  const scRef = useRef<HTMLDivElement>(null);
  const railRef = useRef<HTMLElement>(null);
  const navRef = useRef<HTMLDivElement>(null);
  const lHome = useRef<HTMLDivElement>(null);
  const lDest = useRef<HTMLDivElement>(null);
  const lAlt = useRef<HTMLButtonElement>(null);
  const pinRef = useRef<Record<string, HTMLElement | null>>({});
  const globe = useRef<Globe | null>(null);
  const selRef = useRef(sel);
  const lewat = useRef(false);

  const tempatkan = useCallback(({ p, pins, W, hero }: BingkaiGlobe) => {
    const n = Math.round(p);
    const diam = Math.abs(p - n) < 0.16;
    const urut = kodeUrut(selRef.current);
    for (const { c } of TUJUAN) {
      const q = pins[c];
      const on = !lewat.current && diam && q.front && n > 0 && n <= 4 && urut[n - 1] === c && q.x > 0 && q.x < W - 60;
      geser(pinRef.current[c], q.x - 5.5, q.y - 22, on, true);
    }
    if (!hero) return;
    const tenang = hero.h < 0.1 && hero.dekat < 0.12;
    const { alt, dest, home } = hero;
    const d = pins[dest.code];
    if (home.pin) geser(lHome.current, home.pin.x - 6.5, home.pin.y - 13, tenang && W >= 760 && home.e > 0.85, false);
    if (d) geser(lDest.current, d.x - 6.5, d.y - 13, tenang && dest.e > 0.85 && !dest.next, false);
    const w = lAlt.current?.offsetWidth ?? 0;
    if (alt.at) {
      geser(
        lAlt.current,
        Math.min(W - w - 8, alt.at[0] - w / 2),
        alt.at[1] + alt.at[2] * 2.05,
        tenang && W >= 760 && alt.e > 0.85 && !alt.next,
        true,
      );
    }
  }, []);

  useEffect(() => {
    const sc = scRef.current;
    if (!sc) return;
    let pergi = false;
    const atur = () => {
      const h = sc.clientHeight || 1;
      const y = sc.scrollTop / (1.6 * h);
      // Tiap bagian menahan 60vh, lalu globe terbang selama 100vh.
      const k = Math.min(5, Math.floor(y));
      const p = Math.min(5, k + Math.max(0, (y - k) * 1.6 - 0.6));
      globe.current?.to(p);
      if (navRef.current) navRef.current.style.width = `${sc.clientWidth}px`;
      if (railRef.current) {
        const sembunyi = sc.scrollTop > 8 * h + 40 || sc.scrollTop < 0.5 * h;
        railRef.current.style.opacity = sembunyi ? '0' : '1';
        railRef.current.style.visibility = sembunyi ? 'hidden' : 'visible';
      }
      lewat.current = sc.scrollTop > 8 * h + 40;
      setI(Math.round(p));
      setSolid(sc.scrollTop > 8 * h + 60);
      globe.current?.istirahat(sc.scrollTop > 9.05 * h);
    };
    sc.addEventListener('scroll', atur, { passive: true });
    window.addEventListener('resize', atur);
    let tajam = 0;
    // Kalau jaringannya lambat, tampilkan gambar dulu dan biarkan orang mulai membaca.
    const batas = window.setTimeout(() => {
      setLambat(true);
      tutupPembuka();
    }, TUNGGU_MAKS);
    const gagal = () => {
      if (pergi) return;
      window.clearTimeout(batas);
      setNo3d(true);
      tutupPembuka();
    };
    muatGlobe()
      .then(({ mount, bentuk, tekstur }) => {
        if (pergi || !cvRef.current) return;
        globe.current = mount(cvRef.current, {
          bentuk,
          tekstur,
          dragOn: sc,
          order: kodeUrut(selRef.current),
          layout: (W, H) =>
            W < 760
              ? {
                  home: [-0.55 * W, 0.8 * H, 0.2 * W],
                  alt: [1.5 * W, 0.2 * H, 0.17 * W],
                  dest: [0.5 * W, 0.44 * H, 0.27 * W],
                }
              : {
                  home: [0.205 * W, 0.86 * H, 0.31 * H],
                  alt: [0.53 * W, 0.24 * H, 0.066 * H],
                  dest: [0.8 * W, 0.345 * H, 0.152 * H],
                },
          onFrame: tempatkan,
          onError: gagal,
          onReady: () => {
            window.clearTimeout(batas);
            setLambat(false);
            tutupPembuka();
            tajam = window.setTimeout(() => {
              void muatTeksturTajam().then((g) => {
                if (g && !pergi) globe.current?.pasang('day', g);
              });
            }, 3500);
          },
        });
        if (!globe.current) gagal();
        atur();
      })
      .catch(gagal);
    atur();
    return () => {
      pergi = true;
      window.clearTimeout(batas);
      window.clearTimeout(tajam);
      sc.removeEventListener('scroll', atur);
      window.removeEventListener('resize', atur);
      globe.current?.destroy();
      globe.current = null;
    };
  }, [tempatkan]);

  const pilih = (c: string) => {
    if (c === sel) return;
    selRef.current = c;
    setSel(c);
    globe.current?.setOrder(kodeUrut(c));
  };
  const ke = (n: number) => {
    const sc = scRef.current;
    if (!sc) return;
    const tenang = matchMedia('(prefers-reduced-motion: reduce)').matches;
    sc.scrollTo({ top: n * 1.6 * sc.clientHeight + 2, behavior: tenang ? 'auto' : 'smooth' });
  };

  const urut = trs(urutkan(sel));
  const v = {
    cvRef,
    scRef,
    railRef,
    navRef,
    lHome,
    lDest,
    lAlt,
    waiting: (no3d || lambat) && i === 0,
    destName: urut[0].name,
    altLabel: tr('atau {negara}?', { negara: urut[1].name }),
    pickAlt: () => pilih(urut[1].c),
    goLabel: tr('Terbang ke {negara}', { negara: urut[0].name }),
    start: () => ke(1),
    atas: !solid,
    picks: TUJUAN.map((x) => ({
      name: tr(x.name),
      on: x.c === sel,
      bg: x.c === sel ? '#FFFFFF' : 'transparent',
      fg: x.c === sel ? '#2A0B20' : '#FFFFFF',
      pick: () => pilih(x.c),
    })),
    stops: urut.map((x) => ({
      ...x,
      flag: `/gambar/bendera/${x.c.toLowerCase()}.webp`,
      url: `/explore?negara=${x.c}`,
    })),
    pins: urut.map((x, n) => ({
      ref: (el: HTMLButtonElement | null) => {
        pinRef.current[x.c] = el;
      },
      label: x.kota,
      go: () => ke(n + 1),
    })),
    rail: urut.map((x, n) => ({
      label: x.name,
      go: () => ke(n + 1),
      cur: i === n + 1 ? ('step' as const) : undefined,
      weight: i === n + 1 ? 700 : 500,
      bar: i >= n + 1 ? '#FF5A4A' : 'rgba(235,211,225,0.4)',
    })),
  };
  return (
    <div
      className="beranda"
      style={{
        position: 'relative',
        height: 'var(--layar)',
        overflow: 'hidden',
        background: '#1B0814',
        color: '#FFFFFF',
        fontFamily: "'Figtree', system-ui, sans-serif",
        fontSize: '16px',
        lineHeight: '1.55',
      }}
    >
      {v.waiting && (
        <img
          className="poster"
          src="/gambar/poster.webp"
          alt=""
          style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }}
        />
      )}
      <canvas
        ref={v.cvRef}
        role="img"
        aria-label={tr('Tiga Bumi 3D keluar dari portal: bumi kamu di Indonesia, bumi tujuan, dan bumi alternatif')}
        style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', display: 'block' }}
      />
      <div
        ref={v.scRef}
        data-gulir
        tabIndex={0}
        aria-label={tr('Isi halaman beranda')}
        style={{
          position: 'absolute',
          inset: 0,
          overflowY: 'auto',
          overflowX: 'hidden',
          outline: 'none',
          scrollbarColor: '#7A4D6B #1B0814',
        }}
      >
        <section style={{ height: 'calc(1.6 * var(--layar))' }}>
          <div
            className="hero"
            style={{
              position: 'sticky',
              top: 0,
              height: 'var(--layar)',
              boxSizing: 'border-box',
              padding: '104px max(clamp(20px, 5.5vw, 80px), calc(50% - 640px)) 44px',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
            }}
          >
            <h1
              style={{
                margin: 0,
                flex: 1,
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                fontFamily: "'Bricolage Grotesque', system-ui, sans-serif",
                fontWeight: 800,
                letterSpacing: '-0.03em',
                fontSize: 'clamp(50px, min(7.6vw, 13.4vh), 112px)',
                lineHeight: '1.05',
                textShadow: '0 2px 26px rgba(27, 8, 20, 0.75)',
              }}
            >
              <span className="t1">
                {tr('Kuliah di')}
                <br />
                {tr('luar negeri,')}
              </span>
              <span className="t2" style={{ alignSelf: 'flex-end', width: 'min(600px, 100%)' }}>
                {tr('mulai')}
                <br />
                {tr('dari sini.')}
              </span>
            </h1>
            <div
              style={{
                alignSelf: 'flex-end',
                width: 'min(600px, 100%)',
                marginTop: '10px',
                display: 'flex',
                flexDirection: 'column',
                gap: '16px',
              }}
            >
              <p style={{ margin: 0, fontSize: '18px', lineHeight: '1.45', color: '#F7E4EE' }}>
                {tr('Cari beasiswa, cek biaya hidup, dan ikuti checklist persiapannya. Buat lulusan SMA, SMK, dan MA.')}
              </p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
                <div
                  className="pilih-bumi"
                  role="group"
                  aria-label={tr('Pilih bumi tujuan')}
                  style={{
                    display: 'flex',
                    border: '1.5px solid #A97E99',
                    borderRadius: '12px',
                    overflow: 'hidden',
                    background: '#1B0814',
                  }}
                >
                  {v.picks.map((k, i) => (
                    <button
                      key={i}
                      type="button"
                      onClick={k.pick}
                      aria-pressed={k.on}
                      style={{
                        minHeight: '52px',
                        flex: '1 1 auto',
                        padding: '0 clamp(7px, 1vw, 15px)',
                        whiteSpace: 'nowrap',
                        border: 0,
                        background: k.bg,
                        color: k.fg,
                        fontWeight: 600,
                      }}
                    >
                      {k.name}
                    </button>
                  ))}
                </div>
                <button
                  className="btn cta"
                  type="button"
                  onClick={v.start}
                  style={{
                    flex: '1 1 190px',
                    minHeight: '55px',
                    padding: '0 22px',
                    border: 0,
                    borderRadius: '12px',
                    background: '#FF5A4A',
                    color: '#2A0B20',
                    fontWeight: 700,
                    whiteSpace: 'nowrap',
                  }}
                >
                  {v.goLabel}
                </button>
              </div>
            </div>
          </div>
        </section>
        {v.stops.map((s, i) => (
          <section key={i} aria-label={s.name} style={{ height: 'calc(1.6 * var(--layar))' }}>
            <div
              className="stop"
              style={{
                position: 'sticky',
                top: 0,
                height: 'var(--layar)',
                boxSizing: 'border-box',
                padding: '80px max(clamp(20px, 5.5vw, 80px), calc(50% - 640px)) 28px',
                display: 'flex',
              }}
            >
              <div style={{ width: 'min(460px, 100%)', display: 'flex', flexDirection: 'column', gap: '18px' }}>
                <h2
                  className="cname"
                  style={{
                    margin: 0,
                    fontFamily: "'Bricolage Grotesque', system-ui, sans-serif",
                    fontWeight: 800,
                    letterSpacing: '-0.03em',
                    fontSize: 'clamp(46px, min(6.4vw, 11vh), 96px)',
                    lineHeight: '1.04',
                    whiteSpace: 'nowrap',
                    textShadow: '0 2px 24px rgba(27, 8, 20, 0.7)',
                  }}
                >
                  {s.name}
                </h2>
                <div
                  style={{
                    background: '#FFFFFF',
                    color: '#2A0B20',
                    borderRadius: '16px',
                    padding: '24px 26px 26px',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '16px',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
                    <img
                      loading="lazy"
                      className="fl"
                      src={s.flag}
                      alt=""
                      style={{ flex: 'none', width: '56px', boxShadow: '0 0 0 1px #E3CDDB' }}
                    />
                    <h3 style={{ margin: 0, fontWeight: 700, fontSize: '25px', lineHeight: '1.2' }}>{s.title}</h3>
                  </div>
                  <dl
                    style={{ margin: 0, display: 'flex', flexDirection: 'column', fontSize: '17px', lineHeight: '1.4' }}
                  >
                    <div className="fakta-lebih" style={{ padding: '11px 0', borderTop: '1px solid #E3CDDB' }}>
                      <dt style={{ fontSize: '15px', color: '#6B4A60' }}>{tr('Siapa yang bisa daftar?')}</dt>
                      <dd style={{ margin: '1px 0 0', fontWeight: 600 }}>{s.who}</dd>
                    </div>
                    <div style={{ padding: '11px 0', borderTop: '1px solid #E3CDDB' }}>
                      <dt style={{ fontSize: '15px', color: '#6B4A60' }}>{tr('Kuliahnya bayar?')}</dt>
                      <dd style={{ margin: '1px 0 0', fontWeight: 600 }}>{s.fee}</dd>
                    </div>
                    <div style={{ padding: '11px 0', borderTop: '1px solid #E3CDDB' }}>
                      <dt style={{ fontSize: '15px', color: '#6B4A60' }}>{tr('Dapat uang saku?')}</dt>
                      <dd style={{ margin: '1px 0 0', fontWeight: 600 }}>{s.pocket}</dd>
                    </div>
                  </dl>
                  <Link
                    className="btn"
                    to={s.url}
                    style={{
                      minHeight: '52px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      borderRadius: '12px',
                      background: '#3A0F2D',
                      color: '#FFFFFF',
                      fontWeight: 700,
                      textDecoration: 'none',
                    }}
                  >
                    <span>
                      {tr('Buka panduan')} {s.name}
                    </span>
                  </Link>
                </div>
              </div>
            </div>
          </section>
        ))}
        <section
          className="close"
          style={{
            height: 'var(--layar)',
            boxSizing: 'border-box',
            padding: '88px max(clamp(20px, 5.5vw, 80px), calc(50% - 640px)) 72px',
            display: 'flex',
            alignItems: 'center',
          }}
        >
          <div
            style={{
              maxWidth: '520px',
              display: 'flex',
              flexDirection: 'column',
              gap: '20px',
              alignItems: 'flex-start',
            }}
          >
            <h2
              style={{
                margin: 0,
                fontFamily: "'Bricolage Grotesque', system-ui, sans-serif",
                fontWeight: 800,
                letterSpacing: '-0.03em',
                fontSize: 'clamp(42px, 5.6vw, 80px)',
                lineHeight: '1.05',
              }}
            >
              {tr('Sudah kepikiran satu negara?')}
            </h2>
            <p style={{ margin: 0, maxWidth: '440px', fontSize: '19px', color: '#F7E4EE' }}>
              {tr('Lanjut ke persiapannya. Kamu tinggal ikuti urutannya dan centang yang sudah beres.')}
            </p>
            <Link
              className="btn cta"
              to="/checklist"
              style={{
                minHeight: '54px',
                padding: '0 28px',
                display: 'flex',
                alignItems: 'center',
                borderRadius: '12px',
                background: '#FF5A4A',
                color: '#2A0B20',
                fontWeight: 700,
                textDecoration: 'none',
              }}
            >
              {tr('Mulai checklist')}
            </Link>
          </div>
        </section>
        <div style={{ position: 'relative', fontSize: '17px' }}>
          <section style={{ background: '#FDF6FA', color: '#2A0B20' }}>
            <div
              style={{
                maxWidth: '1440px',
                margin: '0 auto',
                boxSizing: 'border-box',
                padding: '96px clamp(20px, 5.5vw, 80px)',
                display: 'flex',
                flexDirection: 'column',
                gap: '52px',
              }}
            >
              <div style={{ maxWidth: '760px' }}>
                <h2
                  style={{
                    margin: 0,
                    fontFamily: "'Bricolage Grotesque', system-ui, sans-serif",
                    fontWeight: 800,
                    letterSpacing: '-0.03em',
                    fontSize: 'clamp(28px, 3.1vw, 44px)',
                    lineHeight: '1.1',
                    color: '#2A0B20',
                  }}
                >
                  {tr('Ada apa saja di sini?')}
                </h2>
                <p style={{ margin: '12px 0 0', fontSize: '19px', lineHeight: '1.5', color: '#553447' }}>
                  {tr('Panduannya dipisah per topik, jadi kamu bisa langsung buka yang kamu butuh.')}
                </p>
              </div>
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(min(240px, 100%), 1fr))',
                  gap: '48px 36px',
                }}
              >
                <div
                  className="lift"
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '14px',
                    borderTop: '4px solid #2A0B20',
                    paddingTop: '20px',
                  }}
                >
                  <h3
                    style={{
                      margin: 0,
                      fontFamily: "'Bricolage Grotesque', system-ui, sans-serif",
                      fontWeight: 800,
                      letterSpacing: '-0.03em',
                      fontSize: '29px',
                      lineHeight: '1.15',
                    }}
                  >
                    {tr('Beasiswa')}
                  </h3>
                  <p style={{ margin: 0, color: '#553447' }}>
                    {tr('Apa saja yang ditanggung, dan siapa yang boleh daftar. Contoh dari Jepang:')}
                  </p>
                  <div style={{ flex: 1, fontSize: '16px', lineHeight: '1.45' }}>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '9px' }}>
                      <div style={{ display: 'flex', gap: '9px' }}>
                        <svg
                          aria-hidden="true"
                          width="18"
                          height="18"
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
                        <span>{tr('Biaya kuliah gratis')}</span>
                      </div>
                      <div style={{ display: 'flex', gap: '9px' }}>
                        <svg
                          aria-hidden="true"
                          width="18"
                          height="18"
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
                        <span>{tr('Uang saku tiap bulan')}</span>
                      </div>
                      <div style={{ display: 'flex', gap: '9px' }}>
                        <svg
                          aria-hidden="true"
                          width="18"
                          height="18"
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
                        <span>{tr('Tiket pergi dan pulang')}</span>
                      </div>
                      <div style={{ display: 'flex', gap: '9px' }}>
                        <svg
                          aria-hidden="true"
                          width="18"
                          height="18"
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
                        <span>{tr('1 tahun sekolah bahasa')}</span>
                      </div>
                    </div>
                  </div>
                  <Link
                    to="/explore?negara=JP&tab=bea"
                    style={{
                      alignSelf: 'flex-start',
                      minHeight: '44px',
                      display: 'flex',
                      alignItems: 'center',
                      fontWeight: 700,
                    }}
                  >
                    {tr('Lihat beasiswa')}
                  </Link>
                </div>
                <div
                  className="lift"
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '14px',
                    borderTop: '4px solid #2A0B20',
                    paddingTop: '20px',
                  }}
                >
                  <h3
                    style={{
                      margin: 0,
                      fontFamily: "'Bricolage Grotesque', system-ui, sans-serif",
                      fontWeight: 800,
                      letterSpacing: '-0.03em',
                      fontSize: '29px',
                      lineHeight: '1.15',
                    }}
                  >
                    {tr('Kampus')}
                  </h3>
                  <p style={{ margin: 0, color: '#553447' }}>
                    {tr('Foto dan daftar kampus yang bisa kamu pilih di tiap negara. Contoh dari Jepang:')}
                  </p>
                  <div style={{ flex: 1, fontSize: '16px', lineHeight: '1.45' }}>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px 10px' }}>
                      <div>
                        <div
                          role="img"
                          aria-label={tr('Foto Univ. Tokyo')}
                          style={{
                            aspectRatio: '3 / 2',
                            borderRadius: '10px',
                            backgroundImage: 'url(/gambar/kampus/jp-kecil.webp)',
                            backgroundSize: '400% 100%',
                            backgroundPosition: '0% 0%',
                          }}
                        />
                        <div style={{ marginTop: '5px', fontSize: '15px', fontWeight: 600 }}>{tr('Univ. Tokyo')}</div>
                      </div>
                      <div>
                        <div
                          role="img"
                          aria-label={tr('Foto Univ. Kyoto')}
                          style={{
                            aspectRatio: '3 / 2',
                            borderRadius: '10px',
                            backgroundImage: 'url(/gambar/kampus/jp-kecil.webp)',
                            backgroundSize: '400% 100%',
                            backgroundPosition: '33.333% 0%',
                          }}
                        />
                        <div style={{ marginTop: '5px', fontSize: '15px', fontWeight: 600 }}>{tr('Univ. Kyoto')}</div>
                      </div>
                      <div>
                        <div
                          role="img"
                          aria-label={tr('Foto Univ. Osaka')}
                          style={{
                            aspectRatio: '3 / 2',
                            borderRadius: '10px',
                            backgroundImage: 'url(/gambar/kampus/jp-kecil.webp)',
                            backgroundSize: '400% 100%',
                            backgroundPosition: '66.667% 0%',
                          }}
                        />
                        <div style={{ marginTop: '5px', fontSize: '15px', fontWeight: 600 }}>{tr('Univ. Osaka')}</div>
                      </div>
                      <div>
                        <div
                          role="img"
                          aria-label={tr('Foto Univ. Tohoku')}
                          style={{
                            aspectRatio: '3 / 2',
                            borderRadius: '10px',
                            backgroundImage: 'url(/gambar/kampus/jp-kecil.webp)',
                            backgroundSize: '400% 100%',
                            backgroundPosition: '100% 0%',
                          }}
                        />
                        <div style={{ marginTop: '5px', fontSize: '15px', fontWeight: 600 }}>{tr('Univ. Tohoku')}</div>
                      </div>
                    </div>
                    <p style={{ margin: '10px 0 0', fontSize: '13px', lineHeight: '1.45', color: '#6B4A60' }}>
                      {tr(
                        'Foto: Kakidai, CC BY-SA 4.0; Soraie8288, CC BY-SA 4.0; ignis, CC BY-SA 3.0; 掬茶, CC BY-SA 4.0. Lewat Wikimedia Commons.',
                      )}
                    </p>
                  </div>
                  <Link
                    to="/explore?negara=JP&tab=kam"
                    style={{
                      alignSelf: 'flex-start',
                      minHeight: '44px',
                      display: 'flex',
                      alignItems: 'center',
                      fontWeight: 700,
                    }}
                  >
                    {tr('Lihat kampus')}
                  </Link>
                </div>
                <div
                  className="lift"
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '14px',
                    borderTop: '4px solid #2A0B20',
                    paddingTop: '20px',
                  }}
                >
                  <h3
                    style={{
                      margin: 0,
                      fontFamily: "'Bricolage Grotesque', system-ui, sans-serif",
                      fontWeight: 800,
                      letterSpacing: '-0.03em',
                      fontSize: '29px',
                      lineHeight: '1.15',
                    }}
                  >
                    {tr('Biaya hidup')}
                  </h3>
                  <p style={{ margin: 0, color: '#553447' }}>
                    {tr('Perkiraan uang yang kamu keluarkan tiap bulan di sana. Contoh di Tokyo:')}
                  </p>
                  <div style={{ flex: 1, fontSize: '16px', lineHeight: '1.45' }}>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '9px' }}>
                      <div>
                        <div style={{ display: 'flex', justifyContent: 'space-between', gap: '10px' }}>
                          <span>{tr('Sewa kamar')}</span>
                          <b>{tr('Rp6,5 juta')}</b>
                        </div>
                        <div
                          className="bar"
                          style={{
                            height: '9px',
                            marginTop: '4px',
                            borderRadius: '0 4px 4px 0',
                            width: '100%',
                            background: '#FF5A4A',
                          }}
                        />
                      </div>
                      <div>
                        <div style={{ display: 'flex', justifyContent: 'space-between', gap: '10px' }}>
                          <span>{tr('Makan')}</span>
                          <b>{tr('Rp4,2 juta')}</b>
                        </div>
                        <div
                          className="bar"
                          style={{
                            height: '9px',
                            marginTop: '4px',
                            borderRadius: '0 4px 4px 0',
                            width: '65%',
                            background: '#7C4DFF',
                          }}
                        />
                      </div>
                      <div>
                        <div style={{ display: 'flex', justifyContent: 'space-between', gap: '10px' }}>
                          <span>{tr('Transport')}</span>
                          <b>{tr('Rp0,7 juta')}</b>
                        </div>
                        <div
                          className="bar"
                          style={{
                            height: '9px',
                            marginTop: '4px',
                            borderRadius: '0 4px 4px 0',
                            width: '11%',
                            background: '#12A583',
                          }}
                        />
                      </div>
                    </div>
                  </div>
                  <Link
                    to="/explore?negara=JP&tab=bia"
                    style={{
                      alignSelf: 'flex-start',
                      minHeight: '44px',
                      display: 'flex',
                      alignItems: 'center',
                      fontWeight: 700,
                    }}
                  >
                    {tr('Hitung biaya hidup')}
                  </Link>
                </div>
                <div
                  className="lift"
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '14px',
                    borderTop: '4px solid #2A0B20',
                    paddingTop: '20px',
                  }}
                >
                  <h3
                    style={{
                      margin: 0,
                      fontFamily: "'Bricolage Grotesque', system-ui, sans-serif",
                      fontWeight: 800,
                      letterSpacing: '-0.03em',
                      fontSize: '29px',
                      lineHeight: '1.15',
                    }}
                  >
                    {tr('Checklist')}
                  </h3>
                  <p style={{ margin: 0, color: '#553447' }}>
                    {tr('16 hal yang perlu kamu siapkan, urut dari sekarang sampai berangkat.')}
                  </p>
                  <div style={{ flex: 1, fontSize: '16px', lineHeight: '1.45' }}>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '9px' }}>
                      <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
                        <span
                          aria-hidden="true"
                          style={{
                            flex: 'none',
                            width: '22px',
                            height: '22px',
                            boxSizing: 'border-box',
                            borderRadius: '6px',
                            display: 'grid',
                            placeItems: 'center',
                            background: '#0B6E57',
                          }}
                        >
                          <svg
                            width="14"
                            height="14"
                            viewBox="0 0 16 16"
                            fill="none"
                            stroke="#FFFFFF"
                            strokeWidth="3"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          >
                            <path d="M2.5 8.5l3.5 3.5 7.5-8" />
                          </svg>
                        </span>
                        <span>{tr('Pilih 2 negara tujuan')}</span>
                      </div>
                      <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
                        <span
                          aria-hidden="true"
                          style={{
                            flex: 'none',
                            width: '22px',
                            height: '22px',
                            boxSizing: 'border-box',
                            borderRadius: '6px',
                            display: 'grid',
                            placeItems: 'center',
                            background: '#0B6E57',
                          }}
                        >
                          <svg
                            width="14"
                            height="14"
                            viewBox="0 0 16 16"
                            fill="none"
                            stroke="#FFFFFF"
                            strokeWidth="3"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          >
                            <path d="M2.5 8.5l3.5 3.5 7.5-8" />
                          </svg>
                        </span>
                        <span>{tr('Cek syarat umur dan nilai')}</span>
                      </div>
                      <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
                        <span
                          aria-hidden="true"
                          style={{
                            flex: 'none',
                            width: '22px',
                            height: '22px',
                            boxSizing: 'border-box',
                            borderRadius: '6px',
                            display: 'grid',
                            placeItems: 'center',
                            border: '2px solid #8F6A82',
                          }}
                        />
                        <span>{tr('Bikin paspor')}</span>
                      </div>
                      <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
                        <span
                          aria-hidden="true"
                          style={{
                            flex: 'none',
                            width: '22px',
                            height: '22px',
                            boxSizing: 'border-box',
                            borderRadius: '6px',
                            display: 'grid',
                            placeItems: 'center',
                            border: '2px solid #8F6A82',
                          }}
                        />
                        <span>{tr('Tulis esai motivasi')}</span>
                      </div>
                    </div>
                  </div>
                  <Link
                    to="/checklist"
                    style={{
                      alignSelf: 'flex-start',
                      minHeight: '44px',
                      display: 'flex',
                      alignItems: 'center',
                      fontWeight: 700,
                    }}
                  >
                    {tr('Buka checklist')}
                  </Link>
                </div>
              </div>
            </div>
          </section>
          <section style={{ background: '#62E6C3', color: '#2A0B20' }}>
            <div
              style={{
                maxWidth: '1440px',
                margin: '0 auto',
                boxSizing: 'border-box',
                padding: '96px clamp(20px, 5.5vw, 80px)',
                display: 'flex',
                flexWrap: 'wrap',
                gap: '36px 72px',
              }}
            >
              <div style={{ flex: '1 1 300px' }}>
                <div style={{ maxWidth: '760px' }}>
                  <h2
                    style={{
                      margin: 0,
                      fontFamily: "'Bricolage Grotesque', system-ui, sans-serif",
                      fontWeight: 800,
                      letterSpacing: '-0.03em',
                      fontSize: 'clamp(28px, 3.1vw, 44px)',
                      lineHeight: '1.1',
                      color: '#2A0B20',
                    }}
                  >
                    {tr('Pendaftaran yang sudah dekat')}
                  </h2>
                  <p style={{ margin: '12px 0 0', fontSize: '19px', lineHeight: '1.5', color: '#0A4A3B' }}>
                    {tr('Diurutkan dari yang paling cepat tutup. Cek lagi situs resminya sebelum daftar.')}
                  </p>
                </div>
              </div>
              <ol style={{ flex: '999 1 560px', minWidth: '0', margin: 0, padding: 0, listStyle: 'none' }}>
                <li
                  className="row"
                  style={{
                    display: 'grid',
                    gridTemplateColumns: '64px minmax(0, 1fr)',
                    alignItems: 'center',
                    gap: '4px 18px',
                    padding: '16px 0',
                    borderTop: '1.5px solid #2FA88A',
                  }}
                >
                  <img loading="lazy" className="fl" src="/gambar/bendera/hu.webp" alt="" style={{ width: '64px' }} />
                  <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'baseline', gap: '2px 24px' }}>
                    <b style={{ flex: '0 0 200px', fontSize: '21px' }}>{tr('15 Januari 2027')}</b>
                    <div style={{ flex: '1 1 320px' }}>
                      <b style={{ fontSize: '19px' }}>{tr('Hungaria')}</b>
                      <br />
                      {tr('Batas dari Kemdiktisaintek. Situs resminya memperpanjang sampai 1 Februari.')}
                    </div>
                  </div>
                </li>
                <li
                  className="row"
                  style={{
                    display: 'grid',
                    gridTemplateColumns: '64px minmax(0, 1fr)',
                    alignItems: 'center',
                    gap: '4px 18px',
                    padding: '16px 0',
                    borderTop: '1.5px solid #2FA88A',
                  }}
                >
                  <img loading="lazy" className="fl" src="/gambar/bendera/fi.webp" alt="" style={{ width: '64px' }} />
                  <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'baseline', gap: '2px 24px' }}>
                    <b style={{ flex: '0 0 200px', fontSize: '21px' }}>{tr('22 Januari 2027')}</b>
                    <div style={{ flex: '1 1 320px' }}>
                      <b style={{ fontSize: '19px' }}>{tr('Finlandia')}</b>
                      <br />
                      {tr('S1 Aalto University, dibuka mulai 7 Januari.')}
                    </div>
                  </div>
                </li>
                <li
                  className="row"
                  style={{
                    display: 'grid',
                    gridTemplateColumns: '64px minmax(0, 1fr)',
                    alignItems: 'center',
                    gap: '4px 18px',
                    padding: '16px 0',
                    borderTop: '1.5px solid #2FA88A',
                  }}
                >
                  <img loading="lazy" className="fl" src="/gambar/bendera/cn.webp" alt="" style={{ width: '64px' }} />
                  <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'baseline', gap: '2px 24px' }}>
                    <b style={{ flex: '0 0 200px', fontSize: '21px' }}>{tr('14 Februari 2027')}</b>
                    <div style={{ flex: '1 1 320px' }}>
                      <b style={{ fontSize: '19px' }}>{tr('China')}</b>
                      <br />
                      {tr('Butuh nilai CSCA dan surat pra-penerimaan.')}
                    </div>
                  </div>
                </li>
                <li
                  className="row"
                  style={{
                    display: 'grid',
                    gridTemplateColumns: '64px minmax(0, 1fr)',
                    alignItems: 'center',
                    gap: '4px 18px',
                    padding: '16px 0',
                    borderTop: '1.5px solid #2FA88A',
                  }}
                >
                  <img loading="lazy" className="fl" src="/gambar/bendera/bn.webp" alt="" style={{ width: '64px' }} />
                  <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'baseline', gap: '2px 24px' }}>
                    <b style={{ flex: '0 0 200px', fontSize: '21px' }}>{tr('15 Februari 2027')}</b>
                    <div style={{ flex: '1 1 320px' }}>
                      <b style={{ fontSize: '19px' }}>{tr('Brunei')}</b>
                      <br />
                      {tr('Diploma dan S1, umur 18 sampai 25.')}
                    </div>
                  </div>
                </li>
                <li
                  className="row"
                  style={{
                    display: 'grid',
                    gridTemplateColumns: '64px minmax(0, 1fr)',
                    alignItems: 'center',
                    gap: '4px 18px',
                    padding: '16px 0',
                    borderTop: '1.5px solid #2FA88A',
                  }}
                >
                  <img loading="lazy" className="fl" src="/gambar/bendera/tr.webp" alt="" style={{ width: '64px' }} />
                  <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'baseline', gap: '2px 24px' }}>
                    <b style={{ flex: '0 0 200px', fontSize: '21px' }}>{tr('20 Februari 2027')}</b>
                    <div style={{ flex: '1 1 320px' }}>
                      <b style={{ fontSize: '19px' }}>{tr('Turki')}</b>
                      <br />
                      {tr('Biasanya dibuka 10 Januari. Tunggu tanggal resminya.')}
                    </div>
                  </div>
                </li>
                <li
                  className="row"
                  style={{
                    display: 'grid',
                    gridTemplateColumns: '64px minmax(0, 1fr)',
                    alignItems: 'center',
                    gap: '4px 18px',
                    padding: '16px 0',
                    borderTop: '1.5px solid #2FA88A',
                  }}
                >
                  <img loading="lazy" className="fl" src="/gambar/bendera/tw.webp" alt="" style={{ width: '64px' }} />
                  <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'baseline', gap: '2px 24px' }}>
                    <b style={{ flex: '0 0 200px', fontSize: '21px' }}>{tr('15 Maret 2027')}</b>
                    <div style={{ flex: '1 1 320px' }}>
                      <b style={{ fontSize: '19px' }}>{tr('Taiwan')}</b>
                      <br />
                      {tr('Untuk TaiwanICDF.')}
                    </div>
                  </div>
                </li>
              </ol>
            </div>
          </section>
          <section style={{ background: '#C9B0FF', color: '#2A0B20' }}>
            <div
              style={{
                maxWidth: '1440px',
                margin: '0 auto',
                boxSizing: 'border-box',
                padding: '96px clamp(20px, 5.5vw, 80px)',
                display: 'flex',
                flexDirection: 'column',
                gap: '44px',
              }}
            >
              <div style={{ maxWidth: '760px' }}>
                <h2
                  style={{
                    margin: 0,
                    fontFamily: "'Bricolage Grotesque', system-ui, sans-serif",
                    fontWeight: 800,
                    letterSpacing: '-0.03em',
                    fontSize: 'clamp(28px, 3.1vw, 44px)',
                    lineHeight: '1.1',
                    color: '#2A0B20',
                  }}
                >
                  {tr('Persiapannya, urut dari sekarang')}
                </h2>
                <p style={{ margin: '12px 0 0', fontSize: '19px', lineHeight: '1.5', color: '#2A0B20' }}>
                  {tr('Lima tahap dari pilih negara sampai naik pesawat. Kerjakan satu per satu.')}
                </p>
              </div>
              <ol style={{ margin: 0, padding: 0, listStyle: 'none', borderBottom: '1.5px solid #9C7FD6' }}>
                <li
                  className="row"
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(min(280px, 100%), 1fr))',
                    gap: '8px 40px',
                    padding: '22px 0',
                    borderTop: '1.5px solid #9C7FD6',
                  }}
                >
                  <div style={{ display: 'flex', gap: '18px' }}>
                    <span
                      aria-hidden="true"
                      style={{
                        flex: 'none',
                        width: '34px',
                        fontFamily: "'Bricolage Grotesque', system-ui, sans-serif",
                        fontWeight: 800,
                        letterSpacing: '-0.03em',
                        fontSize: '38px',
                        lineHeight: 1,
                      }}
                    >
                      1
                    </span>
                    <div>
                      <h3 style={{ margin: 0, fontSize: '23px', lineHeight: '1.25' }}>{tr('Kenali pilihanmu')}</h3>
                      <p style={{ margin: '2px 0 0', color: '#43209F', fontWeight: 600 }}>{tr('Mulai sekarang')}</p>
                    </div>
                  </div>
                  <p style={{ margin: 0, alignSelf: 'center' }}>
                    {tr('Pilih 2 negara tujuan, cek syarat umur dan nilai, bicarakan dengan orang tua.')}
                  </p>
                </li>
                <li
                  className="row"
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(min(280px, 100%), 1fr))',
                    gap: '8px 40px',
                    padding: '22px 0',
                    borderTop: '1.5px solid #9C7FD6',
                  }}
                >
                  <div style={{ display: 'flex', gap: '18px' }}>
                    <span
                      aria-hidden="true"
                      style={{
                        flex: 'none',
                        width: '34px',
                        fontFamily: "'Bricolage Grotesque', system-ui, sans-serif",
                        fontWeight: 800,
                        letterSpacing: '-0.03em',
                        fontSize: '38px',
                        lineHeight: 1,
                      }}
                    >
                      2
                    </span>
                    <div>
                      <h3 style={{ margin: 0, fontSize: '23px', lineHeight: '1.25' }}>{tr('Siapkan kemampuan')}</h3>
                      <p style={{ margin: '2px 0 0', color: '#43209F', fontWeight: 600 }}>{tr('Kelas 10 sampai 12')}</p>
                    </div>
                  </div>
                  <p style={{ margin: 0, alignSelf: 'center' }}>
                    {tr('Ukur kemampuan bahasa Inggrismu, belajar dasar bahasa negara tujuan, jaga nilai rapor.')}
                  </p>
                </li>
                <li
                  className="row"
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(min(280px, 100%), 1fr))',
                    gap: '8px 40px',
                    padding: '22px 0',
                    borderTop: '1.5px solid #9C7FD6',
                  }}
                >
                  <div style={{ display: 'flex', gap: '18px' }}>
                    <span
                      aria-hidden="true"
                      style={{
                        flex: 'none',
                        width: '34px',
                        fontFamily: "'Bricolage Grotesque', system-ui, sans-serif",
                        fontWeight: 800,
                        letterSpacing: '-0.03em',
                        fontSize: '38px',
                        lineHeight: 1,
                      }}
                    >
                      3
                    </span>
                    <div>
                      <h3 style={{ margin: 0, fontSize: '23px', lineHeight: '1.25' }}>{tr('Kumpulkan dokumen')}</h3>
                      <p style={{ margin: '2px 0 0', color: '#43209F', fontWeight: 600 }}>
                        {tr('6 bulan sebelum daftar')}
                      </p>
                    </div>
                  </div>
                  <p style={{ margin: 0, alignSelf: 'center' }}>
                    {tr(
                      'Bikin paspor, legalisir dan terjemahkan ijazah, tulis CV satu halaman, tulis esai motivasi, minta surat rekomendasi guru.',
                    )}
                  </p>
                </li>
                <li
                  className="row"
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(min(280px, 100%), 1fr))',
                    gap: '8px 40px',
                    padding: '22px 0',
                    borderTop: '1.5px solid #9C7FD6',
                  }}
                >
                  <div style={{ display: 'flex', gap: '18px' }}>
                    <span
                      aria-hidden="true"
                      style={{
                        flex: 'none',
                        width: '34px',
                        fontFamily: "'Bricolage Grotesque', system-ui, sans-serif",
                        fontWeight: 800,
                        letterSpacing: '-0.03em',
                        fontSize: '38px',
                        lineHeight: 1,
                      }}
                    >
                      4
                    </span>
                    <div>
                      <h3 style={{ margin: 0, fontSize: '23px', lineHeight: '1.25' }}>{tr('Daftar')}</h3>
                      <p style={{ margin: '2px 0 0', color: '#43209F', fontWeight: 600 }}>
                        {tr('Saat pendaftaran dibuka')}
                      </p>
                    </div>
                  </div>
                  <p style={{ margin: 0, alignSelf: 'center' }}>{tr('Isi formulir pendaftaran, latihan wawancara.')}</p>
                </li>
                <li
                  className="row"
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(min(280px, 100%), 1fr))',
                    gap: '8px 40px',
                    padding: '22px 0',
                    borderTop: '1.5px solid #9C7FD6',
                  }}
                >
                  <div style={{ display: 'flex', gap: '18px' }}>
                    <span
                      aria-hidden="true"
                      style={{
                        flex: 'none',
                        width: '34px',
                        fontFamily: "'Bricolage Grotesque', system-ui, sans-serif",
                        fontWeight: 800,
                        letterSpacing: '-0.03em',
                        fontSize: '38px',
                        lineHeight: 1,
                      }}
                    >
                      5
                    </span>
                    <div>
                      <h3 style={{ margin: 0, fontSize: '23px', lineHeight: '1.25' }}>{tr('Siap berangkat')}</h3>
                      <p style={{ margin: '2px 0 0', color: '#43209F', fontWeight: 600 }}>{tr('Setelah diterima')}</p>
                    </div>
                  </div>
                  <p style={{ margin: 0, alignSelf: 'center' }}>
                    {tr('Urus visa pelajar, siapkan uang bulan pertama, kenali aturan dan budaya setempat.')}
                  </p>
                </li>
              </ol>
              <Link
                className="btn"
                to="/checklist"
                style={{
                  alignSelf: 'flex-start',
                  minHeight: '54px',
                  padding: '0 28px',
                  display: 'flex',
                  alignItems: 'center',
                  borderRadius: '12px',
                  background: '#3A0F2D',
                  color: '#FFFFFF',
                  fontWeight: 700,
                  textDecoration: 'none',
                }}
              >
                {tr('Mulai checklist')}
              </Link>
            </div>
          </section>
          <section style={{ background: '#1B0814', color: '#FFFFFF' }}>
            <div
              style={{
                maxWidth: '1440px',
                margin: '0 auto',
                boxSizing: 'border-box',
                padding: '96px clamp(20px, 5.5vw, 80px)',
                display: 'flex',
                flexDirection: 'column',
                gap: '44px',
              }}
            >
              <div style={{ maxWidth: '760px' }}>
                <h2
                  style={{
                    margin: 0,
                    fontFamily: "'Bricolage Grotesque', system-ui, sans-serif",
                    fontWeight: 800,
                    letterSpacing: '-0.03em',
                    fontSize: 'clamp(28px, 3.1vw, 44px)',
                    lineHeight: '1.1',
                    color: '#FFFFFF',
                  }}
                >
                  {tr('Pilih negara tujuanmu')}
                </h2>
                <p style={{ margin: '12px 0 0', fontSize: '19px', lineHeight: '1.5', color: '#EBD3E1' }}>
                  {tr('Tiga belas negara bisa dikejar langsung dari SMA, SMK, atau MA.')}
                </p>
              </div>
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(min(140px, 45%), 1fr))',
                  gap: '28px 12px',
                }}
              >
                <Link
                  className="kartu"
                  to="/explore?negara=JP"
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    textAlign: 'center',
                    color: '#FFFFFF',
                    textDecoration: 'none',
                  }}
                >
                  <img
                    loading="lazy"
                    className="fl"
                    src="/gambar/bendera/jp.webp"
                    alt=""
                    style={{ width: '84px', marginBottom: '14px' }}
                  />
                  <span style={{ fontWeight: 700, fontSize: '19px' }}>{tr('Jepang')}</span>
                  <span style={{ fontSize: '15px', lineHeight: '1.35', color: '#EBD3E1' }}>{tr('Beasiswa MEXT')}</span>
                </Link>
                <Link
                  className="kartu"
                  to="/explore?negara=KR"
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    textAlign: 'center',
                    color: '#FFFFFF',
                    textDecoration: 'none',
                  }}
                >
                  <img
                    loading="lazy"
                    className="fl"
                    src="/gambar/bendera/kr.webp"
                    alt=""
                    style={{ width: '84px', marginBottom: '14px' }}
                  />
                  <span style={{ fontWeight: 700, fontSize: '19px' }}>{tr('Korea Selatan')}</span>
                  <span style={{ fontSize: '15px', lineHeight: '1.35', color: '#EBD3E1' }}>{tr('Beasiswa GKS')}</span>
                </Link>
                <Link
                  className="kartu"
                  to="/explore?negara=CN"
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    textAlign: 'center',
                    color: '#FFFFFF',
                    textDecoration: 'none',
                  }}
                >
                  <img
                    loading="lazy"
                    className="fl"
                    src="/gambar/bendera/cn.webp"
                    alt=""
                    style={{ width: '84px', marginBottom: '14px' }}
                  />
                  <span style={{ fontWeight: 700, fontSize: '19px' }}>{tr('China')}</span>
                  <span style={{ fontSize: '15px', lineHeight: '1.35', color: '#EBD3E1' }}>{tr('Beasiswa CSC')}</span>
                </Link>
                <Link
                  className="kartu"
                  to="/explore?negara=TR"
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    textAlign: 'center',
                    color: '#FFFFFF',
                    textDecoration: 'none',
                  }}
                >
                  <img
                    loading="lazy"
                    className="fl"
                    src="/gambar/bendera/tr.webp"
                    alt=""
                    style={{ width: '84px', marginBottom: '14px' }}
                  />
                  <span style={{ fontWeight: 700, fontSize: '19px' }}>{tr('Turki')}</span>
                  <span style={{ fontSize: '15px', lineHeight: '1.35', color: '#EBD3E1' }}>
                    {tr('Türkiye Bursları')}
                  </span>
                </Link>
                <Link
                  className="kartu"
                  to="/explore?negara=HU"
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    textAlign: 'center',
                    color: '#FFFFFF',
                    textDecoration: 'none',
                  }}
                >
                  <img
                    loading="lazy"
                    className="fl"
                    src="/gambar/bendera/hu.webp"
                    alt=""
                    style={{ width: '84px', marginBottom: '14px' }}
                  />
                  <span style={{ fontWeight: 700, fontSize: '19px' }}>{tr('Hungaria')}</span>
                  <span style={{ fontSize: '15px', lineHeight: '1.35', color: '#EBD3E1' }}>
                    {tr('Stipendium Hungaricum')}
                  </span>
                </Link>
                <Link
                  className="kartu"
                  to="/explore?negara=BN"
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    textAlign: 'center',
                    color: '#FFFFFF',
                    textDecoration: 'none',
                  }}
                >
                  <img
                    loading="lazy"
                    className="fl"
                    src="/gambar/bendera/bn.webp"
                    alt=""
                    style={{ width: '84px', marginBottom: '14px' }}
                  />
                  <span style={{ fontWeight: 700, fontSize: '19px' }}>{tr('Brunei')}</span>
                  <span style={{ fontSize: '15px', lineHeight: '1.35', color: '#EBD3E1' }}>{tr('Beasiswa BDGS')}</span>
                </Link>
                <Link
                  className="kartu"
                  to="/explore?negara=SA"
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    textAlign: 'center',
                    color: '#FFFFFF',
                    textDecoration: 'none',
                  }}
                >
                  <img
                    loading="lazy"
                    className="fl"
                    src="/gambar/bendera/sa.webp"
                    alt=""
                    style={{ width: '84px', marginBottom: '14px' }}
                  />
                  <span style={{ fontWeight: 700, fontSize: '19px' }}>{tr('Arab Saudi')}</span>
                  <span style={{ fontSize: '15px', lineHeight: '1.35', color: '#EBD3E1' }}>{tr('Study in Saudi')}</span>
                </Link>
                <Link
                  className="kartu"
                  to="/explore?negara=DE"
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    textAlign: 'center',
                    color: '#FFFFFF',
                    textDecoration: 'none',
                  }}
                >
                  <img
                    loading="lazy"
                    className="fl"
                    src="/gambar/bendera/de.webp"
                    alt=""
                    style={{ width: '84px', marginBottom: '14px' }}
                  />
                  <span style={{ fontWeight: 700, fontSize: '19px' }}>{tr('Jerman')}</span>
                  <span style={{ fontSize: '15px', lineHeight: '1.35', color: '#EBD3E1' }}>
                    {tr('Kuliah tanpa UKT atau Ausbildung')}
                  </span>
                </Link>
                <Link
                  className="kartu"
                  to="/explore?negara=RU"
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    textAlign: 'center',
                    color: '#FFFFFF',
                    textDecoration: 'none',
                  }}
                >
                  <img
                    loading="lazy"
                    className="fl"
                    src="/gambar/bendera/ru.webp"
                    alt=""
                    style={{ width: '84px', marginBottom: '14px' }}
                  />
                  <span style={{ fontWeight: 700, fontSize: '19px' }}>{tr('Rusia')}</span>
                  <span style={{ fontSize: '15px', lineHeight: '1.35', color: '#EBD3E1' }}>
                    {tr('Kuota Pemerintah Rusia')}
                  </span>
                </Link>
                <Link
                  className="kartu"
                  to="/explore?negara=CA"
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    textAlign: 'center',
                    color: '#FFFFFF',
                    textDecoration: 'none',
                  }}
                >
                  <img
                    loading="lazy"
                    className="fl"
                    src="/gambar/bendera/ca.webp"
                    alt=""
                    style={{ width: '84px', marginBottom: '14px' }}
                  />
                  <span style={{ fontWeight: 700, fontSize: '19px' }}>{tr('Kanada')}</span>
                  <span style={{ fontSize: '15px', lineHeight: '1.35', color: '#EBD3E1' }}>
                    {tr('Lester B. Pearson')}
                  </span>
                </Link>
                <Link
                  className="kartu"
                  to="/explore?negara=TW"
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    textAlign: 'center',
                    color: '#FFFFFF',
                    textDecoration: 'none',
                  }}
                >
                  <img
                    loading="lazy"
                    className="fl"
                    src="/gambar/bendera/tw.webp"
                    alt=""
                    style={{ width: '84px', marginBottom: '14px' }}
                  />
                  <span style={{ fontWeight: 700, fontSize: '19px' }}>{tr('Taiwan')}</span>
                  <span style={{ fontSize: '15px', lineHeight: '1.35', color: '#EBD3E1' }}>
                    {tr('Taiwan Scholarship')}
                  </span>
                </Link>
                <Link
                  className="kartu"
                  to="/explore?negara=FI"
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    textAlign: 'center',
                    color: '#FFFFFF',
                    textDecoration: 'none',
                  }}
                >
                  <img
                    loading="lazy"
                    className="fl"
                    src="/gambar/bendera/fi.webp"
                    alt=""
                    style={{ width: '84px', marginBottom: '14px' }}
                  />
                  <span style={{ fontWeight: 700, fontSize: '19px' }}>{tr('Finlandia')}</span>
                  <span style={{ fontSize: '15px', lineHeight: '1.35', color: '#EBD3E1' }}>
                    {tr('Beasiswa kampus Finlandia')}
                  </span>
                </Link>
                <Link
                  className="kartu"
                  to="/explore?negara=NL"
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    textAlign: 'center',
                    color: '#FFFFFF',
                    textDecoration: 'none',
                  }}
                >
                  <img
                    loading="lazy"
                    className="fl"
                    src="/gambar/bendera/nl.webp"
                    alt=""
                    style={{ width: '84px', marginBottom: '14px' }}
                  />
                  <span style={{ fontWeight: 700, fontSize: '19px' }}>{tr('Belanda')}</span>
                  <span style={{ fontSize: '15px', lineHeight: '1.35', color: '#EBD3E1' }}>{tr('NL Scholarship')}</span>
                </Link>
              </div>
              <div
                style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  alignItems: 'center',
                  gap: '24px 56px',
                  borderTop: '1px solid #7A4D6B',
                  paddingTop: '32px',
                }}
              >
                <p style={{ flex: '1 1 280px', margin: 0, fontSize: '19px' }}>
                  <b>{tr('Buat nanti, setelah lulus S1.')}</b>
                  <br />
                  <span style={{ color: '#EBD3E1' }}>{tr('Beasiswa penuh di empat negara ini untuk S2 ke atas.')}</span>
                </p>
                <div
                  style={{
                    flex: '1 1 520px',
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(110px, 1fr))',
                    gap: '16px',
                  }}
                >
                  <Link
                    className="kartu"
                    to="/explore?negara=AU"
                    style={{
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      textAlign: 'center',
                      color: '#FFFFFF',
                      textDecoration: 'none',
                    }}
                  >
                    <img
                      loading="lazy"
                      className="fl"
                      src="/gambar/bendera/au.webp"
                      alt=""
                      style={{ width: '84px', marginBottom: '14px' }}
                    />
                    <span style={{ fontWeight: 700, fontSize: '19px' }}>{tr('Australia')}</span>
                    <span style={{ fontSize: '15px', lineHeight: '1.35', color: '#EBD3E1' }}>
                      {tr('Australia Awards')}
                    </span>
                  </Link>
                  <Link
                    className="kartu"
                    to="/explore?negara=NO"
                    style={{
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      textAlign: 'center',
                      color: '#FFFFFF',
                      textDecoration: 'none',
                    }}
                  >
                    <img
                      loading="lazy"
                      className="fl"
                      src="/gambar/bendera/no.webp"
                      alt=""
                      style={{ width: '84px', marginBottom: '14px' }}
                    />
                    <span style={{ fontWeight: 700, fontSize: '19px' }}>{tr('Norwegia')}</span>
                    <span style={{ fontSize: '15px', lineHeight: '1.35', color: '#EBD3E1' }}>
                      {tr('Erasmus Mundus dan beasiswa kampus')}
                    </span>
                  </Link>
                  <Link
                    className="kartu"
                    to="/explore?negara=CH"
                    style={{
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      textAlign: 'center',
                      color: '#FFFFFF',
                      textDecoration: 'none',
                    }}
                  >
                    <img
                      loading="lazy"
                      className="fl"
                      src="/gambar/bendera/ch.webp"
                      alt=""
                      style={{ width: '84px', marginBottom: '14px' }}
                    />
                    <span style={{ fontWeight: 700, fontSize: '19px' }}>{tr('Swiss')}</span>
                    <span style={{ fontSize: '15px', lineHeight: '1.35', color: '#EBD3E1' }}>
                      {tr('Beasiswa ETH, EPFL, dan pemerintah Swiss')}
                    </span>
                  </Link>
                  <Link
                    className="kartu"
                    to="/explore?negara=CO"
                    style={{
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      textAlign: 'center',
                      color: '#FFFFFF',
                      textDecoration: 'none',
                    }}
                  >
                    <img
                      loading="lazy"
                      className="fl"
                      src="/gambar/bendera/co.webp"
                      alt=""
                      style={{ width: '84px', marginBottom: '14px' }}
                    />
                    <span style={{ fontWeight: 700, fontSize: '19px' }}>{tr('Kolombia')}</span>
                    <span style={{ fontSize: '15px', lineHeight: '1.35', color: '#EBD3E1' }}>
                      {tr('Beca Colombia')}
                    </span>
                  </Link>
                </div>
              </div>
            </div>
          </section>
          <section style={{ background: '#FDF6FA', color: '#2A0B20' }}>
            <div
              style={{
                maxWidth: '1440px',
                margin: '0 auto',
                boxSizing: 'border-box',
                padding: '96px clamp(20px, 5.5vw, 80px)',
                display: 'flex',
                flexWrap: 'wrap',
                gap: '40px 72px',
              }}
            >
              <div style={{ flex: '1 1 280px' }}>
                <div style={{ maxWidth: '760px' }}>
                  <h2
                    style={{
                      margin: 0,
                      fontFamily: "'Bricolage Grotesque', system-ui, sans-serif",
                      fontWeight: 800,
                      letterSpacing: '-0.03em',
                      fontSize: 'clamp(28px, 3.1vw, 44px)',
                      lineHeight: '1.1',
                      color: '#2A0B20',
                    }}
                  >
                    {tr('Yang sering ditanyain')}
                  </h2>
                  <p style={{ margin: '12px 0 0', fontSize: '19px', lineHeight: '1.5', color: '#553447' }}>
                    {tr('Belum ketemu jawabannya? Buka utas di komunitas.')}
                  </p>
                </div>
              </div>
              <div style={{ flex: '999 1 520px', minWidth: '0' }}>
                <details style={{ borderTop: '1.5px solid #E3CDDB' }}>
                  <summary
                    style={{
                      padding: '20px 0',
                      minHeight: '28px',
                      fontWeight: 700,
                      fontSize: '21px',
                      cursor: 'pointer',
                    }}
                  >
                    {tr('Uang saku itu uang yang harus aku bayar?')}
                  </summary>
                  <p style={{ margin: '0 0 24px', maxWidth: '700px', fontSize: '18px', color: '#553447' }}>
                    {tr(
                      'Bukan. Uang saku itu uang dari beasiswa yang dikasih ke kamu tiap bulan buat makan, transport, dan kebutuhan harian. Yang kamu keluarkan namanya biaya hidup, dan itu ada di tab sendiri.',
                    )}
                  </p>
                </details>
                <details style={{ borderTop: '1.5px solid #E3CDDB' }}>
                  <summary
                    style={{
                      padding: '20px 0',
                      minHeight: '28px',
                      fontWeight: 700,
                      fontSize: '21px',
                      cursor: 'pointer',
                    }}
                  >
                    {tr('Aku masih kelas 10, kecepatan nggak?')}
                  </summary>
                  <p style={{ margin: '0 0 24px', maxWidth: '700px', fontSize: '18px', color: '#553447' }}>
                    {tr(
                      'Justru pas. Nilai rapor dari semester 1 sudah dihitung di beberapa beasiswa, dan belajar bahasa butuh waktu lama.',
                    )}
                  </p>
                </details>
                <details style={{ borderTop: '1.5px solid #E3CDDB' }}>
                  <summary
                    style={{
                      padding: '20px 0',
                      minHeight: '28px',
                      fontWeight: 700,
                      fontSize: '21px',
                      cursor: 'pointer',
                    }}
                  >
                    {tr('Mulainya dari mana?')}
                  </summary>
                  <p style={{ margin: '0 0 24px', maxWidth: '700px', fontSize: '18px', color: '#553447' }}>
                    {tr(
                      'Pilih dua negara dulu, lalu cek tab Syarat. Setelah itu tinggal ikuti checklist dari atas ke bawah.',
                    )}
                  </p>
                </details>
                <details style={{ borderTop: '1.5px solid #E3CDDB' }}>
                  <summary
                    style={{
                      padding: '20px 0',
                      minHeight: '28px',
                      fontWeight: 700,
                      fontSize: '21px',
                      cursor: 'pointer',
                    }}
                  >
                    {tr('Harus bikin akun?')}
                  </summary>
                  <p style={{ margin: '0 0 24px', maxWidth: '700px', fontSize: '18px', color: '#553447' }}>
                    {tr(
                      'Buat baca, nggak. Akun baru dibutuhkan kalau kamu mau memilih negara target, mengisi checklist, gabung tim, atau ngobrol di komunitas.',
                    )}
                  </p>
                </details>
                <details style={{ borderTop: '1.5px solid #E3CDDB' }}>
                  <summary
                    style={{
                      padding: '20px 0',
                      minHeight: '28px',
                      fontWeight: 700,
                      fontSize: '21px',
                      cursor: 'pointer',
                    }}
                  >
                    {tr('Datanya dari mana?')}
                  </summary>
                  <p style={{ margin: '0 0 24px', maxWidth: '700px', fontSize: '18px', color: '#553447' }}>
                    {tr(
                      'Dari situs resmi pemberi beasiswa, kedutaan, dan data biaya hidup, dicek 24 sampai 28 Desember 2026. Aturan bisa berubah tiap tahun, jadi cek lagi situs resminya sebelum daftar.',
                    )}
                  </p>
                </details>
              </div>
            </div>
          </section>
          <Kaki />
        </div>
      </div>
      <div
        ref={v.lHome}
        style={{
          position: 'absolute',
          left: 0,
          top: 0,
          zIndex: 2,
          display: 'flex',
          alignItems: 'flex-start',
          gap: '7px',
          opacity: 0,
          pointerEvents: 'none',
          transition: 'opacity 0.4s',
          fontFamily: "'Fraunces', Georgia, serif",
          fontStyle: 'italic',
          fontWeight: 500,
          fontSize: 'clamp(22px, 2.1vw, 31px)',
          lineHeight: 1,
          color: '#FFFFFF',
          textShadow: '0 0 8px #1B0814, 0 1px 3px #1B0814',
        }}
      >
        <span
          aria-hidden="true"
          style={{
            width: '13px',
            height: '13px',
            boxSizing: 'border-box',
            border: '3px solid #FFFFFF',
            borderRadius: '50%',
            background: '#2A0B20',
          }}
        />
        <span
          style={{
            padding: '3px 9px 5px',
            borderRadius: '8px',
            background: '#2A0B20',
            marginTop: '20px',
            marginLeft: '-4px',
          }}
        >
          {tr('kamu di sini')}
        </span>
      </div>
      <div
        ref={v.lDest}
        style={{
          position: 'absolute',
          left: 0,
          top: 0,
          zIndex: 2,
          display: 'flex',
          alignItems: 'flex-start',
          gap: '7px',
          opacity: 0,
          pointerEvents: 'none',
          transition: 'opacity 0.4s',
          fontFamily: "'Fraunces', Georgia, serif",
          fontStyle: 'italic',
          fontWeight: 500,
          fontSize: 'clamp(22px, 2.1vw, 31px)',
          lineHeight: 1,
          color: '#FFFFFF',
          textShadow: '0 0 8px #1B0814, 0 1px 3px #1B0814',
        }}
      >
        <span
          aria-hidden="true"
          style={{
            width: '13px',
            height: '13px',
            boxSizing: 'border-box',
            border: '3px solid #FFFFFF',
            borderRadius: '50%',
            background: '#2A0B20',
          }}
        />
        <span style={{ padding: '3px 9px 5px', borderRadius: '8px', background: '#2A0B20' }}>{v.destName}</span>
      </div>
      <button
        type="button"
        ref={v.lAlt}
        onClick={v.pickAlt}
        style={{
          position: 'absolute',
          left: 0,
          top: 0,
          zIndex: 2,
          minHeight: '44px',
          padding: '0 10px',
          border: 0,
          background: 'transparent',
          opacity: 0,
          pointerEvents: 'none',
          transition: 'opacity 0.4s',
          fontFamily: "'Fraunces', Georgia, serif",
          fontStyle: 'italic',
          fontWeight: 500,
          fontSize: 'clamp(22px, 2.1vw, 31px)',
          lineHeight: 1,
          color: '#DCCBFF',
          whiteSpace: 'nowrap',
        }}
      >
        {v.altLabel}
      </button>
      {v.pins.map((p, i) => (
        <button
          key={i}
          type="button"
          ref={p.ref}
          onClick={p.go}
          style={{
            position: 'absolute',
            left: 0,
            top: 0,
            zIndex: 2,
            display: 'flex',
            alignItems: 'center',
            gap: '7px',
            minHeight: '44px',
            padding: 0,
            border: 0,
            background: 'transparent',
            color: '#FFFFFF',
            fontWeight: 600,
            fontSize: '15px',
            opacity: 0,
            pointerEvents: 'none',
            transition: 'opacity 0.25s',
          }}
        >
          <span
            aria-hidden="true"
            style={{
              width: '11px',
              height: '11px',
              boxSizing: 'border-box',
              border: '3px solid #FFFFFF',
              borderRadius: '50%',
              background: '#3A0F2D',
            }}
          />
          <span style={{ padding: '2px 9px', borderRadius: '6px', background: '#3A0F2D' }}>{p.label}</span>
        </button>
      ))}
      <div ref={v.navRef} style={{ position: 'absolute', top: 0, left: 0, width: '100%', zIndex: 3 }}>
        <Nav active="beranda" clear={v.atas} />
      </div>
      <nav
        aria-label={tr('Rute negara')}
        className="rail"
        ref={v.railRef}
        style={{
          position: 'absolute',
          right: 'clamp(20px, 5.5vw, 80px)',
          bottom: '24px',
          zIndex: 3,
          padding: '14px 6px 6px 18px',
          borderRadius: '12px',
          background: '#3A0F2D',
          transition: 'opacity 0.3s',
        }}
      >
        {v.rail.map((r, i) => (
          <button
            key={i}
            type="button"
            onClick={r.go}
            aria-current={r.cur}
            style={{
              width: '116px',
              minHeight: '46px',
              padding: 0,
              border: 0,
              background: 'transparent',
              textAlign: 'left',
              color: '#FFFFFF',
              fontSize: '15px',
              fontWeight: r.weight,
            }}
          >
            <span
              aria-hidden="true"
              style={{ display: 'block', height: '4px', marginBottom: '9px', background: r.bar }}
            />
            {r.label}
          </button>
        ))}
      </nav>
    </div>
  );
}
