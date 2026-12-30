import { useEffect } from 'react';
import { api, ApiError, type ApiUser, type Grade } from '../api/client';
import { KOSONG, KUNCI, periksa, ubah, useRencana, type Rencana } from './rencana';

const KELAS_SERVER: Grade[] = ['10', '11', '12', 'lulus'];
const TUNDA = 'nomadscholar_belum_terkirim';
const arsip = (pengguna: string) => `${KUNCI}:${pengguna}`;

export interface Hasil {
  /** Kosong berarti berhasil. */
  salah?: string;
  /** Nama pengguna sudah dipakai orang lain. */
  dipakai?: boolean;
  /** Server tidak bisa dihubungi, jadi akunnya baru tersimpan di browser ini. */
  lokal?: boolean;
}

/** Server mati, belum tersambung ke database, atau tidak ada sama sekali (npm run dev). */
const serverMati = (e: unknown) => !(e instanceof ApiError) || e.status === 0 || e.status === 404 || e.status >= 500;
const pesan = (e: unknown) => (e instanceof Error ? e.message : 'Ada masalah. Coba lagi.');

function simpan(kunci: string, isi: string | null) {
  try {
    if (isi === null) localStorage.removeItem(kunci);
    else localStorage.setItem(kunci, isi);
  } catch {
    // Penyimpanan dimatikan: akun tetap jalan sampai tab ditutup.
  }
}
function ambil(kunci: string): string | null {
  try {
    return localStorage.getItem(kunci);
  } catch {
    return null;
  }
}

/** Isian orang lain di browser yang sama disimpan terpisah, lalu dikembalikan saat pemiliknya masuk lagi. */
function isianUntuk(x: Rencana, pengguna: string): Rencana {
  // Tamu dan akun versi lama (belum punya nama pengguna) membawa isiannya ke akun ini.
  if (!x.akun?.pengguna || x.akun.pengguna === pengguna) return x;
  simpan(arsip(x.akun.pengguna), JSON.stringify({ ...x, masuk: false }));
  try {
    const lama = periksa(JSON.parse(ambil(arsip(pengguna)) ?? 'null'));
    return { ...(lama.akun?.pengguna === pengguna ? lama : KOSONG), bahasa: x.bahasa };
  } catch {
    return { ...KOSONG, bahasa: x.bahasa };
  }
}

const dariServer = (u: ApiUser) => ({
  akun: {
    nama: u.displayName,
    pengguna: u.username,
    kelas: Math.max(0, u.grade ? KELAS_SERVER.indexOf(u.grade) : 2),
    server: true,
  },
  fokus: u.focusCountries,
  dokumen: u.ownedDocuments,
});

export async function daftarAkun(pengguna: string, nama: string, sandi: string): Promise<Hasil> {
  const pasang = (server: boolean) =>
    ubah((x) => ({
      ...isianUntuk(x, pengguna),
      akun: { nama, pengguna, kelas: x.akun?.kelas ?? 2, server },
      masuk: true,
    }));
  try {
    await api.register({ username: pengguna, displayName: nama, password: sandi });
    simpan(TUNDA, '1'); // Isian yang dibuat sebelum punya akun ikut dikirim.
    pasang(true);
    return {};
  } catch (e) {
    if (!serverMati(e)) return { salah: pesan(e), dipakai: e instanceof ApiError && e.status === 409 };
    pasang(false);
    return { lokal: true };
  }
}

export async function masukAkun(pengguna: string, sandi: string, x: Rencana): Promise<Hasil> {
  try {
    const { user } = await api.login({ username: pengguna, password: sandi });
    simpan(TUNDA, null);
    ubah((lama) => ({ ...isianUntuk(lama, pengguna), ...dariServer(user), masuk: true }));
    return {};
  } catch (e) {
    const milikBrowserIni = x.akun?.pengguna === pengguna && !x.akun.server;
    if (milikBrowserIni && x.akun && e instanceof ApiError && e.status === 401) {
      // Akunnya dibuat waktu server mati. Sekarang server hidup, jadi didaftarkan sekalian.
      const hasil = await daftarAkun(pengguna, x.akun.nama, sandi);
      return hasil.dipakai ? { salah: 'Nama pengguna atau kata sandi salah.' } : hasil;
    }
    if (milikBrowserIni && serverMati(e)) {
      ubah(() => ({ masuk: true }));
      return { lokal: true };
    }
    if (serverMati(e)) return { salah: 'Server lagi nggak bisa dihubungi. Coba lagi sebentar, ya.' };
    return { salah: pesan(e) };
  }
}

export function keluarAkun(server: boolean): void {
  ubah(() => ({ masuk: false }));
  if (server) void api.logout().catch(() => undefined);
}

const kiriman = (r: Rencana) =>
  JSON.stringify({ grade: KELAS_SERVER[r.akun?.kelas ?? 2], focusCountries: r.fokus, ownedDocuments: r.dokumen });

/** Menjaga kelas, negara target, dan dokumen tetap sama di semua perangkat. Dipasang sekali di Aplikasi. */
export function useSinkronAkun(): void {
  const r = useRencana();
  const pemilik = r.masuk && r.akun?.server ? r.akun.pengguna : '';
  const isi = kiriman(r);

  useEffect(() => {
    if (!pemilik || ambil(TUNDA)) return;
    let batal = false;
    const awal = isi;
    api
      .me()
      .then(({ user }) => {
        // Kalau orangnya keburu mengubah sesuatu, isian barunya yang dipakai.
        if (batal || user.username !== pemilik) return;
        ubah((x) => (kiriman(x) === awal ? dariServer(user) : {}));
      })
      .catch((e: unknown) => {
        if (!batal && e instanceof ApiError && e.status === 401) ubah(() => ({ masuk: false }));
      });
    return () => {
      batal = true;
    };
    // Cukup sekali tiap akun masuk atau halaman dimuat ulang.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pemilik]);

  useEffect(() => {
    if (!pemilik) return;
    if (terakhir.pemilik !== pemilik) {
      terakhir = { pemilik, isi };
      if (!ambil(TUNDA)) return;
    } else if (terakhir.isi === isi && !ambil(TUNDA)) return;
    simpan(TUNDA, '1');
    const id = window.setTimeout(() => {
      terakhir = { pemilik, isi };
      api
        .updateMe(JSON.parse(isi) as Parameters<typeof api.updateMe>[0])
        .then(() => terakhir.isi === isi && simpan(TUNDA, null))
        .catch(() => undefined); // Tandanya tetap ada, jadi dikirim lagi saat halaman dibuka berikutnya.
    }, 700);
    return () => window.clearTimeout(id);
  }, [pemilik, isi]);
}
let terakhir = { pemilik: '', isi: '' };
