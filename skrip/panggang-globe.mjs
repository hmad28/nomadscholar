/**
 * Menghitung bentuk negara dan garis pantai sekali di sini, supaya browser tidak perlu mengulangnya.
 * Jalankan ulang hanya kalau skrip/geo.json berubah: node skrip/panggang-globe.mjs
 *
 * Isi public/globe/bentuk.bin (gzip): panjang kepala (uint32), kepala JSON, lalu semua angka.
 * Posisi disimpan sebagai int16 selisih dari titik sebelumnya, per sumbu, supaya kecil saat dikompres.
 */
import { readFileSync, writeFileSync } from 'node:fs';
import { gzipSync } from 'node:zlib';

// Paketnya mencari `window`, padahal skrip ini jalan di Node.
globalThis.window = globalThis;
const { default: ConicPolygonGeometry } = await import('three-conic-polygon-geometry');

const SKALA = 32000;
const SKALA_GARIS = 100; // Garis disimpan sebagai derajat bujur dan lintang.
const geo = JSON.parse(readFileSync(new URL('./geo.json', import.meta.url), 'utf8'));

const kepala = { skala: SKALA, skalaGaris: SKALA_GARIS, negara: {}, garis: null };
const isi = [];
let letak = 0;
const simpan = (larik) => {
  const mulai = letak;
  isi.push(Buffer.from(larik.buffer, larik.byteOffset, larik.byteLength));
  letak += larik.byteLength;
  return mulai;
};
const simpanSelisih = (p, sumbu, skala) => {
  const n = p.length / sumbu;
  const d = new Int16Array(n * sumbu);
  for (let s = 0; s < sumbu; s++) {
    let lalu = 0;
    for (let i = 0; i < n; i++) {
      const v = Math.round(p[i * sumbu + s] * skala);
      d[s * n + i] = v - lalu; // melingkar di 16 bit, dibaca balik dengan cara yang sama
      lalu = v;
    }
  }
  return { n, posisi: simpan(d) };
};

for (const [kode, bagian] of Object.entries(geo.c)) {
  const posisi = [];
  const indeks = [];
  for (const poligon of bagian) {
    let g;
    try {
      g = new ConicPolygonGeometry(poligon, 0.985, 1, false, true, true, kode === 'BN' ? 0.5 : 3);
    } catch {
      continue; // Pulau yang terlalu kecil tidak bisa dibuat bentuknya.
    }
    const awal = posisi.length / 3;
    posisi.push(...g.attributes.position.array);
    for (const i of g.index.array) indeks.push(i + awal);
  }
  if (posisi.length / 3 > 65535) throw new Error(`${kode} kebanyakan titik`);
  kepala.negara[kode] = {
    ...simpanSelisih(posisi, 3, SKALA),
    m: indeks.length,
    indeks: simpanSelisih(indeks, 1, 1).posisi,
  };
}

const garis = [];
const ruas = [];
for (const s of geo.l) {
  ruas.push(s.length);
  for (const [lon, lat] of s) garis.push(lon, lat);
}
kepala.garis = { ...simpanSelisih(garis, 2, SKALA_GARIS), ruas };

const teks = Buffer.from(JSON.stringify(kepala));
const awalan = Buffer.alloc(4);
const isiKepala = Buffer.concat([teks, Buffer.alloc((4 - (teks.length % 4)) % 4, 32)]);
awalan.writeUInt32LE(isiKepala.length);
const hasil = gzipSync(Buffer.concat([awalan, isiKepala, ...isi]), { level: 9 });
writeFileSync(new URL('../public/globe/bentuk.bin', import.meta.url), hasil);
console.log(
  Object.entries(kepala.negara)
    .map(([k, v]) => `${k} ${v.n}/${v.m}`)
    .join(', '),
);
console.log(
  `garis ${kepala.garis.n}, ${Math.round((letak + 4) / 1024)} KB, setelah gzip ${Math.round(hasil.length / 1024)} KB`,
);
