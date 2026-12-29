import { NEGARA } from './negara';

/**
 * Uang saku beasiswa per bulan dalam juta rupiah, sama dengan daftar "dapat" di negara.ts.
 * Negara yang beasiswanya tidak memberi uang saku tetap tidak ditulis di sini.
 */
const SAKU: Record<string, number> = {
  JP: 13.3,
  KR: 16.6,
  CN: 6.9,
  TR: 2.3,
  HU: 2.4,
  BN: 9.2,
  SA: 4.2,
  TW: 8.4,
  AU: 36,
};
/** Beasiswa di negara ini bisa memberi asrama gratis. */
const ASRAMA = new Set(['CN', 'TR', 'HU', 'BN', 'SA']);

export interface BiayaNegara {
  c: string;
  nama: string;
  kota: string;
  /** Rupiah per bulan. Urutan pertama selalu tempat tinggal kalau rinciannya lebih dari satu. */
  rincian: { nama: string; rupiah: number }[];
  saku: number;
  asrama: boolean;
}

/** Rusia dan Kolombia tidak ikut karena angka biaya sebulannya belum lengkap. */
export const BIAYA: BiayaNegara[] = NEGARA.filter((n) => n.totN > 0).map((n) => {
  const jumlah = n.biaya.reduce((a, b) => a + b[3], 0);
  return {
    c: n.c,
    nama: n.name,
    kota: n.kota,
    rincian: n.biaya.map((b) => ({ nama: b[0], rupiah: (b[3] / jumlah) * n.totN * 1_000_000 })),
    saku: (SAKU[n.c] ?? 0) * 1_000_000,
    asrama: ASRAMA.has(n.c),
  };
});
