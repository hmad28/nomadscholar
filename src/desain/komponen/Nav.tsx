import { Link } from 'react-router-dom';
import { useState } from 'react';
import { ubah, useRencana } from '../rencana';
import { useBahasa } from '../bahasa';

export type NamaHalaman = '' | 'beranda' | 'negara' | 'biaya' | 'checklist' | 'komunitas' | 'tim' | 'paspor';

export function Nav({ active, clear = false }: { active: NamaHalaman; clear?: boolean }) {
  const { tr, bahasa } = useBahasa();
  const [open, setOpen] = useState(false);
  const { masuk, akun } = useRencana();
  const kini = (h: NamaHalaman) => (active === h ? ('page' as const) : undefined);
  const paspor = active === 'paspor';
  const v = {
    c: {
      negara: kini('negara'),
      biaya: kini('biaya'),
      checklist: kini('checklist'),
      komunitas: kini('komunitas'),
      tim: kini('tim'),
      paspor: kini('paspor'),
    },
    open,
    toggle: () => setOpen(!open),
    nl: open ? 'nl buka' : 'nl',
    ikon: open ? 'M6 6l12 12M18 6L6 18' : 'M4 7h16M4 12h16M4 17h16',
    bg: clear && !open ? 'rgba(27,8,20,0)' : '#1B0814',
    masuk,
    tamu: !masuk,
    huruf: (akun?.nama[0] ?? '').toUpperCase(),
    lain: bahasa === 'id' ? 'English' : 'Bahasa Indonesia',
    lainLabel: bahasa === 'id' ? 'Switch to English' : 'Ganti ke Bahasa Indonesia',
    ganti: () => ubah(() => ({ bahasa: bahasa === 'id' ? 'en' : 'id' })),
    opId: bahasa === 'id' ? 1 : 0.55,
    opEn: bahasa === 'en' ? 1 : 0.55,
    akunBg: paspor ? '#FFFFFF' : '#3A0F2D',
    akunInk: paspor ? '#2A0B20' : '#FFFFFF',
  };
  return (
    <header
      style={{ background: v.bg, transition: 'background 0.35s', fontFamily: "'Figtree', system-ui, sans-serif" }}
    >
      <div
        style={{
          maxWidth: '1440px',
          margin: '0 auto',
          boxSizing: 'border-box',
          padding: '0 clamp(20px, 5.5vw, 80px)',
          minHeight: '72px',
          display: 'flex',
          alignItems: 'center',
          gap: '12px clamp(10px, 1.7vw, 24px)',
          fontSize: '16px',
          position: 'relative',
        }}
      >
        <Link
          className="logo"
          to="/"
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '10px',
            marginRight: 'auto',
            minHeight: '44px',
            color: '#FFFFFF',
            textDecoration: 'none',
            fontWeight: 700,
            fontSize: '20px',
          }}
        >
          <svg
            aria-hidden="true"
            width="26"
            height="26"
            viewBox="0 0 34 34"
            fill="none"
            stroke="#FF5A4A"
            strokeWidth="3"
          >
            <circle cx="17" cy="17" r="15" />
            <path d="M2 17h30M17 2c5 5 8 10 8 15s-3 10-8 15c-5-5-8-10-8-15s3-10 8-15z" />
          </svg>
          NomadScholar
        </Link>
        <nav aria-label={tr('Utama')} className={v.nl}>
          <Link className="tautan" to="/explore" aria-current={v.c.negara}>
            {tr('Negara')}
          </Link>
          <Link className="tautan" to="/biaya" aria-current={v.c.biaya}>
            {tr('Kalkulator')}
          </Link>
          <Link className="tautan" to="/checklist" aria-current={v.c.checklist}>
            {tr('Checklist')}
          </Link>
          <Link className="tautan" to="/komunitas" aria-current={v.c.komunitas}>
            {tr('Komunitas')}
          </Link>
          <Link className="tautan" to="/squads" aria-current={v.c.tim}>
            {tr('Tim belajar')}
          </Link>
          <button type="button" className="bhsm" onClick={v.ganti}>
            {v.lain}
          </button>
        </nav>
        {v.masuk && (
          <Link
            className="akun btn"
            to="/dossier"
            aria-current={v.c.paspor}
            aria-label={tr('Paspor saya')}
            style={{
              boxSizing: 'border-box',
              width: '164px',
              minHeight: '46px',
              padding: '0 12px 0 7px',
              display: 'flex',
              alignItems: 'center',
              gap: '9px',
              borderRadius: '12px',
              background: v.akunBg,
              color: v.akunInk,
              textDecoration: 'none',
              fontWeight: 700,
              whiteSpace: 'nowrap',
            }}
          >
            <span
              aria-hidden="true"
              style={{
                width: '32px',
                height: '32px',
                borderRadius: '9px',
                display: 'grid',
                placeItems: 'center',
                background: '#C9B0FF',
                color: '#2A0B20',
              }}
            >
              {v.huruf}
            </span>
            <span className="tk">{tr('Paspor saya')}</span>
          </Link>
        )}
        {v.tamu && (
          <Link
            className="msk btn cta"
            to="/masuk"
            style={{
              boxSizing: 'border-box',
              width: '164px',
              minHeight: '46px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              borderRadius: '12px',
              background: '#FF5A4A',
              color: '#2A0B20',
              textDecoration: 'none',
              fontWeight: 700,
            }}
          >
            {tr('Masuk')}
          </Link>
        )}
        <button
          type="button"
          className="bhs btn"
          aria-label={v.lainLabel}
          onClick={v.ganti}
          style={{
            minHeight: '46px',
            padding: '0 14px',
            border: '1.5px solid #A97E99',
            borderRadius: '12px',
            background: '#1B0814',
            color: '#FFFFFF',
            fontWeight: 600,
            fontSize: '14px',
            whiteSpace: 'nowrap',
          }}
        >
          <span style={{ opacity: v.opId }}>{tr('ID')}</span> | <span style={{ opacity: v.opEn }}>{tr('EN')}</span>
        </button>
        <button
          type="button"
          className="mnu btn"
          onClick={v.toggle}
          aria-expanded={v.open}
          aria-label={tr('Menu')}
          style={{
            width: '46px',
            minHeight: '46px',
            padding: 0,
            border: 0,
            borderRadius: '12px',
            background: '#3A0F2D',
            color: '#FFFFFF',
            placeItems: 'center',
          }}
        >
          <svg
            aria-hidden="true"
            width="22"
            height="22"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.4"
            strokeLinecap="round"
          >
            <path d={v.ikon} />
          </svg>
        </button>
      </div>
    </header>
  );
}
