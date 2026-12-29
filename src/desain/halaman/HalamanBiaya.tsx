import { Link } from 'react-router-dom';
import { useBahasa } from '../bahasa';
import { LEBAR } from '../komponen/gayaTulisan';
import { Halaman } from '../komponen/Halaman';
import { Kalkulator } from '../komponen/Kalkulator';

export function HalamanBiaya() {
  const { tr } = useBahasa();
  return (
    <Halaman
      aktif="biaya"
      judul={tr('Kalkulator biaya hidup')}
      ket={tr('Hitung kebutuhanmu di sana, lalu lihat uang bulananmu cukup atau kurang.')}
    >
      <section style={{ ...LEBAR, padding: '48px clamp(20px, 5.5vw, 80px) 64px' }}>
        <Kalkulator />
        <p style={{ margin: '28px 0 0', maxWidth: '720px', color: '#553447' }}>
          {tr('Rusia dan Kolombia belum ada di sini karena data biaya sebulannya belum lengkap.')}{' '}
          <Link to="/explore?tab=bia">{tr('Lihat biaya tiap negara')}</Link>
        </p>
      </section>
    </Halaman>
  );
}
