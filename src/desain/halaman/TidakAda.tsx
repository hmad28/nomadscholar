import { Link } from 'react-router-dom';
import { LEBAR } from '../komponen/gayaTulisan';
import { Halaman } from '../komponen/Halaman';

export function TidakAda() {
  return (
    <Halaman judul="Halaman ini nggak ada" ket="Mungkin alamatnya salah ketik, atau halamannya sudah dipindah.">
      <section>
        <div style={LEBAR}>
          <Link
            className="btn cta"
            to="/"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              minHeight: '54px',
              padding: '0 28px',
              borderRadius: '12px',
              background: '#FF5A4A',
              color: '#2A0B20',
              fontWeight: 700,
              textDecoration: 'none',
            }}
          >
            Kembali ke beranda
          </Link>
        </div>
      </section>
    </Halaman>
  );
}
