import { Nav } from '../komponen/Nav';
import { jumlahSelesai, poin, ubah, useRencana } from '../rencana';
import { useBahasa } from '../bahasa';

/** Tim contoh. Poin dan jumlah anggota di sini belum termasuk kamu. */
const TIM: [nama: string, kota: string, poin: number, anggota: number][] = [
  ['Teman Tokyo', 'Kota Bekasi', 1100, 3],
  ['Rombongan Brunei', 'Kota Bogor', 1300, 5],
  ['Berlin Bareng', 'Kota Bandung', 1050, 3],
  ['Pejuang Madinah', 'Kota Jember', 900, 4],
  ['Tim Toronto', 'Kota Malang', 600, 2],
];

export function TimBelajar() {
  const { tr, locale } = useBahasa();
  const r = useRencana();
  const punya = r.tim === null ? null : TIM[r.tim];
  const urut = TIM.map(([n, k, p, a], i) => {
    const me = i === r.tim;
    return { i, n, k, me, p: p + (me ? poin(r) : 0), a: a + (me ? 1 : 0) };
  }).sort((a, b) => b.p - a.p);
  const v = {
    mine: punya ? tr('Timmu: {nama}', { nama: tr(punya[0]) }) : tr('Kamu belum punya tim'),
    mineK: tr(
      punya
        ? 'Ini perkembangan kamu dan dua teman satu tim.'
        : 'Pilih satu tim, lalu lihat perkembangannya bareng dua teman contoh ini.',
    ),
    beres: jumlahSelesai(r),
    teams: urut.map((x, n) => ({
      no: n + 1,
      n: tr(x.n),
      k: tr(x.k),
      a: x.a,
      p: x.p.toLocaleString(locale),
      me: x.me,
      r: x.me ? '14px' : '0',
      bg: x.me ? '#C8F7E9' : 'transparent',
      bb: x.me ? '#0B6E57' : '#3A0F2D',
      bi: '#FFFFFF',
      bt: tr(x.me ? 'Timmu' : 'Gabung'),
      join: () => ubah(() => ({ tim: x.i })),
    })),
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
        <Nav active="tim" />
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
              {tr('Tim belajar')}
            </h1>
            <p style={{ margin: '12px 0 0', maxWidth: '620px', fontSize: '20px', color: '#F7E4EE' }}>
              {tr('Siapkan kuliahmu bareng teman. Tiap langkah checklist yang kamu selesaikan menambah poin buat tim.')}
            </p>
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
          flexWrap: 'wrap',
          gap: '48px 72px',
          alignItems: 'flex-start',
        }}
      >
        <div style={{ flex: '999 1 560px', minWidth: '0' }}>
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
            {tr('Peringkat tim')}
          </h2>
          <p style={{ margin: '8px 0 18px', color: '#6B4A60' }}>{tr('Nama dan poin di halaman ini contoh.')}</p>
          <ol style={{ margin: 0, padding: 0, listStyle: 'none' }}>
            {v.teams.map((t, i) => (
              <li
                key={i}
                style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  alignItems: 'center',
                  gap: '8px 20px',
                  padding: '18px 16px',
                  margin: '0 -16px',
                  borderTop: '1.5px solid #E3CDDB',
                  borderRadius: t.r,
                  background: t.bg,
                }}
              >
                <span
                  style={{
                    width: '36px',
                    fontFamily: "'Bricolage Grotesque', system-ui, sans-serif",
                    fontWeight: 800,
                    letterSpacing: '-0.03em',
                    fontSize: '32px',
                    lineHeight: 1,
                  }}
                >
                  {t.no}
                </span>
                <div style={{ flex: '1 1 180px' }}>
                  <b style={{ fontSize: '20px' }}>{t.n}</b>
                  <br />
                  <span style={{ color: '#6B4A60' }}>
                    {t.k}, {t.a} {tr('anggota')}
                  </span>
                </div>
                <b style={{ fontSize: '20px' }}>
                  {t.p} {tr('poin')}
                </b>
                <button
                  className="btn"
                  type="button"
                  onClick={t.join}
                  aria-pressed={t.me}
                  style={{
                    minWidth: '124px',
                    minHeight: '48px',
                    border: 0,
                    borderRadius: '12px',
                    background: t.bb,
                    color: t.bi,
                    fontWeight: 700,
                  }}
                >
                  {t.bt}
                </button>
              </li>
            ))}
          </ol>
        </div>
        <aside
          style={{
            flex: '1 1 320px',
            boxSizing: 'border-box',
            padding: '28px 30px',
            borderRadius: '18px',
            background: '#E9DEFF',
          }}
        >
          <h2
            style={{
              margin: 0,
              fontFamily: "'Bricolage Grotesque', system-ui, sans-serif",
              fontWeight: 800,
              letterSpacing: '-0.03em',
              fontSize: '28px',
              lineHeight: '1.15',
            }}
          >
            {v.mine}
          </h2>
          <p style={{ margin: '8px 0 14px' }}>{v.mineK}</p>
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              gap: '12px',
              padding: '12px 0',
              borderTop: '1px solid #C4B0EE',
            }}
          >
            <b>{tr('Kamu')}</b>
            <span>
              {v.beres} {tr('dari 16 langkah')}
            </span>
          </div>
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              gap: '12px',
              padding: '12px 0',
              borderTop: '1px solid #C4B0EE',
            }}
          >
            <b>Rafi</b>
            <span>{tr('7 dari 16 langkah')}</span>
          </div>
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              gap: '12px',
              padding: '12px 0',
              borderTop: '1px solid #C4B0EE',
            }}
          >
            <b>Nadia</b>
            <span>{tr('4 dari 16 langkah')}</span>
          </div>
          <h3 style={{ margin: '22px 0 6px', fontSize: '20px' }}>{tr('Kerjakan bareng minggu ini')}</h3>
          <p style={{ margin: 0 }}>{tr('Latihan wawancara, 30 menit lewat telepon video.')}</p>
        </aside>
      </section>
    </div>
  );
}
