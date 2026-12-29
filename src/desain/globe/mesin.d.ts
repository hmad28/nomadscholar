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
  hero: { h: number; dest: BumiHero; home: BumiHero; alt: BumiHero } | null;
}

type Lingkaran = [x: number, y: number, r: number];

export interface OpsiGlobe {
  dragOn?: HTMLElement | null;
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
  setOrder(urutan: string[]): void;
  fly(tujuan: TitikPandang): void;
  to(p: number): void;
  destroy(): void;
}

/** Mengembalikan null kalau perangkat tidak mendukung WebGL. */
export function mount(canvas: HTMLCanvasElement, opsi?: OpsiGlobe): Globe | null;
