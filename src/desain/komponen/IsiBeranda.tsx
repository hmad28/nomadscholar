import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useBahasa } from '../bahasa';
import { IKON } from '../data/ikon';
import { DARI_SMA, SETELAH_S1, sisaHari, TAHAP, TANYA, TENGGAT } from '../data/landing';

const kecil = (kode: string) => `/gambar/ikon/${kode.toLowerCase()}-kecil.webp`;
const bendera = (kode: string) => `/gambar/bendera/${kode.toLowerCase()}.webp`;
const RUTE = 'M34 118 C120 118 200 52 290 52 S460 118 546 118 S716 52 802 52 S960 118 1058 112 S1220 60 1276 6';
const TITIK = [
  [34, 118],
  [290, 52],
  [546, 118],
  [802, 52],
  [1058, 112],
];

function Foto({ kode, sizes }: { kode: string; sizes: string }) {
  return (
    <img
      className="ft"
      loading="lazy"
      src={kecil(kode)}
      srcSet={`${kecil(kode)} 800w, ${kecil(kode).replace('-kecil', '')} 1600w`}
      sizes={sizes}
      alt=""
      style={{ objectPosition: `50% ${IKON[kode].y}%` }}
    />
  );
}

function Centang({ isi }: { isi: boolean }) {
  return (
    <span className={isi ? 'kotak sudah' : 'kotak'} aria-hidden="true">
      {isi && (
        <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2.8">
          <path d="M2.5 8.5l3.5 3.5 7.5-8" />
        </svg>
      )}
    </span>
  );
}

function Fitur() {
  const { tr } = useBahasa();
  return (
    <section className="bw bw-fitur">
      <div className="dalam">
        <div className="kop">
          <h2>{tr('Ada apa saja di sini?')}</h2>
          <p>{tr('Panduannya dipisah per topik, jadi kamu bisa langsung buka yang kamu butuh.')}</p>
        </div>
        <div className="kisi">
          <div className="lift ubin u-bea">
            <Foto kode="JP" sizes="(max-width: 860px) 100vw, 760px" />
            <h3>{tr('Beasiswa')}</h3>
            <p>{tr('Apa saja yang ditanggung, dan siapa yang boleh daftar. Contoh dari Jepang:')}</p>
            <ul className="keping">
              {['Biaya kuliah gratis', 'Uang saku tiap bulan', 'Tiket pergi dan pulang', '1 tahun sekolah bahasa'].map(
                (x) => (
                  <li key={x}>{tr(x)}</li>
                ),
              )}
            </ul>
            <Link className="ke" to="/explore?negara=JP&tab=bea">
              {tr('Lihat beasiswa')}
            </Link>
          </div>
          <div className="lift ubin u-bia">
            <h3>{tr('Biaya hidup')}</h3>
            <p>{tr('Perkiraan uang yang kamu keluarkan tiap bulan di sana. Contoh di Tokyo:')}</p>
            <dl>
              {[
                ['Sewa kamar', 'Rp6,5 juta', '100%', '#FF5A4A'],
                ['Makan', 'Rp4,2 juta', '65%', '#C9B0FF'],
                ['Transport', 'Rp0,7 juta', '11%', '#62E6C3'],
              ].map(([nama, uang, lebar, warna]) => (
                <div key={nama}>
                  <dt>{tr(nama)}</dt>
                  <dd>{tr(uang)}</dd>
                  <span className="bar" aria-hidden="true" style={{ width: lebar, background: warna }} />
                </div>
              ))}
            </dl>
            <Link className="ke" to="/explore?negara=JP&tab=bia">
              {tr('Hitung biaya hidup')}
            </Link>
          </div>
          <div className="lift ubin u-cek">
            <h3>{tr('Checklist')}</h3>
            <p>{tr('16 hal yang perlu kamu siapkan, urut dari sekarang sampai berangkat.')}</p>
            <ul className="kertas">
              {['Pilih 2 negara tujuan', 'Cek syarat umur dan nilai', 'Bikin paspor', 'Tulis esai motivasi'].map(
                (x, i) => (
                  <li key={x}>
                    <Centang isi={i < 2} />
                    {tr(x)}
                  </li>
                ),
              )}
            </ul>
            <Link className="ke" to="/checklist">
              {tr('Buka checklist')}
            </Link>
          </div>
          <div className="lift ubin u-kam">
            <h3>{tr('Kampus')}</h3>
            <p>{tr('Foto dan daftar kampus yang bisa kamu pilih di tiap negara. Contoh dari Jepang:')}</p>
            <div className="album">
              {['Tokyo', 'Kyoto', 'Osaka', 'Tohoku'].map((kota, i) => (
                <figure key={kota}>
                  <div
                    role="img"
                    aria-label={tr(`Foto Univ. ${kota}`)}
                    style={{ backgroundPosition: `${(i * 100) / 3}% 0%` }}
                  />
                  <figcaption>{tr(`Univ. ${kota}`)}</figcaption>
                </figure>
              ))}
            </div>
            <Link className="ke" to="/explore?negara=JP&tab=kam">
              {tr('Lihat kampus')}
            </Link>
            <small>
              {tr(
                'Foto: Kakidai, CC BY-SA 4.0; Soraie8288, CC BY-SA 4.0; ignis, CC BY-SA 3.0; 掬茶, CC BY-SA 4.0. Lewat Wikimedia Commons.',
              )}
            </small>
          </div>
        </div>
      </div>
    </section>
  );
}

function Tiket() {
  const { tr } = useBahasa();
  const [kini] = useState(() => new Date());
  const sisa = (tanggal: string) => {
    const n = sisaHari(tanggal, kini);
    if (n < 0) return tr('Sudah lewat');
    return n === 0 ? tr('Terakhir hari ini') : tr('{n} hari lagi', { n });
  };
  return (
    <section className="bw bw-tiket">
      <div className="dalam">
        <div className="kop">
          <h2>{tr('Pendaftaran yang sudah dekat')}</h2>
          <p>{tr('Diurutkan dari yang paling cepat tutup. Cek lagi situs resminya sebelum daftar.')}</p>
        </div>
        <ol className="kisi">
          {TENGGAT.map((t) => (
            <li key={t.kode}>
              <Link className="tiket" to={`/explore?negara=${t.kode}`}>
                <span className="gbr">
                  <Foto kode={t.kode} sizes="(max-width: 640px) 100vw, 420px" />
                  <b className="sisa">{sisa(t.tanggal)}</b>
                  <span className="asal">
                    <img className="fl" loading="lazy" src={bendera(t.kode)} alt="" />
                    {tr(t.nama)}
                  </span>
                </span>
                <span className="sobek">
                  <b>{tr(t.tulisan)}</b>
                  <span>{tr(t.isi)}</span>
                </span>
              </Link>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function Rute() {
  const { tr } = useBahasa();
  const [tenang] = useState(() => window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? true);
  return (
    <section className="bw bw-rute">
      <div className="dalam">
        <div className="kop">
          <h2>{tr('Persiapannya, urut dari sekarang')}</h2>
          <p>{tr('Lima tahap dari pilih negara sampai naik pesawat. Kerjakan satu per satu.')}</p>
        </div>
        <div>
          <svg className="jalur" viewBox="0 0 1280 160" aria-hidden="true">
            <path d={RUTE} className="garis" />
            {TITIK.map(([x, y], i) => (
              <g key={x}>
                <circle cx={x} cy={y} r="30" fill={i ? '#3A0F2D' : '#FF5A4A'} />
                <text x={x} y={y + 11} textAnchor="middle" fill={i ? '#FFFFFF' : '#2A0B20'}>
                  {i + 1}
                </text>
              </g>
            ))}
            {!tenang && (
              <g className="pesawat">
                <path d="M26 0C26-3 21-4 16-4H7L-4-21h-6l5 17h-10l-6-7h-5l3 11-3 11h5l6-7h10l-5 17h6L7 4h9c5 0 10-1 10-4z" />
                <animateMotion dur="15s" repeatCount="indefinite" rotate="auto" path={RUTE} />
              </g>
            )}
          </svg>
          <ol className="tahap">
            {TAHAP.map((t, i) => (
              <li key={t.judul}>
                <span className="no" aria-hidden="true">
                  {i + 1}
                </span>
                <h3>{tr(t.judul)}</h3>
                <b>{tr(t.kapan)}</b>
                <p>{tr(t.isi)}</p>
              </li>
            ))}
          </ol>
        </div>
        <Link className="btn gelap" to="/checklist">
          {tr('Mulai checklist')}
        </Link>
      </div>
    </section>
  );
}

function Galeri() {
  const { tr } = useBahasa();
  const [buka, setBuka] = useState('JP');
  return (
    <section className="bw bw-galeri">
      <div className="dalam">
        <div className="kop">
          <h2>{tr('Pilih negara tujuanmu')}</h2>
          <p>{tr('Tiga belas negara bisa dikejar langsung dari SMA, SMK, atau MA.')}</p>
        </div>
        <div className="lajur">
          {DARI_SMA.map((n) => (
            <Link
              key={n.kode}
              className={buka === n.kode ? 'bilah buka' : 'bilah'}
              to={`/explore?negara=${n.kode}`}
              onMouseEnter={() => setBuka(n.kode)}
              onFocus={() => setBuka(n.kode)}
            >
              <Foto kode={n.kode} sizes="480px" />
              <img className="bd" loading="lazy" src={bendera(n.kode)} alt="" />
              <span className="nama">{tr(n.nama)}</span>
              <span className="ket">
                <b>{tr(n.beasiswa)}</b>
                {tr(IKON[n.kode].nama)}
              </span>
            </Link>
          ))}
        </div>
        <div className="nanti">
          <p>
            <b>{tr('Buat nanti, setelah lulus S1.')}</b>
            {tr('Beasiswa penuh di empat negara ini untuk S2 ke atas.')}
          </p>
          <div className="empat">
            {SETELAH_S1.map((n) => (
              <Link key={n.kode} className="petak" to={`/explore?negara=${n.kode}`}>
                <Foto kode={n.kode} sizes="(max-width: 860px) 50vw, 240px" />
                <img className="bd" loading="lazy" src={bendera(n.kode)} alt="" />
                <span className="nama">{tr(n.nama)}</span>
                <span className="ket">{tr(n.beasiswa)}</span>
              </Link>
            ))}
          </div>
        </div>
        <details className="sumber">
          <summary>{tr('Sumber semua foto negara')}</summary>
          <ul>
            {[...DARI_SMA, ...SETELAH_S1].map(({ kode }) => (
              <li key={kode}>
                <a href={IKON[kode].sumber} target="_blank" rel="noreferrer">
                  {tr(IKON[kode].nama)}
                </a>
                : {IKON[kode].kredit}
              </li>
            ))}
          </ul>
        </details>
      </div>
    </section>
  );
}

function Tanya() {
  const { tr } = useBahasa();
  return (
    <section className="bw bw-tanya">
      <div className="dalam">
        <div className="kop">
          <h2>{tr('Yang sering ditanyain')}</h2>
          <p>{tr('Belum ketemu jawabannya? Buka utas di komunitas.')}</p>
          <Link className="btn gelap" to="/komunitas">
            {tr('Buka komunitas')}
          </Link>
        </div>
        <div className="daftar">
          {TANYA.map((t, i) => (
            <details key={t.tanya} open={i === 0}>
              <summary>
                {tr(t.tanya)}
                <span className="tambah" aria-hidden="true" />
              </summary>
              <p>{tr(t.jawab)}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

/** Bagian bawah beranda, setelah globe. Tiap bagian punya bentuk sendiri. */
export function IsiBeranda() {
  return (
    <>
      <Fitur />
      <Tiket />
      <Rute />
      <Galeri />
      <Tanya />
    </>
  );
}
