import { INGGRIS } from './data/inggris';
import { useRencana, type Bahasa } from './rencana';

export type Terjemah = (teks: string, isi?: Record<string, string | number>) => string;

/** Teks Indonesia menjadi kuncinya. `{nama}` di dalam teks diganti dengan nilai dari `isi`. */
export function terjemahkan(bahasa: Bahasa, teks: string, isi: Record<string, string | number> = {}): string {
  const hasil = bahasa === 'en' && Object.hasOwn(INGGRIS, teks) ? INGGRIS[teks] : teks;
  return hasil.replace(/\{(\w+)\}/g, (utuh, kunci: string) => (kunci in isi ? String(isi[kunci]) : utuh));
}

function semua(x: unknown): unknown {
  if (typeof x === 'string') return terjemahkan('en', x);
  if (Array.isArray(x)) return x.map(semua);
  if (typeof x === 'object' && x !== null) return Object.fromEntries(Object.entries(x).map(([k, v]) => [k, semua(v)]));
  return x;
}

const ALAT = {
  id: {
    bahasa: 'id' as Bahasa,
    locale: 'id-ID',
    tr: ((teks, isi) => terjemahkan('id', teks, isi)) as Terjemah,
    trs: <T>(data: T): T => data,
  },
  en: {
    bahasa: 'en' as Bahasa,
    locale: 'en-US',
    tr: ((teks, isi) => terjemahkan('en', teks, isi)) as Terjemah,
    trs: <T>(data: T): T => semua(data) as T,
  },
};

/** `tr` untuk satu teks, `trs` untuk seluruh isi data (objek atau daftar). */
export const useBahasa = () => ALAT[useRencana().bahasa];
