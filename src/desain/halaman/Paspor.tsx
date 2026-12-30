import { useState } from 'react';
import { Link, Navigate } from 'react-router-dom';
import { DOKUMEN, KELAS, MAKS_FOKUS, NEGARA_FOKUS, TUTUP } from '../data/fokus';
import { JENIS, LANGKAH, type Jenis } from '../data/langkah';
import { Nav } from '../komponen/Nav';
import { Stempel } from '../komponen/Stempel';
import { keluarAkun } from '../akun';
import { balik, jumlahSelesai, pilihFokus, poin, tanggalStempel, ubah, useRencana } from '../rencana';
import { useBahasa } from '../bahasa';

export function Paspor() {
  const { tr, bahasa } = useBahasa();
  const r = useRencana();
  const [buka, setBuka] = useState(false);
  if (!r.masuk || !r.akun) return <Navigate to="/masuk" replace />;

  const fokus = r.fokus.flatMap((c) => NEGARA_FOKUS.filter((n) => n.c === c));
  const butuh = (d: string) => fokus.filter((n) => n.d.includes(d));
  // Dokumen yang dipakai paling banyak negara ada di atas.
  const dokumen = Object.keys(DOKUMEN)
    .filter((d) => butuh(d).length > 0)
    .sort((a, b) => butuh(b).length - butuh(a).length);
  const lanjut = LANGKAH.find((l) => !r.selesai[l.id]) ?? LANGKAH[LANGKAH.length - 1];
  const v = {
    siapa: `${r.akun.nama}, ${tr(KELAS[r.akun.kelas]).toLowerCase()}`,
    beres: jumlahSelesai(r),
    poin: poin(r),
    buka,
    ubahT: tr(buka ? 'Selesai' : 'Ubah negara'),
    ubah: () => setBuka(!buka),
    kosong: fokus.length === 0,
    semua: NEGARA_FOKUS.map((n) => {
      const on = r.fokus.includes(n.c);
      const off = !on && r.fokus.length >= MAKS_FOKUS;
      return {
        n: tr(n.n),
        on,
        off,
        bg: on ? '#3A0F2D' : '#F0E1EA',
        ink: on ? '#FFFFFF' : off ? '#7F5F74' : '#2A0B20',
        pick: () => ubah((x) => ({ fokus: pilihFokus(x.fokus, n.c) })),
      };
    }),
    fokus: fokus.map((n) => {
      const ada = n.d.filter((d) => r.dokumen.includes(d)).length;
      const tutup = TUTUP[n.c];
      return {
        n: tr(n.n),
        img: n.img,
        info: tutup ? tr('Tutup {tanggal}', { tanggal: tr(tutup) }) : tr(n.bea),
        ada,
        tot: n.d.length,
        w: `${(ada / n.d.length) * 100}%`,
      };
    }),
    dok: dokumen.map((d) => ({
      t: tr(DOKUMEN[d][0]),
      k: tr(DOKUMEN[d][1]),
      untuk: butuh(d)
        .map((n) => tr(n.n))
        .join(', '),
      on: r.dokumen.includes(d),
      tick: () => ubah((x) => ({ dokumen: balik(x.dokumen, d) })),
    })),
    kota: tr('BERES'),
    lanjut: { t: tr(lanjut.t), why: tr(lanjut.why), url: `/tracks/${lanjut.id}` },
    jenis: (Object.keys(JENIS) as Jenis[]).map((j) => {
      const semua = LANGKAH.filter((l) => l.k === j);
      const sudah = semua.filter((l) => r.selesai[l.id]).length;
      return {
        nama: tr(JENIS[j][0]),
        warna: JENIS[j][1],
        jumlah: tr('{a} dari {b}', { a: sudah, b: semua.length }),
        w: `${Math.round((sudah / semua.length) * 100)}%`,
      };
    }),
    stempel: LANGKAH.map((l) => {
      const pada = r.selesai[l.id];
      return {
        t: tr(l.t),
        st: tr(l.st),
        date: pada ? tanggalStempel(pada, bahasa) : '',
        cat: JENIS[l.k][3],
        locked: !pada,
        ink: pada ? '#2A0B20' : '#6B4A60',
      };
    }),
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
        <Nav active="paspor" />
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
              {tr('Paspor saya')}
            </h1>
            <p style={{ margin: '12px 0 0', maxWidth: '620px', fontSize: '20px', color: '#F7E4EE' }}>{v.siapa}</p>
            <button type="button" className="taut terang" onClick={() => keluarAkun(r.akun?.server ?? false)}>
              {tr('Keluar dari akun')}
            </button>
          </div>
          <div style={{ display: 'flex', gap: '48px' }}>
            <div>
              <div
                style={{
                  fontFamily: "'Bricolage Grotesque', system-ui, sans-serif",
                  fontWeight: 800,
                  letterSpacing: '-0.03em',
                  fontSize: '54px',
                  lineHeight: 1,
                }}
              >
                {v.beres}
                <span style={{ fontSize: '26px' }}> / 16</span>
              </div>
              <div>{tr('langkah beres')}</div>
            </div>
            <div>
              <div
                style={{
                  fontFamily: "'Bricolage Grotesque', system-ui, sans-serif",
                  fontWeight: 800,
                  letterSpacing: '-0.03em',
                  fontSize: '54px',
                  lineHeight: 1,
                }}
              >
                {v.poin}
              </div>
              <div>{tr('poin terkumpul')}</div>
            </div>
          </div>
        </div>
      </section>
      <section
        style={{
          maxWidth: '1440px',
          margin: '0 auto',
          boxSizing: 'border-box',
          padding: '56px clamp(20px, 5.5vw, 80px)',
          display: 'flex',
          flexDirection: 'column',
          gap: '28px',
        }}
      >
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'flex-end',
            justifyContent: 'space-between',
            gap: '12px 32px',
          }}
        >
          <div>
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
              {tr('Negara targetmu')}
            </h2>
            <p style={{ margin: '8px 0 0', fontSize: '18px', color: '#553447' }}>
              {tr('Pilih sampai tiga. Daftar dokumen di bawah ikut menyesuaikan.')}
            </p>
          </div>
          <button
            type="button"
            onClick={v.ubah}
            aria-expanded={v.buka}
            style={{
              minHeight: '48px',
              padding: '0 20px',
              border: '2px solid #3A0F2D',
              borderRadius: '12px',
              background: 'transparent',
              color: '#2A0B20',
              fontWeight: 700,
            }}
          >
            {v.ubahT}
          </button>
        </div>
        {v.buka && (
          <div
            role="group"
            aria-label={tr('Ubah negara target')}
            style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}
          >
            {v.semua.map((n, i) => (
              <button
                key={i}
                type="button"
                onClick={n.pick}
                aria-pressed={n.on}
                disabled={n.off}
                style={{
                  minHeight: '46px',
                  padding: '0 16px',
                  border: 0,
                  borderRadius: '11px',
                  background: n.bg,
                  color: n.ink,
                  fontWeight: 600,
                }}
              >
                {n.n}
              </button>
            ))}
          </div>
        )}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(300px, 100%), 1fr))',
            gap: '16px',
          }}
        >
          {v.fokus.map((n, i) => (
            <div
              key={i}
              className="lift"
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '16px',
                padding: '20px 22px',
                borderRadius: '18px',
                background: '#1B0814',
                color: '#FFFFFF',
              }}
            >
              <img className="fl" src={n.img} alt="" style={{ flex: 'none', width: '88px' }} />
              <div style={{ flex: 1, minWidth: '0' }}>
                <b style={{ fontSize: '23px', lineHeight: '1.2' }}>{n.n}</b>
                <div style={{ fontSize: '16px', lineHeight: '1.4', color: '#EBD3E1' }}>{n.info}</div>
                <div
                  style={{
                    marginTop: '8px',
                    height: '10px',
                    borderRadius: '4px',
                    background: '#5A2B48',
                    overflow: 'hidden',
                  }}
                >
                  <div
                    className="bar"
                    style={{ width: n.w, height: '100%', background: '#62E6C3', transition: 'width 0.3s' }}
                  />
                </div>
                <div style={{ marginTop: '5px', fontSize: '16px', fontWeight: 600 }}>
                  {n.ada} {tr('dari')} {n.tot} {tr('dokumen siap')}
                </div>
              </div>
            </div>
          ))}
        </div>
        {v.kosong && (
          <p style={{ margin: 0, fontSize: '19px' }}>
            {tr('Belum ada negara target. Tekan Ubah negara, lalu pilih satu dulu.')}
          </p>
        )}
      </section>
      <section style={{ background: '#FFFFFF' }}>
        <div
          style={{
            maxWidth: '1440px',
            margin: '0 auto',
            boxSizing: 'border-box',
            padding: '56px clamp(20px, 5.5vw, 80px)',
            display: 'flex',
            flexDirection: 'column',
            gap: '20px',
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
              {tr('Dokumenmu')}
            </h2>
            <p style={{ margin: '8px 0 0', fontSize: '18px', color: '#553447' }}>
              {tr(
                'Centang yang sudah kamu punya. Satu dokumen bisa dipakai untuk beberapa negara, jadi cukup disiapkan sekali.',
              )}
            </p>
          </div>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(min(480px, 100%), 1fr))',
              gap: '0 56px',
            }}
          >
            {v.dok.map((d, i) => (
              <label
                key={i}
                className="row"
                style={{
                  display: 'flex',
                  alignItems: 'flex-start',
                  gap: '16px',
                  padding: '15px 0',
                  borderTop: '1.5px solid #E3CDDB',
                  cursor: 'pointer',
                }}
              >
                <input
                  type="checkbox"
                  checked={d.on}
                  onChange={d.tick}
                  style={{ flex: 'none', width: '26px', height: '26px', margin: '1px 0 0', accentColor: '#0B6E57' }}
                />
                <span style={{ flex: 1, minWidth: '0' }}>
                  <b style={{ fontSize: '19px', lineHeight: '1.35' }}>{d.t}</b>
                  <span style={{ display: 'block', fontSize: '16px', color: '#6B4A60' }}>{d.k}</span>
                </span>
                <span
                  style={{
                    flex: '0 1 190px',
                    textAlign: 'right',
                    fontSize: '15px',
                    lineHeight: '1.4',
                    fontWeight: 600,
                    color: '#5B2FD6',
                  }}
                >
                  {d.untuk}
                </span>
              </label>
            ))}
          </div>
          <p style={{ margin: 0, fontSize: '16px', color: '#6B4A60' }}>
            {tr('Di sini kamu cuma mencentang. File paspor atau ijazahmu nggak diunggah, jadi tetap aman di kamu.')}
          </p>
        </div>
      </section>
      <section
        style={{
          maxWidth: '1440px',
          margin: '0 auto',
          boxSizing: 'border-box',
          padding: '56px clamp(20px, 5.5vw, 80px)',
          display: 'flex',
          flexWrap: 'wrap',
          gap: '48px 72px',
          alignItems: 'flex-start',
        }}
      >
        <div
          style={{
            flex: '1 1 420px',
            boxSizing: 'border-box',
            padding: '30px 32px 32px',
            borderRadius: '18px',
            background: '#C8F7E9',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'flex-start',
            gap: '10px',
          }}
        >
          <p style={{ margin: 0, fontWeight: 600, color: '#0A4A3B' }}>{tr('Langkah berikutnya di checklist')}</p>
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
            {v.lanjut.t}
          </h2>
          <p style={{ margin: '0 0 10px', fontSize: '18px' }}>{v.lanjut.why}</p>
          <Link
            className="btn"
            to={v.lanjut.url}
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
            {tr('Lihat caranya')}
          </Link>
        </div>
        <div style={{ flex: '1 1 420px', display: 'flex', flexDirection: 'column', gap: '22px' }}>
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
            {tr('Sudah sejauh mana?')}
          </h2>
          {v.jenis.map((j, i) => (
            <div key={i}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '18px' }}>
                <b>{j.nama}</b>
                <span>{j.jumlah}</span>
              </div>
              <div
                style={{
                  height: '14px',
                  marginTop: '8px',
                  borderRadius: '4px',
                  background: '#F0E1EA',
                  overflow: 'hidden',
                }}
              >
                <div className="bar" style={{ width: j.w, height: '100%', background: j.warna }} />
              </div>
            </div>
          ))}
        </div>
      </section>
      <section style={{ background: '#FFFFFF' }}>
        <div
          style={{
            maxWidth: '1440px',
            margin: '0 auto',
            boxSizing: 'border-box',
            padding: '56px clamp(20px, 5.5vw, 80px)',
            display: 'flex',
            flexDirection: 'column',
            gap: '32px',
          }}
        >
          <div style={{ maxWidth: '640px' }}>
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
              {tr('Stempelmu')}
            </h2>
            <p style={{ margin: '8px 0 0', fontSize: '18px', color: '#553447' }}>
              {tr('Satu langkah selesai, satu stempel. Yang masih putus-putus belum kamu kerjakan.')}
            </p>
          </div>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(min(118px, 42%), 1fr))',
              gap: '30px 14px',
            }}
          >
            {v.stempel.map((x, i) => (
              <div
                key={i}
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  gap: '10px',
                  textAlign: 'center',
                }}
              >
                <div style={{ width: '100%', maxWidth: '116px' }}>
                  <Stempel label={x.st} city={v.kota} date={x.date} cat={x.cat} locked={x.locked} />
                </div>
                <span style={{ fontSize: '15px', lineHeight: '1.35', color: x.ink }}>{x.t}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
