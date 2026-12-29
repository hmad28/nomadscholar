import '@testing-library/jest-dom/vitest';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { Aplikasi } from './Aplikasi';
import { KOSONG, KUNCI, muatUlang, periksa, pilihFokus, poin, type Rencana } from './rencana';

const tampilkan = (alamat: string) => {
  muatUlang();
  render(
    <MemoryRouter initialEntries={[alamat]}>
      <Aplikasi />
    </MemoryRouter>,
  );
};
const buka = (alamat: string, isi: Partial<Rencana> = {}) => {
  localStorage.setItem(KUNCI, JSON.stringify({ ...KOSONG, ...isi }));
  tampilkan(alamat);
};
const RARA = { akun: { nama: 'Rara', email: 'rara@contoh.com', kelas: 1 }, masuk: true };

beforeEach(() => {
  // Browser baru mengembalikan Promise dari scrollTo, jadi tiruannya juga begitu.
  window.scrollTo = vi.fn(() => Promise.resolve()) as unknown as typeof window.scrollTo;
});
afterEach(cleanup);

describe('Isian pengguna', () => {
  it('mengabaikan data rusak dari localStorage', () => {
    expect(periksa('ngawur')).toEqual(KOSONG);
    const r = periksa({
      masuk: true,
      fokus: ['JP', 'XX', 'JP', 'TR', 'HU', 'BN'],
      selesai: { negara: 'bukan tanggal' },
      tim: 99,
    });
    expect(r).toMatchObject({ masuk: false, fokus: ['JP', 'TR', 'HU'], selesai: {}, tim: null });
  });

  it('membatasi negara fokus sampai tiga', () => {
    expect(pilihFokus(['JP', 'TR', 'HU'], 'BN')).toEqual(['JP', 'TR', 'HU']);
    expect(pilihFokus(['JP', 'TR', 'HU'], 'TR')).toEqual(['JP', 'HU']);
  });

  it('menghitung poin dari langkah yang selesai', () => {
    expect(poin({ ...KOSONG, selesai: { negara: '2026-12-24', rapor: '2026-12-25' } })).toBe(200);
  });
});

describe('Halaman', () => {
  it('mengarahkan tamu dari paspor ke halaman masuk', () => {
    buka('/dossier');
    expect(screen.getByRole('heading', { name: 'Bikin akun' })).toBeInTheDocument();
  });

  it('menutup komunitas untuk tamu', () => {
    buka('/komunitas');
    expect(screen.getByRole('heading', { name: 'Masuk dulu buat ikut ngobrol' })).toBeInTheDocument();
  });

  it('tetap tampil setelah pindah halaman lewat menu', () => {
    buka('/checklist');
    fireEvent.click(screen.getByRole('link', { name: 'Tim belajar' }));
    expect(screen.getByRole('heading', { name: 'Tim belajar' })).toBeInTheDocument();
  });

  it('menyimpan centang checklist dan menampilkannya di paspor', () => {
    buka('/checklist', RARA);
    fireEvent.click(screen.getByRole('checkbox', { name: 'Pilih 2 negara tujuan' }));
    cleanup();
    tampilkan('/dossier');
    expect(screen.getByText('Rara, kelas 11')).toBeInTheDocument();
    expect(screen.getByRole('img', { name: 'Stempel NEGARA' })).toBeInTheDocument();
    expect(screen.getByRole('img', { name: 'Stempel PASPOR, belum didapat' })).toBeInTheDocument();
  });

  it('memberi stempel setelah semua langkah kecil dicentang', () => {
    buka('/tracks/paspor');
    expect(screen.getByRole('button', { name: 'Tandai selesai' })).toBeDisabled();
    screen.getAllByRole('checkbox').forEach((c) => fireEvent.click(c));
    fireEvent.click(screen.getByRole('button', { name: 'Tandai selesai' }));
    expect(screen.getByRole('button', { name: 'Sudah selesai' })).toBeDisabled();
  });

  it('menampilkan halaman tidak ada untuk langkah yang salah', () => {
    buka('/tracks/ngawur');
    expect(screen.getByRole('heading', { name: 'Halaman ini nggak ada' })).toBeInTheDocument();
  });

  it('mengganti bahasa lewat tombol dan mengingatnya', () => {
    buka('/checklist');
    fireEvent.click(screen.getByRole('button', { name: 'Switch to English' }));
    expect(screen.getByRole('heading', { name: 'Preparation checklist' })).toBeInTheDocument();
    expect(document.documentElement.lang).toBe('en');
    cleanup();
    tampilkan('/squads');
    expect(screen.getByRole('heading', { name: 'Study teams' })).toBeInTheDocument();
  });

  it.each(['/', '/explore', '/checklist', '/tracks/paspor', '/dossier', '/komunitas', '/squads', '/about', '/ngawur'])(
    'tidak menyisakan bahasa Indonesia di versi Inggris: %s',
    (alamat) => {
      buka(alamat, { ...RARA, bahasa: 'en', fokus: ['JP', 'HU'], selesai: { negara: '2026-12-24' } });
      expect(document.body.textContent).not.toMatch(/\b(yang|kamu|dari|untuk|dengan|biaya|belum|sudah|juta|negara)\b/i);
    },
  );
});
