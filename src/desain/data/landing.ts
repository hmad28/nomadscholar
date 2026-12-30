/** Isi bagian bawah beranda. Teksnya kunci terjemahan, jadi harus sama persis dengan yang ada di inggris.ts. */
export const TENGGAT = [
  [
    'HU',
    'Hungaria',
    '2027-01-15',
    '15 Januari 2027',
    'Batas dari Kemdiktisaintek. Situs resminya memperpanjang sampai 1 Februari.',
  ],
  ['FI', 'Finlandia', '2027-01-22', '22 Januari 2027', 'S1 Aalto University, dibuka mulai 7 Januari.'],
  ['CN', 'China', '2027-02-14', '14 Februari 2027', 'Butuh nilai CSCA dan surat pra-penerimaan.'],
  ['BN', 'Brunei', '2027-02-15', '15 Februari 2027', 'Diploma dan S1, umur 18 sampai 25.'],
  ['TR', 'Turki', '2027-02-20', '20 Februari 2027', 'Biasanya dibuka 10 Januari. Tunggu tanggal resminya.'],
  ['TW', 'Taiwan', '2027-03-15', '15 Maret 2027', 'Untuk TaiwanICDF.'],
].map(([kode, nama, tanggal, tulisan, isi]) => ({ kode, nama, tanggal, tulisan, isi }));

export const TAHAP = [
  [
    'Kenali pilihanmu',
    'Mulai sekarang',
    'Pilih 2 negara tujuan, cek syarat umur dan nilai, bicarakan dengan orang tua.',
  ],
  [
    'Siapkan kemampuan',
    'Kelas 10 sampai 12',
    'Ukur kemampuan bahasa Inggrismu, belajar dasar bahasa negara tujuan, jaga nilai rapor.',
  ],
  [
    'Kumpulkan dokumen',
    '6 bulan sebelum daftar',
    'Bikin paspor, legalisir dan terjemahkan ijazah, tulis CV satu halaman, tulis esai motivasi, minta surat rekomendasi guru.',
  ],
  ['Daftar', 'Saat pendaftaran dibuka', 'Isi formulir pendaftaran, latihan wawancara.'],
  [
    'Siap berangkat',
    'Setelah diterima',
    'Urus visa pelajar, siapkan uang bulan pertama, kenali aturan dan budaya setempat.',
  ],
].map(([judul, kapan, isi]) => ({ judul, kapan, isi }));

const negara = (d: string[][]) => d.map(([kode, nama, beasiswa]) => ({ kode, nama, beasiswa }));

export const DARI_SMA = negara([
  ['JP', 'Jepang', 'Beasiswa MEXT'],
  ['KR', 'Korea Selatan', 'Beasiswa GKS'],
  ['CN', 'China', 'Beasiswa CSC'],
  ['TR', 'Turki', 'Türkiye Bursları'],
  ['HU', 'Hungaria', 'Stipendium Hungaricum'],
  ['BN', 'Brunei', 'Beasiswa BDGS'],
  ['SA', 'Arab Saudi', 'Study in Saudi'],
  ['DE', 'Jerman', 'Kuliah tanpa UKT atau Ausbildung'],
  ['RU', 'Rusia', 'Kuota Pemerintah Rusia'],
  ['CA', 'Kanada', 'Lester B. Pearson'],
  ['TW', 'Taiwan', 'Taiwan Scholarship'],
  ['FI', 'Finlandia', 'Beasiswa kampus Finlandia'],
  ['NL', 'Belanda', 'NL Scholarship'],
]);

export const SETELAH_S1 = negara([
  ['AU', 'Australia', 'Australia Awards'],
  ['NO', 'Norwegia', 'Erasmus Mundus dan beasiswa kampus'],
  ['CH', 'Swiss', 'Beasiswa ETH, EPFL, dan pemerintah Swiss'],
  ['CO', 'Kolombia', 'Beca Colombia'],
]);

export const TANYA = [
  [
    'Uang saku itu uang yang harus aku bayar?',
    'Bukan. Uang saku itu uang dari beasiswa yang dikasih ke kamu tiap bulan buat makan, transport, dan kebutuhan harian. Yang kamu keluarkan namanya biaya hidup, dan itu ada di tab sendiri.',
  ],
  [
    'Aku masih kelas 10, kecepatan nggak?',
    'Justru pas. Nilai rapor dari semester 1 sudah dihitung di beberapa beasiswa, dan belajar bahasa butuh waktu lama.',
  ],
  [
    'Mulainya dari mana?',
    'Pilih dua negara dulu, lalu cek tab Syarat. Setelah itu tinggal ikuti checklist dari atas ke bawah.',
  ],
  [
    'Harus bikin akun?',
    'Buat baca, nggak. Akun baru dibutuhkan kalau kamu mau memilih negara target, mengisi checklist, gabung tim, atau ngobrol di komunitas.',
  ],
  [
    'Datanya dari mana?',
    'Dari situs resmi pemberi beasiswa, kedutaan, dan data biaya hidup, dicek 24 sampai 28 Desember 2026. Aturan bisa berubah tiap tahun, jadi cek lagi situs resminya sebelum daftar.',
  ],
].map(([tanya, jawab]) => ({ tanya, jawab }));

/** Sisa hari sampai akhir tanggal itu di zona waktu pembaca. Negatif kalau sudah lewat. */
export function sisaHari(tanggal: string, kini: Date): number {
  const [t, b, h] = tanggal.split('-').map(Number);
  return Math.round((Date.UTC(t, b - 1, h) - Date.UTC(kini.getFullYear(), kini.getMonth(), kini.getDate())) / 864e5);
}
