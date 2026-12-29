import type { ReactNode } from 'react';
import { JUDUL, LEBAR } from './gayaTulisan';
import { Nav, type NamaHalaman } from './Nav';

/** Kerangka halaman tulisan: navigasi, kepala, lalu isi. */
export function Halaman({
  judul,
  ket,
  aktif = '',
  children,
}: {
  judul: string;
  ket: string;
  aktif?: NamaHalaman;
  children: ReactNode;
}) {
  return (
    <div
      style={{
        background: '#FDF6FA',
        color: '#2A0B20',
        fontFamily: "'Figtree', system-ui, sans-serif",
        fontSize: '17px',
        lineHeight: 1.55,
        minHeight: '100vh',
      }}
    >
      <div style={{ position: 'sticky', top: 0, zIndex: 5 }}>
        <Nav active={aktif} />
      </div>
      <section className="kepala" style={{ background: '#3A0F2D', color: '#FFFFFF' }}>
        <div
          style={{
            ...LEBAR,
            padding: '48px clamp(20px, 5.5vw, 80px)',
            minHeight: '232px',
            display: 'flex',
            alignItems: 'center',
          }}
        >
          <div style={{ maxWidth: '760px' }}>
            <h1 style={{ ...JUDUL, fontSize: 'clamp(38px, 4.8vw, 66px)', lineHeight: 1.05 }}>{judul}</h1>
            <p style={{ margin: '12px 0 0', maxWidth: '620px', fontSize: '20px', color: '#F7E4EE' }}>{ket}</p>
          </div>
        </div>
      </section>
      {children}
    </div>
  );
}
