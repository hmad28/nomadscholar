import type { CSSProperties } from 'react';
import { Link } from 'react-router-dom';
import { useBahasa } from '../bahasa';
import { JUDUL, LEBAR } from '../komponen/gayaTulisan';
import { Halaman } from '../komponen/Halaman';

const H2: CSSProperties = { ...JUDUL, fontSize: 'clamp(28px, 3.1vw, 44px)', lineHeight: 1.1 };
const KISI: CSSProperties = {
  display: 'grid',
  gridTemplateColumns: 'repeat(auto-fit, minmax(min(260px, 100%), 1fr))',
  gap: '36px',
  marginTop: '32px',
};
const KOLOM: CSSProperties = { borderTop: '4px solid #2A0B20', paddingTop: '18px' };

const MASALAH = [
  [
    'Bingung mulai dari mana',
    'Info beasiswa tersebar di banyak situs. Di sini dikumpulkan per negara dan dipisah per topik.',
  ],
  ['Bahasa dan budaya terasa asing', 'Tiap negara punya ucapan sehari-hari dan satu situasi buat latihan.'],
  ['Usaha kecil nggak kelihatan', 'Setiap langkah yang selesai jadi stempel di paspormu dan poin buat timmu.'],
];
const FITUR = [
  ['Pilih negara', 'Beasiswa, kampus, biaya hidup, syarat, dan cara daftar', '/explore', 'Negara'],
  ['Hitung biaya', 'Perkiraan biaya hidup, cukup atau kurang', '/biaya', 'Kalkulator'],
  ['Kerjakan persiapan', '16 langkah, urut dari sekarang sampai berangkat', '/checklist', 'Checklist'],
  ['Simpan perkembangan', 'Negara target, dokumen, dan stempel', '/dossier', 'Paspor saya'],
  ['Ngobrol', 'Tanya jawab dan berbagi pengalaman', '/komunitas', 'Komunitas'],
  ['Kerja bareng', 'Kumpulkan poin bersama teman', '/squads', 'Tim belajar'],
];
const TIM = [
  ['Malik Ibrahim', 'Fondasi dan tampilan aplikasi'],
  ['Shilah', 'Konten, bahasa, dan cerita'],
  ['Alghifary', 'Data pengguna dan pengujian'],
];

export function Tentang() {
  const { tr, trs } = useBahasa();
  return (
    <Halaman
      judul={tr('Tentang kami')}
      ket={tr(
        'Young Explorers Network membantu pelajar Indonesia menyiapkan kuliah di luar negeri, dari memilih negara sampai naik pesawat.',
      )}
    >
      <section>
        <div style={LEBAR}>
          <h2 style={H2}>{tr('Masalah yang mau kami bantu')}</h2>
          <div style={KISI}>
            {trs(MASALAH).map(([judul, isi]) => (
              <div key={judul} className="lift" style={KOLOM}>
                <h3 style={{ ...JUDUL, fontSize: '25px', lineHeight: 1.2 }}>{judul}</h3>
                <p style={{ margin: '10px 0 0', color: '#553447' }}>{isi}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section style={{ background: '#E9DEFF' }}>
        <div style={LEBAR}>
          <h2 style={H2}>{tr('Yang bisa kamu lakukan di sini')}</h2>
          <ul style={{ margin: '28px 0 0', padding: 0, listStyle: 'none' }}>
            {trs(FITUR).map(([judul, isi, ke, nama]) => (
              <li
                key={ke}
                className="row"
                style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  alignItems: 'center',
                  gap: '4px 28px',
                  padding: '16px 0',
                  borderTop: '1.5px solid #C4B0EE',
                }}
              >
                <b style={{ flex: '0 1 240px', fontSize: '19px' }}>{judul}</b>
                <span style={{ flex: '1 1 300px' }}>{isi}</span>
                <Link
                  to={ke}
                  style={{
                    minHeight: '44px',
                    display: 'flex',
                    alignItems: 'center',
                    fontWeight: 700,
                    color: '#43209F',
                  }}
                >
                  {tr('Buka {halaman}', { halaman: nama })}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <section>
        <div style={LEBAR}>
          <h2 style={H2}>{tr('Datamu disimpan di mana?')}</h2>
          <p style={{ maxWidth: '720px', margin: '14px 0 0', fontSize: '18px' }}>
            {tr(
              'Nama, kelas, negara target, dan daftar dokumenmu disimpan di server kami, jadi bisa dibuka dari perangkat lain. Kata sandimu diacak dulu sebelum disimpan. Centang checklist, catatan, dan tulisanmu di komunitas baru tersimpan di browser yang kamu pakai.',
            )}
          </p>
        </div>
      </section>
      <section style={{ background: '#C8F7E9' }}>
        <div style={LEBAR}>
          <h2 style={H2}>{tr('Yang bikin NomadScholar')}</h2>
          <div style={{ ...KISI, gridTemplateColumns: 'repeat(auto-fit, minmax(min(200px, 100%), 1fr))' }}>
            {trs(TIM).map(([nama, peran]) => (
              <div key={nama} style={KOLOM}>
                <b style={{ fontSize: '20px' }}>{nama}</b>
                <p style={{ margin: '4px 0 0', color: '#0A4A3B' }}>{peran}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </Halaman>
  );
}
