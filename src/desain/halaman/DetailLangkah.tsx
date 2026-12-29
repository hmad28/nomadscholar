import { Link, useNavigate, useParams } from 'react-router-dom';
import { JENIS, LANGKAH, TINGKAT } from '../data/langkah';
import { Nav } from '../komponen/Nav';
import { Stempel } from '../komponen/Stempel';
import { balik, tanggalStempel, ubah, useRencana } from '../rencana';
import { TidakAda } from './TidakAda';

export function DetailLangkah() {
  const { id } = useParams();
  const pergiKe = useNavigate();
  const { selesai, centang } = useRencana();
  const i = LANGKAH.findIndex((l) => l.id === id);
  if (i < 0) return <TidakAda />;

  const x = LANGKAH[i];
  const N = LANGKAH.length;
  const p = LANGKAH[(i + N - 1) % N];
  const q = LANGKAH[(i + 1) % N];
  const pada = selesai[x.id];
  const done = Boolean(pada);
  const left = done ? 0 : x.s.filter((_, n) => !centang.includes(x.id + n)).length;
  const ready = !done && left === 0;
  const v = {
    x,
    meta: `${JENIS[x.k][0]}, tingkat ${TINGKAT[x.lv].toLowerCase()}. Waktu: ${x.w.toLowerCase()}.`,
    cat: JENIS[x.k][3],
    tgl: done ? tanggalStempel(pada) : '',
    pas: x.id === 'paspor',
    done,
    todo: !done,
    steps: x.s.map((t, n) => ({
      t,
      on: done || centang.includes(x.id + n),
      tick: () => {
        if (!done) ubah((r) => ({ centang: balik(r.centang, x.id + n) }));
      },
    })),
    note: done
      ? `Beres! Stempelnya sudah masuk ke paspormu, plus ${x.p} poin buat timmu.`
      : left
        ? `Centang ${left} hal lagi buat dapat stempel ini.`
        : 'Semua sudah dicentang. Ambil stempelnya.',
    btn: done ? 'Sudah selesai' : 'Tandai selesai',
    off: !ready,
    bg: ready ? '#FF5A4A' : '#F0E1EA',
    ink: ready ? '#2A0B20' : '#6B4A60',
    claim: () => ubah((r) => ({ selesai: { ...r.selesai, [x.id]: new Date().toISOString() } })),
    pT: p.t,
    nT: q.t,
    prev: () => pergiKe(`/tracks/${p.id}`),
    next: () => pergiKe(`/tracks/${q.id}`),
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
        <Nav active="checklist" />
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
            <Link
              to="/checklist"
              style={{
                minHeight: '44px',
                display: 'inline-flex',
                alignItems: 'center',
                fontWeight: 700,
                color: '#DCCBFF',
              }}
            >
              Kembali ke checklist
            </Link>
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
              {v.x.t}
            </h1>
            <p style={{ margin: '12px 0 0', maxWidth: '620px', fontSize: '20px', color: '#F7E4EE' }}>{v.x.why}</p>
          </div>
          <p style={{ margin: 0, flex: '0 1 340px', fontWeight: 600, fontSize: '18px' }}>{v.meta}</p>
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
        <div style={{ flex: '999 1 520px', minWidth: '0', display: 'flex', flexDirection: 'column', gap: '44px' }}>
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
              Yang harus dilakukan
            </h2>
            <div style={{ marginTop: '16px' }}>
              {v.steps.map((d, i) => (
                <label
                  key={i}
                  className="row"
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '18px',
                    minHeight: '72px',
                    borderTop: '1.5px solid #E3CDDB',
                    fontSize: '20px',
                    lineHeight: '1.35',
                    cursor: 'pointer',
                  }}
                >
                  <input
                    type="checkbox"
                    checked={d.on}
                    onChange={d.tick}
                    style={{ flex: 'none', width: '28px', height: '28px', margin: 0, accentColor: '#0B6E57' }}
                  />
                  <span>{d.t}</span>
                </label>
              ))}
            </div>
          </div>
          {v.pas && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '44px' }}>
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
                  Biaya bikin paspor
                </h2>
                <p style={{ margin: '8px 0 14px', color: '#553447' }}>
                  Ini uang yang kamu bayar ke imigrasi. Kalau umurmu di bawah 17 tahun, kamu cuma bisa ambil yang 5
                  tahun.
                </p>
                <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '19px' }}>
                  <tbody>
                    <tr style={{ borderTop: '1.5px solid #E3CDDB' }}>
                      <th scope="row" style={{ padding: '14px 0', textAlign: 'left', fontWeight: 500 }}>
                        Paspor biasa, 5 tahun
                      </th>
                      <td style={{ padding: '14px 0', textAlign: 'right', fontWeight: 700 }}>Rp350.000</td>
                    </tr>
                    <tr style={{ borderTop: '1.5px solid #E3CDDB' }}>
                      <th scope="row" style={{ padding: '14px 0', textAlign: 'left', fontWeight: 500 }}>
                        Paspor biasa, 10 tahun
                      </th>
                      <td style={{ padding: '14px 0', textAlign: 'right', fontWeight: 700 }}>Rp650.000</td>
                    </tr>
                    <tr style={{ borderTop: '1.5px solid #E3CDDB' }}>
                      <th scope="row" style={{ padding: '14px 0', textAlign: 'left', fontWeight: 500 }}>
                        Paspor elektronik, 5 tahun
                      </th>
                      <td style={{ padding: '14px 0', textAlign: 'right', fontWeight: 700 }}>Rp650.000</td>
                    </tr>
                    <tr style={{ borderTop: '1.5px solid #E3CDDB' }}>
                      <th scope="row" style={{ padding: '14px 0', textAlign: 'left', fontWeight: 500 }}>
                        Paspor elektronik, 10 tahun
                      </th>
                      <td style={{ padding: '14px 0', textAlign: 'right', fontWeight: 700 }}>Rp950.000</td>
                    </tr>
                  </tbody>
                </table>
              </div>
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
                  Belum 17 tahun?
                </h2>
                <p style={{ margin: '8px 0 0', fontSize: '19px', color: '#553447' }}>
                  Datang bareng orang tua atau wali. Bawa juga KTP mereka, KK, dan akta kelahiranmu, semuanya yang asli.
                </p>
              </div>
            </div>
          )}
        </div>
        <aside
          style={{
            flex: '1 1 300px',
            boxSizing: 'border-box',
            padding: '30px',
            borderRadius: '18px',
            background: '#FFFFFF',
            border: '1.5px solid #E3CDDB',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            textAlign: 'center',
            gap: '16px',
          }}
        >
          {v.done && (
            <div className="cap" style={{ width: '200px' }}>
              <Stempel label={v.x.st} city="BERES" date={v.tgl} cat={v.cat} />
            </div>
          )}
          {v.todo && (
            <div style={{ width: '200px' }}>
              <Stempel label={v.x.st} locked={true} />
            </div>
          )}
          <p aria-live="polite" style={{ margin: 0, fontSize: '18px' }}>
            {v.note}
          </p>
          <button
            className="btn"
            type="button"
            onClick={v.claim}
            disabled={v.off}
            style={{
              width: '100%',
              minHeight: '52px',
              padding: '0 26px',
              border: 0,
              borderRadius: '12px',
              fontWeight: 700,
              background: v.bg,
              color: v.ink,
            }}
          >
            {v.btn}
          </button>
        </aside>
      </section>
      <nav
        aria-label="Langkah lain"
        style={{
          maxWidth: '1440px',
          margin: '0 auto',
          boxSizing: 'border-box',
          padding: '20px clamp(20px, 5.5vw, 80px)',
        }}
      >
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            gap: '12px',
            borderTop: '1.5px solid #E3CDDB',
            paddingTop: '24px',
          }}
        >
          <button
            type="button"
            onClick={v.prev}
            style={{
              minHeight: '48px',
              padding: 0,
              border: 0,
              background: 'transparent',
              color: '#5B2FD6',
              fontWeight: 700,
            }}
          >
            Sebelumnya: {v.pT}
          </button>
          <button
            type="button"
            onClick={v.next}
            style={{
              minHeight: '48px',
              padding: 0,
              border: 0,
              background: 'transparent',
              color: '#5B2FD6',
              fontWeight: 700,
            }}
          >
            Berikutnya: {v.nT}
          </button>
        </div>
      </nav>
    </div>
  );
}
