export interface TitikPandang {
  code?: string;
  lat: number;
  lon: number;
  tr: number;
  d: number;
  pitch: number;
  ox?: number;
  oy?: number;
}

export interface PinLayar {
  x: number;
  y: number;
  front: boolean;
}

/** Satu bumi di hero beserta keadaan portalnya. */
export interface BumiHero {
  code: string;
  next: string | null;
  e: number;
  at?: [number, number, number];
  pin?: { x: number; y: number };
}

export interface BingkaiGlobe {
  p: number;
  pins: Record<string, PinLayar>;
  W: number;
  H: number;
  hero: {
    h: number;
    /** 0 terpisah, 1 bertabrakan. */ dekat: number;
    dest: BumiHero;
    home: BumiHero;
    alt: BumiHero;
  } | null;
}

interface Larik {
  n: number;
  posisi: number;
}

/** Hasil skrip/panggang-globe.mjs. */
export interface Bentuk {
  kepala: {
    skala: number;
    skalaGaris: number;
    negara: Record<string, Larik & { m: number; indeks: number }>;
    garis: Larik & { ruas: number[] };
  };
  data: ArrayBuffer;
}

export type NamaTekstur = 'day' | 'night' | 'clouds' | 'topo';

export interface Aset {
  bentuk: Bentuk;
  tekstur: Record<NamaTekstur, ImageBitmap>;
}

type Lingkaran = [x: number, y: number, r: number];

export interface OpsiGlobe extends Aset {
  dragOn?: HTMLElement | null;
  /** Hasil geseran dipertahankan setelah dilepas. */
  keepDrag?: boolean;
  /** Jari juga boleh memutar globe. */
  sentuh?: boolean;
  /** Putaran otomatis, derajat per detik. */
  putar?: number;
  /** Negara yang selalu diberi tiang bendera. */
  tanda?: string[];
  order?: string[];
  stops?: TitikPandang[];
  route?: boolean;
  speed?: number;
  layout?: (W: number, H: number) => { home: Lingkaran; alt: Lingkaran; dest: Lingkaran };
  onReady?: () => void;
  onError?: () => void;
  onFrame?: (bingkai: BingkaiGlobe) => void;
}

export interface Globe {
  pose(kode: string): TitikPandang;
  /** Titik pandang seluruh Bumi yang menghadap negara ini: [lintang, bujur]. */
  wajah(kode: string): [number, number];
  set(titik: TitikPandang): void;
  tandai(kode: string[]): void;
  geser(x: number, y: number): void;
  setOrder(urutan: string[]): void;
  fly(tujuan: TitikPandang): void;
  to(p: number): void;
  /** Berhenti menggambar selama globe tertutup isi halaman. */
  istirahat(ya: boolean): void;
  /** Mengganti satu tekstur, misalnya dengan versi yang lebih tajam. */
  pasang(nama: NamaTekstur, gambar: ImageBitmap): void;
  destroy(): void;
}

/** Mengembalikan null kalau perangkat tidak mendukung WebGL. */
export function mount(canvas: HTMLCanvasElement, opsi: OpsiGlobe): Globe | null;
