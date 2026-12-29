import { Link, useNavigate, useParams } from 'react-router-dom';
import { NEGARA_FOKUS } from '../data/fokus';
import { JENIS, LANGKAH, TINGKAT } from '../data/langkah';
import { Catatan } from '../komponen/Catatan';
import { Nav } from '../komponen/Nav';
import { PerluAkun } from '../komponen/PerluAkun';
import { Stempel } from '../komponen/Stempel';
import { balik, tanggalStempel, ubah, useRencana } from '../rencana';
import { TidakAda } from './TidakAda';
import { useBahasa } from '../bahasa';

export function DetailLangkah() {
  const { tr, bahasa } = useBahasa();
  const { id } = useParams();
  const pergiKe = useNavigate();
  const { masuk, selesai, centang, fokus } = useRencana();
  const i = LANGKAH.findIndex((l) => l.id === id);
  if (i < 0) return <TidakAda />;

  const x = { ...LANGKAH[i], t: tr(LANGKAH[i].t), why: tr(LANGKAH[i].why), st: tr(LANGKAH[i].st) };
  const N = LANGKAH.length;
  const p = LANGKAH[(i + N - 1) % N];
  const q = LANGKAH[(i + 1) % N];
  const pada = masuk ? selesai[x.id] : '';
  const done = Boolean(pada);
  const left = done ? 0 : x.s.filter((_, n) => !centang.includes(x.id + n)).length;
  const ready = masuk && !done && left === 0;
  const v = {
    x,
    meta: tr('{jenis}, tingkat {tingkat}. Waktu: {waktu}.', {
      jenis: tr(JENIS[x.k][0]),
      tingkat: tr(TINGKAT[x.lv]).toLowerCase(),
      waktu: tr(x.w).toLowerCase(),
    }),
    cat: JENIS[x.k][3],
    kota: tr('BERES'),
    tgl: done ? tanggalStempel(pada, bahasa) : '',
    pas: x.id === 'paspor',
    done,
    todo: !done,
    steps: x.s.map((t, n) => ({
      t: tr(t),
      on: done || (masuk && centang.includes(x.id + n)),
      tick: () => {
        if (!done) ubah((r) => ({ centang: balik(r.centang, x.id + n) }));
      },
    })),
    note: !masuk
      ? tr('Masuk dulu buat mengumpulkan stempel ini.')
      : done
        ? tr('Beres! Stempelnya sudah masuk ke paspormu, plus {p} poin buat timmu.', { p: x.p })
        : left
          ? tr('Centang {n} hal lagi buat dapat stempel ini.', { n: left })
          : tr('Semua sudah dicentang. Ambil stempelnya.'),
    btn: tr(done ? 'Sudah selesai' : 'Tandai selesai'),
    off: !ready,
    bg: ready ? '#FF5A4A' : '#F0E1EA',
    ink: ready ? '#2A0B20' : '#6B4A60',
    claim: () => ubah((r) => ({ selesai: { ...r.selesai, [x.id]: new Date().toISOString() } })),
    pT: tr(p.t),
    nT: tr(q.t),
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
              {tr('Kembali ke checklist')}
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
              {tr('Yang harus dilakukan')}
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
                    cursor: masuk ? 'pointer' : 'default',
                  }}
                >
                  {masuk && (
                    <input
                      type="checkbox"
                      checked={d.on}
                      onChange={d.tick}
                      style={{ flex: 'none', width: '28px', height: '28px', margin: 0, accentColor: '#0B6E57' }}
                    />
                  )}
                  <span>{d.t}</span>
                </label>
              ))}
            </div>
          </div>
          <div>
            <h2 className="judul2">{tr('Tulis hasilmu')}</h2>
            {masuk ? (
              <>
                {v.x.id === 'negara' && (
                  <p className="ket2">
                    {fokus.length
                      ? tr('Negara targetmu: {negara}.', {
                          negara: NEGARA_FOKUS.filter((n) => fokus.includes(n.c))
                            .map((n) => tr(n.n))
                            .join(', '),
                        })
                      : tr('Kamu belum memilih negara target.')}{' '}
                    <Link to="/explore">{tr('Buka halaman Negara')}</Link>
                  </p>
                )}
                <Catatan id={v.x.id} />
              </>
            ) : (
              <PerluAkun
                judul="Mau mulai mengisi?"
                isi="Masuk dulu supaya tulisan dan centangmu di langkah ini tersimpan."
                asal={`/tracks/${v.x.id}`}
              />
            )}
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
                  {tr('Biaya bikin paspor')}
                </h2>
                <p style={{ margin: '8px 0 14px', color: '#553447' }}>
                  {tr(
                    'Ini uang yang kamu bayar ke imigrasi. Kalau umurmu di bawah 17 tahun, kamu cuma bisa ambil yang 5 tahun.',
                  )}
                </p>
                <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '19px' }}>
                  <tbody>
                    <tr style={{ borderTop: '1.5px solid #E3CDDB' }}>
                      <th scope="row" style={{ padding: '14px 0', textAlign: 'left', fontWeight: 500 }}>
                        {tr('Paspor biasa, 5 tahun')}
                      </th>
                      <td style={{ padding: '14px 0', textAlign: 'right', fontWeight: 700 }}>{tr('Rp350.000')}</td>
                    </tr>
                    <tr style={{ borderTop: '1.5px solid #E3CDDB' }}>
                      <th scope="row" style={{ padding: '14px 0', textAlign: 'left', fontWeight: 500 }}>
                        {tr('Paspor biasa, 10 tahun')}
                      </th>
                      <td style={{ padding: '14px 0', textAlign: 'right', fontWeight: 700 }}>{tr('Rp650.000')}</td>
                    </tr>
                    <tr style={{ borderTop: '1.5px solid #E3CDDB' }}>
                      <th scope="row" style={{ padding: '14px 0', textAlign: 'left', fontWeight: 500 }}>
                        {tr('Paspor elektronik, 5 tahun')}
                      </th>
                      <td style={{ padding: '14px 0', textAlign: 'right', fontWeight: 700 }}>{tr('Rp650.000')}</td>
                    </tr>
                    <tr style={{ borderTop: '1.5px solid #E3CDDB' }}>
                      <th scope="row" style={{ padding: '14px 0', textAlign: 'left', fontWeight: 500 }}>
                        {tr('Paspor elektronik, 10 tahun')}
                      </th>
                      <td style={{ padding: '14px 0', textAlign: 'right', fontWeight: 700 }}>{tr('Rp950.000')}</td>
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
                  {tr('Belum 17 tahun?')}
                </h2>
                <p style={{ margin: '8px 0 0', fontSize: '19px', color: '#553447' }}>
                  {tr(
                    'Datang bareng orang tua atau wali. Bawa juga KTP mereka, KK, dan akta kelahiranmu, semuanya yang asli.',
                  )}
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
              <Stempel label={v.x.st} city={v.kota} date={v.tgl} cat={v.cat} />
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
        aria-label={tr('Langkah lain')}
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
            {tr('Sebelumnya:')} {v.pT}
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
            {tr('Berikutnya:')} {v.nT}
          </button>
        </div>
      </nav>
    </div>
  );
}
