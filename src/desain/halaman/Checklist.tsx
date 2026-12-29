import { Link } from 'react-router-dom';
import { useState } from 'react';
import { FASE, JENIS, LANGKAH, TINGKAT, type Langkah } from '../data/langkah';
import { CaraKerja } from '../komponen/CaraKerja';
import { Catatan } from '../komponen/Catatan';
import { Nav } from '../komponen/Nav';
import { PerluAkun } from '../komponen/PerluAkun';
import { jumlahSelesai, ubah, useRencana } from '../rencana';
import { useBahasa } from '../bahasa';

const SARING = [
  ['', 'Semua'],
  ['d', JENIS.d[0]],
  ['b', JENIS.b[0]],
  ['k', JENIS.k[0]],
];

function centang(id: string) {
  ubah(({ selesai }) => {
    if (!selesai[id]) return { selesai: { ...selesai, [id]: new Date().toISOString() } };
    const sisa = { ...selesai };
    delete sisa[id];
    return { selesai: sisa };
  });
}

export function Checklist() {
  const { tr } = useBahasa();
  const rencana = useRencana();
  const [k, setK] = useState('');
  const [q, setQ] = useState('');
  const [lv, setLv] = useState('0');
  const [sisa, setSisa] = useState(false);
  const [tulis, setTulis] = useState('');

  const kata = q.trim().toLowerCase();
  const beres = (l: Langkah) => rencana.masuk && Boolean(rencana.selesai[l.id]);
  const cocok = (l: Langkah) =>
    (!k || l.k === k) &&
    (lv === '0' || l.lv === Number(lv)) &&
    (!sisa || !beres(l)) &&
    (!kata || `${tr(l.t)} ${tr(l.why)}`.toLowerCase().includes(kata));
  const fase = FASE.map(([t, w], i) => {
    const semua = LANGKAH.filter((l) => l.f === i);
    return {
      no: i + 1,
      t: tr(t),
      w: tr(w),
      c: tr('{a} dari {b} beres', { a: semua.filter(beres).length, b: semua.length }),
      rows: semua.filter(cocok).map((l) => ({
        id: l.id,
        isi: rencana.catatan[l.id] ?? '',
        t: tr(l.t),
        why: tr(l.why),
        w: tr(l.w),
        lv: tr(TINGKAT[l.lv]),
        k: tr(JENIS[l.k][0]),
        kc: JENIS[l.k][1],
        ki: JENIS[l.k][2],
        on: beres(l),
        ink: beres(l) ? '#6B4A60' : '#2A0B20',
        deco: beres(l) ? 'line-through' : 'none',
        url: `/tracks/${l.id}`,
        tick: () => centang(l.id),
      })),
    };
  }).filter((f) => f.rows.length > 0);
  const n = rencana.masuk ? jumlahSelesai(rencana) : 0;
  const v = {
    n,
    pc: `${(n / LANGKAH.length) * 100}%`,
    fase,
    empty: fase.length === 0,
    q,
    lv,
    sisa,
    onQ: (e: React.ChangeEvent<HTMLInputElement>) => setQ(e.target.value),
    onLv: (e: React.ChangeEvent<HTMLSelectElement>) => setLv(e.target.value),
    onSisa: () => setSisa(!sisa),
    reset: () => {
      setK('');
      setQ('');
      setLv('0');
      setSisa(false);
    },
    cats: SARING.map(([kode, t]) => ({
      t: tr(t),
      on: k === kode,
      bg: k === kode ? '#3A0F2D' : '#F0E1EA',
      ink: k === kode ? '#FFFFFF' : '#2A0B20',
      pick: () => setK(kode),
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
              {tr('Checklist persiapan')}
            </h1>
            <p style={{ margin: '12px 0 0', maxWidth: '620px', fontSize: '20px', color: '#F7E4EE' }}>
              {tr(
                '16 langkah dari sekarang sampai berangkat. Tiap langkah ada panduannya dan tempat buat menulis hasilmu.',
              )}
            </p>
          </div>
          {rencana.masuk && (
            <div style={{ flex: '0 1 340px' }}>
              <div style={{ fontSize: '20px' }}>
                <b
                  style={{
                    fontFamily: "'Bricolage Grotesque', system-ui, sans-serif",
                    fontWeight: 800,
                    letterSpacing: '-0.03em',
                    fontSize: '44px',
                  }}
                >
                  {v.n}
                </b>{' '}
                {tr('dari 16 sudah beres')}
              </div>
              <div
                style={{
                  height: '16px',
                  marginTop: '8px',
                  borderRadius: '5px',
                  background: '#6E3F5C',
                  overflow: 'hidden',
                }}
              >
                <div
                  className="bar"
                  style={{ width: v.pc, height: '100%', background: '#62E6C3', transition: 'width 0.4s' }}
                />
              </div>
            </div>
          )}
        </div>
      </section>
      <section
        style={{
          maxWidth: '1440px',
          margin: '0 auto',
          boxSizing: 'border-box',
          padding: '40px clamp(20px, 5.5vw, 80px)',
          display: 'flex',
          flexDirection: 'column',
          gap: '44px',
        }}
      >
        {n === 0 && (
          <CaraKerja
            judul="Cara pakainya"
            langkah={[
              ['Baca caranya', 'Tekan Lihat caranya. Di situ ada penjelasan apa saja yang harus kamu lakukan.'],
              ['Tulis hasilmu', 'Tekan Tulis jawaban. Tulisanmu tersimpan di sini, jadi nggak perlu buku lain.'],
              ['Centang kalau beres', 'Kamu dapat stempel di paspor, dan poin buat timmu.'],
            ]}
          />
        )}
        {!rencana.masuk && (
          <PerluAkun
            judul="Mau mulai mengisi?"
            isi="Masuk dulu supaya tulisan dan centangmu tersimpan. Kalau cuma mau baca, langsung saja ke bawah."
            asal="/checklist"
          />
        )}
        <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '12px' }}>
          <input
            type="search"
            aria-label={tr('Cari langkah')}
            placeholder={tr('Cari, misalnya paspor')}
            value={v.q}
            onChange={v.onQ}
            style={{
              flex: '1 1 220px',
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
          <div
            className="jajar"
            role="group"
            aria-label={tr('Jenis')}
            style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}
          >
            {v.cats.map((c, i) => (
              <button
                key={i}
                className="btn"
                type="button"
                onClick={c.pick}
                aria-pressed={c.on}
                style={{
                  minHeight: '50px',
                  padding: '0 18px',
                  border: 0,
                  borderRadius: '12px',
                  background: c.bg,
                  color: c.ink,
                  fontWeight: 600,
                }}
              >
                {c.t}
              </button>
            ))}
          </div>
          <select
            aria-label={tr('Tingkat kesulitan')}
            value={v.lv}
            onChange={v.onLv}
            style={{
              minHeight: '50px',
              padding: '0 12px',
              border: '1.5px solid #8F6A82',
              borderRadius: '12px',
              background: '#FFFFFF',
              color: '#2A0B20',
            }}
          >
            <option value="0">{tr('Semua tingkat')}</option>
            <option value="1">{tr('Mudah')}</option>
            <option value="2">{tr('Sedang')}</option>
            <option value="3">{tr('Menantang')}</option>
          </select>
          {rencana.masuk && (
            <label style={{ display: 'flex', alignItems: 'center', gap: '10px', minHeight: '50px', fontWeight: 600 }}>
              <input
                type="checkbox"
                checked={v.sisa}
                onChange={v.onSisa}
                style={{ width: '22px', height: '22px', margin: 0, accentColor: '#0B6E57' }}
              />
              {tr('Yang belum saja')}
            </label>
          )}
        </div>
        {v.fase.map((f, i) => (
          <section key={i} style={{ display: 'flex', flexWrap: 'wrap', gap: '12px 56px' }}>
            <div style={{ flex: '1 1 240px' }}>
              <h2
                style={{
                  margin: 0,
                  fontFamily: "'Bricolage Grotesque', system-ui, sans-serif",
                  fontWeight: 800,
                  letterSpacing: '-0.03em',
                  fontSize: '30px',
                  lineHeight: '1.15',
                }}
              >
                {f.no}. {f.t}
              </h2>
              <p style={{ margin: '6px 0 0', color: '#6B4A60' }}>{f.w}</p>
              {rencana.masuk && <p style={{ margin: '2px 0 0', fontWeight: 700, color: '#0B6E57' }}>{f.c}</p>}
            </div>
            <ul style={{ flex: '999 1 560px', minWidth: '0', margin: 0, padding: 0, listStyle: 'none' }}>
              {f.rows.map((r) => (
                <li
                  key={r.id}
                  className="row langkah"
                  style={{
                    display: 'flex',
                    alignItems: 'flex-start',
                    gap: '16px',
                    padding: '18px 0',
                    borderTop: '1.5px solid #E3CDDB',
                  }}
                >
                  {rencana.masuk && (
                    <input
                      type="checkbox"
                      checked={r.on}
                      onChange={r.tick}
                      aria-label={r.t}
                      style={{ flex: 'none', width: '28px', height: '28px', margin: '1px 0 0', accentColor: '#0B6E57' }}
                    />
                  )}
                  <div style={{ flex: 1, minWidth: '0' }}>
                    <h3
                      style={{ margin: 0, fontSize: '20px', lineHeight: '1.35', color: r.ink, textDecoration: r.deco }}
                    >
                      {r.t}
                    </h3>
                    <p style={{ margin: '2px 0 6px', color: '#553447' }}>{r.why}</p>
                    <div
                      style={{ display: 'flex', flexWrap: 'wrap', gap: '2px 18px', fontSize: '15px', color: '#6B4A60' }}
                    >
                      <span style={{ display: 'flex', alignItems: 'center', gap: '7px', fontWeight: 600, color: r.ki }}>
                        <span
                          aria-hidden="true"
                          style={{ width: '10px', height: '10px', borderRadius: '3px', background: r.kc }}
                        />
                        {r.k}
                      </span>
                      <span>{r.lv}</span>
                      <span>{r.w}</span>
                    </div>
                    {rencana.masuk && r.isi && tulis !== r.id && <p className="kutip">{r.isi}</p>}
                    {rencana.masuk && tulis === r.id && <Catatan id={r.id} fokus />}
                    {rencana.masuk && (
                      <button
                        type="button"
                        className="taut"
                        aria-expanded={tulis === r.id}
                        aria-label={`${tr(tulis === r.id ? 'Tutup' : r.isi ? 'Ubah jawaban' : 'Tulis jawaban')}: ${r.t}`}
                        onClick={() => setTulis(tulis === r.id ? '' : r.id)}
                      >
                        {tr(tulis === r.id ? 'Tutup' : r.isi ? 'Ubah jawaban' : 'Tulis jawaban')}
                      </button>
                    )}
                  </div>
                  <Link
                    className="caranya"
                    to={r.url}
                    aria-label={`${tr('Lihat caranya:')} ${r.t}`}
                    style={{ flex: 'none', minHeight: '44px', display: 'flex', alignItems: 'center', fontWeight: 700 }}
                  >
                    {tr('Lihat caranya')}
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        ))}
        {v.empty && (
          <div style={{ padding: '40px 0' }}>
            <p style={{ margin: '0 0 14px', fontSize: '20px' }}>
              {tr('Nggak ada langkah yang cocok dengan pencarianmu.')}
            </p>
            <button
              className="btn"
              type="button"
              onClick={v.reset}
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
              {tr('Tampilkan semua')}
            </button>
          </div>
        )}
      </section>
    </div>
  );
}
