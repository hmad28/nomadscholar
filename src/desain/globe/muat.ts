import type { Aset, Bentuk } from './mesin.js';

/** Semua yang dibutuhkan globe diunduh bersamaan, sekali saja, lalu dipakai ulang antarhalaman. */
const TEKSTUR = { day: 'day-kecil', night: 'night', clouds: 'clouds', topo: 'topo' };
const JUMLAH_TAHAP = Object.keys(TEKSTUR).length + 2;

type Muatan = Aset & { mount: (typeof import('./mesin.js'))['mount'] };

let muatan: Promise<Muatan> | null = null;
let selesai = 0;
let lapor: (bagian: number) => void = () => undefined;

const tahap = <T>(janji: Promise<T>): Promise<T> =>
  janji.then((hasil) => {
    selesai += 1;
    lapor(selesai / JUMLAH_TAHAP);
    return hasil;
  });

async function ambil(alamat: string): Promise<Response> {
  const jawaban = await fetch(alamat);
  if (!jawaban.ok) throw new Error(`${alamat} gagal dimuat`);
  return jawaban;
}

const gambar = async (nama: string) =>
  createImageBitmap(await (await ambil(`/globe/${nama}.webp`)).blob(), { imageOrientation: 'flipY' });

async function ambilBentuk(): Promise<Bentuk> {
  const { body } = await ambil('/globe/bentuk.bin');
  if (!body) throw new Error('bentuk.bin kosong');
  const isi = await new Response(body.pipeThrough(new DecompressionStream('gzip'))).arrayBuffer();
  const panjang = new DataView(isi).getUint32(0, true);
  const kepala = JSON.parse(new TextDecoder().decode(new Uint8Array(isi, 4, panjang))) as Bentuk['kepala'];
  return { kepala, data: isi.slice(4 + panjang) };
}

async function muat(): Promise<Muatan> {
  const [{ mount }, bentuk, day, night, clouds, topo] = await Promise.all([
    tahap(import('./mesin.js')),
    tahap(ambilBentuk()),
    tahap(gambar(TEKSTUR.day)),
    tahap(gambar(TEKSTUR.night)),
    tahap(gambar(TEKSTUR.clouds)),
    tahap(gambar(TEKSTUR.topo)),
  ]);
  return { mount, bentuk, tekstur: { day, night, clouds, topo } };
}

export function muatGlobe(): Promise<Muatan> {
  if (!muatan) {
    selesai = 0;
    muatan = muat();
    muatan.catch(() => {
      muatan = null; // Boleh dicoba lagi di halaman berikutnya.
    });
  }
  return muatan;
}

/** Dipanggil dengan angka 0 sampai 1 setiap ada bagian globe yang selesai diunduh. */
export function pantauKemajuan(f: (bagian: number) => void): void {
  lapor = f;
  f(selesai / JUMLAH_TAHAP);
}

/** Tekstur 4K menyusul setelah globe tampil. Layar kecil dan mode hemat data cukup versi ringan. */
export async function muatTeksturTajam(): Promise<ImageBitmap | null> {
  const hemat = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
  if (hemat || window.innerWidth < 760) return null;
  return gambar('day').catch(() => null);
}
