export type Balasan = [oleh: string, waktu: string, isi: string, terbantu: number, terpilih: number];

export interface Utas {
  id: number;
  j: string;
  c: string;
  t: string;
  o: string;
  w: string;
  h: number;
  b: number;
  s: number;
  i: string;
  r: Balasan[];
}

/** Percakapan contoh, bukan tulisan orang sungguhan. */
export const UTAS_CONTOH: Utas[] = [
  {
    id: 1,
    j: 'Batas Hungaria itu 15 Januari atau 1 Februari?',
    c: 'HU',
    t: 'Beasiswa',
    o: 'Nadia',
    w: '2 jam lalu',
    h: 2,
    b: 14,
    s: 1,
    i: 'Aku lihat dua tanggal yang beda. Di pengumuman kementerian tertulis 15 Januari, tapi di situs Hungaria 1 Februari. Kalian pakai yang mana?',
    r: [
      [
        'Rafi',
        '1 jam lalu',
        'Aku kejar 15 Januari aja biar aman. Situs resminya memang sudah diperpanjang, tapi pengumuman di sini belum berubah.',
        9,
        1,
      ],
      ['Dimas', '40 menit lalu', 'Setuju. Motivation letter dulu yang dikerjakan, itu paling lama.', 3, 0],
    ],
  },
  {
    id: 2,
    j: 'Umur belum 17, bikin paspor harus sama siapa?',
    c: '',
    t: 'Dokumen',
    o: 'Salsa',
    w: '5 jam lalu',
    h: 5,
    b: 8,
    s: 1,
    i: 'Aku kelas 11 dan belum punya KTP. Boleh datang ke imigrasi sama kakak?',
    r: [
      [
        'Bayu',
        '4 jam lalu',
        'Harus sama orang tua atau wali. Bawa KTP mereka, KK, dan akta kelahiran yang asli. Aku kemarin begitu.',
        12,
        1,
      ],
    ],
  },
  {
    id: 3,
    j: 'Cara minta surat pra-penerimaan ke kampus China',
    c: 'CN',
    t: 'Beasiswa',
    o: 'Kevin',
    w: 'kemarin',
    h: 26,
    b: 21,
    s: 0,
    i: 'Buat CSC jalur Indonesia perlu surat pra-penerimaan. Ada yang sudah pernah kirim email ke kampusnya? Isinya apa saja?',
    r: [
      [
        'Tasya',
        'kemarin',
        'Aku kirim perkenalan singkat, jurusan yang dituju, dan lampiran rapor. Dibalas setelah seminggu.',
        7,
        0,
      ],
    ],
  },
  {
    id: 4,
    j: 'Uang saku Turki cukup nggak buat di Istanbul?',
    c: 'TR',
    t: 'Biaya hidup',
    o: 'Farhan',
    w: 'kemarin',
    h: 30,
    b: 17,
    s: 0,
    i: 'Uang sakunya 6.500 lira. Asrama sudah gratis. Kakak-kakak yang di sana, sebulan habis berapa buat makan dan transport?',
    r: [],
  },
  {
    id: 5,
    j: 'Teman latihan wawancara BDGS, yuk',
    c: 'BN',
    t: 'Cari teman',
    o: 'Laras',
    w: '2 hari lalu',
    h: 50,
    b: 11,
    s: 0,
    i: 'Aku mau daftar Brunei sebelum 15 Februari. Ada yang mau latihan wawancara bahasa Inggris tiap Sabtu sore?',
    r: [
      ['Alya', '2 hari lalu', 'Aku ikut. Sabtu jam 4 bisa?', 2, 0],
      ['Laras', '2 hari lalu', 'Bisa. Kita mulai minggu ini ya.', 1, 0],
    ],
  },
  {
    id: 6,
    j: 'Pengalaman belajar bahasa Jepang dari nol dalam 6 bulan',
    c: 'JP',
    t: 'Cerita',
    o: 'Yoga',
    w: '3 hari lalu',
    h: 74,
    b: 33,
    s: 0,
    i: 'Aku mulai dari hafal huruf dulu dua minggu, lalu 10 kata sehari. Yang paling membantu: rekam suara sendiri. Kalian pakai cara apa?',
    r: [['Nadia', '3 hari lalu', 'Aku nonton anime tanpa terjemahan, terus catat kata yang sering muncul.', 6, 0]],
  },
];

export const NAMA_NEGARA: Record<string, string> = {
  JP: 'Jepang',
  KR: 'Korea Selatan',
  CN: 'China',
  TR: 'Turki',
  HU: 'Hungaria',
  BN: 'Brunei',
  SA: 'Arab Saudi',
  DE: 'Jerman',
  RU: 'Rusia',
  CA: 'Kanada',
  TW: 'Taiwan',
  FI: 'Finlandia',
  NL: 'Belanda',
  AU: 'Australia',
  NO: 'Norwegia',
  CH: 'Swiss',
  CO: 'Kolombia',
};

export const TOPIK = ['Beasiswa', 'Dokumen', 'Biaya hidup', 'Cari teman', 'Cerita'];
export const WARNA_AVATAR = ['#C9B0FF', '#62E6C3', '#FFB5AC'];
