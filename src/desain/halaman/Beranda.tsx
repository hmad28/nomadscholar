import { Link } from 'react-router-dom';
import { useCallback, useEffect, useRef, useState } from 'react';
import type { BingkaiGlobe, Globe } from '../globe/mesin.js';
import { muatGlobe, muatTeksturTajam } from '../globe/muat';
import { BenderaBesar } from '../komponen/BenderaBesar';
import { IsiBeranda } from '../komponen/IsiBeranda';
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
      if (lewat.current) {
        // Globe bisa sudah tidur sebelum sempat menyembunyikan labelnya, misalnya saat orang melompat ke bawah.
        for (const el of [lHome.current, lDest.current, lAlt.current, ...Object.values(pinRef.current)]) {
          geser(el, -999, 0, false, false);
        }
      }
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
              <BenderaBesar src={s.flag} />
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
          <IsiBeranda />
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
