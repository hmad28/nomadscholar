import '@testing-library/jest-dom/vitest';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { Aplikasi } from './Aplikasi';
import { KOSONG, KUNCI, muatUlang, periksa, pilihFokus, poin, type Rencana } from './rencana';

const tampilkan = async (alamat: string) => {
  muatUlang();
  render(
    <MemoryRouter initialEntries={[alamat]}>
      <Aplikasi />
    </MemoryRouter>,
  );
  await screen.findByRole('heading', { level: 1 });
};
const buka = async (alamat: string, isi: Partial<Rencana> = {}) => {
  localStorage.setItem(KUNCI, JSON.stringify({ ...KOSONG, ...isi }));
  await tampilkan(alamat);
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

  it('memindahkan centang dokumen versi lama ke daftar paspor', () => {
    expect(periksa({ dokNegara: ['JP0', 'JP99', 'XX1'] }).dokumen).toEqual(['form']);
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
  it('mengarahkan tamu dari paspor ke halaman masuk', async () => {
    await buka('/dossier');
    expect(screen.getByRole('heading', { name: 'Bikin akun' })).toBeInTheDocument();
  });

  it('menutup komunitas untuk tamu', async () => {
    await buka('/komunitas');
    expect(screen.getByRole('heading', { name: 'Masuk dulu buat ikut ngobrol' })).toBeInTheDocument();
  });

  it('tetap tampil setelah pindah halaman lewat menu', async () => {
    await buka('/checklist');
    fireEvent.click(screen.getAllByRole('link', { name: 'Tim belajar' })[0]);
    expect(await screen.findByRole('heading', { name: 'Tim belajar' })).toBeInTheDocument();
  });

  it('menyimpan centang checklist dan menampilkannya di paspor', async () => {
    await buka('/checklist', RARA);
    fireEvent.click(screen.getByRole('checkbox', { name: 'Pilih 2 negara tujuan' }));
    cleanup();
    await tampilkan('/dossier');
    expect(screen.getByText('Rara, kelas 11')).toBeInTheDocument();
    expect(screen.getByRole('img', { name: 'Stempel NEGARA' })).toBeInTheDocument();
    expect(screen.getByRole('img', { name: 'Stempel PASPOR, belum didapat' })).toBeInTheDocument();
  });

  it('memberi stempel setelah semua langkah kecil dicentang', async () => {
    await buka('/tracks/paspor', RARA);
    expect(screen.getByRole('button', { name: 'Tandai selesai' })).toBeDisabled();
    screen.getAllByRole('checkbox').forEach((c) => fireEvent.click(c));
    fireEvent.click(screen.getByRole('button', { name: 'Tandai selesai' }));
    expect(screen.getByRole('button', { name: 'Sudah selesai' })).toBeDisabled();
  });

  it('meminta tamu masuk sebelum memilih negara target, lalu mengembalikannya', async () => {
    await buka('/explore?negara=CH');
    expect(screen.queryByRole('button', { name: 'Jadikan negara target' })).toBeNull();
    fireEvent.click(screen.getByRole('link', { name: 'Masuk untuk pilih target' }));
    fireEvent.change(await screen.findByLabelText('Nama panggilan'), { target: { value: 'Rara' } });
    fireEvent.change(screen.getByLabelText('Email'), { target: { value: 'rara@contoh.com' } });
    fireEvent.change(screen.getByLabelText('Kata sandi'), { target: { value: 'rahasia123' } });
    fireEvent.click(screen.getAllByRole('button', { name: 'Bikin akun' }).at(-1) as HTMLElement);
    expect(screen.getByRole('button', { name: 'Swiss' })).toHaveAttribute('aria-pressed', 'true');
    fireEvent.click(screen.getByRole('button', { name: 'Lanjut' }));
    fireEvent.click(screen.getByRole('link', { name: 'Simpan dan lanjut' }));
    expect(await screen.findByText('Swiss sudah jadi targetmu')).toBeInTheDocument();
  });

  it('menolak alamat luar sebagai tujuan setelah masuk', async () => {
    await buka('/masuk?asal=//jahat.example', RARA);
    expect(screen.getByRole('heading', { name: 'Paspor saya' })).toBeInTheDocument();
  });

  it('menyimpan jawaban checklist, dan tamu tidak melihat tombolnya', async () => {
    await buka('/checklist');
    expect(screen.queryAllByRole('checkbox')).toHaveLength(0);
    cleanup();
    await buka('/checklist', RARA);
    fireEvent.click(screen.getByRole('button', { name: 'Tulis jawaban: Bikin paspor' }));
    fireEvent.change(screen.getByRole('textbox'), { target: { value: '12 Januari di Bekasi' } });
    cleanup();
    await tampilkan('/tracks/paspor');
    expect(screen.getByRole('textbox')).toHaveValue('12 Januari di Bekasi');
  });

  it('menghitung biaya hidup, uang saku, dan asrama gratis', async () => {
    await buka('/biaya');
    fireEvent.change(screen.getByLabelText('Negara tujuan'), { target: { value: 'BN' } });
    expect(screen.getByText('Biaya hidup per bulan').nextSibling).toHaveTextContent(/8\.900\.000/);
    fireEvent.click(screen.getByRole('button', { name: /Pakai uang saku/ }));
    expect(screen.getByText(/Cukup, sisa/)).toHaveTextContent(/300\.000/);
    fireEvent.click(screen.getByLabelText('Aku dapat asrama gratis dari beasiswa'));
    expect(screen.getByText(/Cukup, sisa/)).not.toHaveTextContent(/Rp\s?300\.000/);
  });

  it('menambah poin sendiri ke tim yang diikuti', async () => {
    await buka('/squads', { ...RARA, selesai: { negara: '2026-12-24' } });
    fireEvent.click(screen.getAllByRole('button', { name: 'Gabung' })[0]);
    expect(screen.getByText('Rara (kamu)')).toBeInTheDocument();
    expect(screen.getByText('50 poin')).toBeInTheDocument();
  });

  it('menampilkan halaman tidak ada untuk langkah yang salah', async () => {
    await buka('/tracks/ngawur');
    expect(screen.getByRole('heading', { name: 'Halaman ini nggak ada' })).toBeInTheDocument();
  });

  it('mengganti bahasa lewat tombol dan mengingatnya', async () => {
    await buka('/checklist');
    fireEvent.click(screen.getByRole('button', { name: 'Switch to English' }));
    expect(screen.getByRole('heading', { name: 'Preparation checklist' })).toBeInTheDocument();
    expect(document.documentElement.lang).toBe('en');
    cleanup();
    await tampilkan('/squads');
    expect(screen.getByRole('heading', { name: 'Study teams' })).toBeInTheDocument();
  });

  it.each([
    '/',
    '/explore',
    '/biaya',
    '/checklist',
    '/tracks/paspor',
    '/dossier',
    '/komunitas',
    '/squads',
    '/about',
    '/ngawur',
  ])('tidak menyisakan bahasa Indonesia di versi Inggris: %s', async (alamat) => {
    await buka(alamat, { ...RARA, bahasa: 'en', fokus: ['JP', 'HU'], selesai: { negara: '2026-12-24' } });
    expect(document.body.textContent).not.toMatch(/\b(yang|kamu|dari|untuk|dengan|biaya|belum|sudah|juta|negara)\b/i);
  });
});
