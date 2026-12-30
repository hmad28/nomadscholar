import { useSyncExternalStore } from 'react';
import { DOKUMEN, KELAS, MAKS_FOKUS, NEGARA_FOKUS } from './data/fokus';
import { LANGKAH } from './data/langkah';

export type Bahasa = 'id' | 'en';

/** Semua isian pengguna, disimpan di browser ini. Kelas, negara target, dan dokumen juga dikirim ke server (akun.ts). */
export interface Rencana {
  bahasa: Bahasa;
  /** `server` false berarti akunnya cuma ada di browser ini. */
  akun: { nama: string; pengguna: string; kelas: number; server: boolean } | null;
  masuk: boolean;
  fokus: string[];
  dokumen: string[];
  /** Kode langkah dan tanggal selesainya. */
  selesai: Record<string, string>;
  /** Centang kecil di dalam tiap langkah, contoh kunci: "paspor0". */
  centang: string[];
  /** Tulisan pengguna di tiap langkah checklist, kuncinya id langkah. */
  catatan: Record<string, string>;
  tim: number | null;
  utas: { id: number; j: string; i: string; c: string; t: string; pada: string }[];
  balasan: { utas: number; i: string; pada: string }[];
  bantu: string[];
  lapor: number[];
}

export const MAKS_CATATAN = 3000;
export const KUNCI = 'nomadscholar_rencana_v1';

export const KOSONG: Rencana = {
  bahasa: 'id',
  akun: null,
  masuk: false,
  fokus: [],
  dokumen: [],
  selesai: {},
  centang: [],
  catatan: {},
  tim: null,
  utas: [],
  balasan: [],
  bantu: [],
  lapor: [],
};

const objek = (x: unknown): x is Record<string, unknown> => typeof x === 'object' && x !== null && !Array.isArray(x);
const teks = (x: unknown, maks: number) => (typeof x === 'string' ? x.slice(0, maks) : '');
const daftar = (x: unknown) => (Array.isArray(x) ? (x as unknown[]) : []);
const daftarTeks = (x: unknown) => [...new Set(daftar(x).filter((y): y is string => typeof y === 'string'))];
const tanggal = (x: unknown): x is string => typeof x === 'string' && Number.isFinite(Date.parse(x));

/** Data dari localStorage bisa rusak atau diubah orang, jadi tiap bagian diperiksa dulu. */
export function periksa(x: unknown): Rencana {
  if (!objek(x)) return KOSONG;
  const nama = objek(x.akun) ? teks(x.akun.nama, 40).trim() : '';
  const akun =
    objek(x.akun) && nama
      ? {
          nama,
          pengguna: teks(x.akun.pengguna, 20),
          kelas: KELAS[Number(x.akun.kelas)] ? Number(x.akun.kelas) : 2,
          server: x.akun.server === true,
        }
      : null;
  const selesai: Record<string, string> = {};
  if (objek(x.selesai)) {
    for (const l of LANGKAH) {
      const pada = x.selesai[l.id];
      if (tanggal(pada)) selesai[l.id] = pada;
    }
  }
  const catatan: Record<string, string> = {};
  if (objek(x.catatan)) {
    for (const l of LANGKAH) {
      const isi = teks(x.catatan[l.id], MAKS_CATATAN);
      if (isi) catatan[l.id] = isi;
    }
  }
  // Versi lama menyimpan centang dokumen di halaman Negara terpisah, contoh "JP0". Sekarang satu daftar.
  const dokLama = daftarTeks(x.dokNegara).map(
    (k) => NEGARA_FOKUS.find((n) => n.c === k.slice(0, 2))?.d[Number(k.slice(2))],
  );
  return {
    bahasa: x.bahasa === 'en' ? 'en' : 'id',
    akun,
    masuk: x.masuk === true && akun !== null,
    fokus: daftarTeks(x.fokus)
      .filter((c) => NEGARA_FOKUS.some((n) => n.c === c))
      .slice(0, MAKS_FOKUS),
    dokumen: daftarTeks([...daftar(x.dokumen), ...dokLama]).filter((k) => Object.hasOwn(DOKUMEN, k)),
    selesai,
    centang: daftarTeks(x.centang),
    catatan,
    tim: Number.isInteger(x.tim) && Number(x.tim) >= 0 && Number(x.tim) < 5 ? Number(x.tim) : null,
    utas: daftar(x.utas).flatMap((u) =>
      objek(u) && Number.isInteger(u.id) && teks(u.j, 120) && tanggal(u.pada)
        ? [{ id: Number(u.id), j: teks(u.j, 120), i: teks(u.i, 2000), c: teks(u.c, 2), t: teks(u.t, 20), pada: u.pada }]
        : [],
    ),
    balasan: daftar(x.balasan).flatMap((b) =>
      objek(b) && Number.isInteger(b.utas) && teks(b.i, 1000) && tanggal(b.pada)
        ? [{ utas: Number(b.utas), i: teks(b.i, 1000), pada: b.pada }]
        : [],
    ),
    bantu: daftarTeks(x.bantu),
    lapor: daftar(x.lapor).filter((n): n is number => Number.isInteger(n)),
  };
}

function baca(): Rencana {
  try {
    return periksa(JSON.parse(localStorage.getItem(KUNCI) ?? 'null'));
  } catch {
    return KOSONG;
  }
}

let kini = baca();
const pendengar = new Set<() => void>();
const kabari = () => pendengar.forEach((f) => f());

export function ubah(cara: (lama: Rencana) => Partial<Rencana>): void {
  kini = { ...kini, ...cara(kini) };
  try {
    localStorage.setItem(KUNCI, JSON.stringify(kini));
  } catch {
    // Penyimpanan penuh atau dimatikan: isian tetap jalan sampai tab ditutup.
  }
  kabari();
}

/** Baca ulang dari localStorage, misalnya setelah tab lain mengubahnya. */
export function muatUlang(): void {
  kini = baca();
  kabari();
}

function langganan(f: () => void): () => void {
  if (pendengar.size === 0) window.addEventListener('storage', muatUlang);
  pendengar.add(f);
  return () => {
    pendengar.delete(f);
    if (pendengar.size === 0) window.removeEventListener('storage', muatUlang);
  };
}

export const useRencana = (): Rencana => useSyncExternalStore(langganan, () => kini);

export const balik = <T>(isi: T[], x: T): T[] => (isi.includes(x) ? isi.filter((y) => y !== x) : [...isi, x]);

export const pilihFokus = (isi: string[], c: string): string[] =>
  isi.includes(c) || isi.length < MAKS_FOKUS ? balik(isi, c) : isi;

export const jumlahSelesai = (r: Rencana): number => Object.keys(r.selesai).length;

export const poin = (r: Rencana): number => LANGKAH.reduce((n, l) => n + (r.selesai[l.id] ? l.p : 0), 0);

const BULAN: Record<Bahasa, string[]> = {
  id: ['JAN', 'FEB', 'MAR', 'APR', 'MEI', 'JUN', 'JUL', 'AGU', 'SEP', 'OKT', 'NOV', 'DES'],
  en: ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'],
};

/** Tanggal di stempel, contoh: 24 DES 26. */
export function tanggalStempel(iso: string, bahasa: Bahasa): string {
  const d = new Date(iso);
  return `${d.getDate()} ${BULAN[bahasa][d.getMonth()]} ${String(d.getFullYear()).slice(2)}`;
}

export function sudahLama(
  iso: string,
  tr: (teks: string, isi?: Record<string, number>) => string,
): { teks: string; jam: number } {
  const jam = Math.max(0, (Date.now() - Date.parse(iso)) / 3_600_000);
  if (jam * 60 < 1) return { teks: tr('baru saja'), jam };
  if (jam < 1) return { teks: tr('{n} menit lalu', { n: Math.floor(jam * 60) }), jam };
  if (jam < 24) return { teks: tr('{n} jam lalu', { n: Math.floor(jam) }), jam };
  return { teks: tr('{n} hari lalu', { n: Math.floor(jam / 24) }), jam };
}
