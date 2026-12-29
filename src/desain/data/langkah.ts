export type Jenis = 'd' | 'b' | 'k';
export type WarnaStempel = 'technology' | 'language' | 'leadership';

export interface Langkah {
  f: number;
  id: string;
  st: string;
  t: string;
  why: string;
  k: Jenis;
  lv: number;
  w: string;
  s: string[];
  p: number;
}

export const LANGKAH: Langkah[] = [
  {
    f: 0,
    id: 'negara',
    st: 'NEGARA',
    t: 'Pilih 2 negara tujuan',
    why: 'Biar persiapanmu fokus. Satu impian, satu cadangan.',
    k: 'k',
    lv: 1,
    w: '30 menit',
    s: [
      'Buka halaman Negara dan baca yang menarik buatmu.',
      'Pilih satu negara impian dan satu cadangan.',
      'Tulis alasannya dalam satu kalimat.',
    ],
    p: 50,
  },
  {
    f: 0,
    id: 'syarat',
    st: 'SYARAT',
    t: 'Cek syarat umur dan nilai',
    why: 'Jangan sampai sudah capek siap-siap ternyata syaratnya nggak masuk.',
    k: 'd',
    lv: 1,
    w: '20 menit',
    s: [
      'Buka tab Syarat di halaman negara pilihanmu.',
      'Bandingkan dengan umur dan nilai rapormu.',
      'Kalau nggak masuk, ganti negara cadangan.',
    ],
    p: 50,
  },
  {
    f: 0,
    id: 'ortu',
    st: 'IZIN',
    t: 'Bicarakan dengan orang tua',
    why: 'Banyak dokumen butuh tanda tangan mereka.',
    k: 'k',
    lv: 2,
    w: '1 obrolan',
    s: [
      'Ceritakan negara dan beasiswa pilihanmu.',
      'Jelaskan apa yang ditanggung dan yang tidak.',
      'Sepakati kapan mulai menyiapkan dokumen.',
    ],
    p: 100,
  },
  {
    f: 1,
    id: 'inggris',
    st: 'ENGLISH',
    t: 'Ukur kemampuan bahasa Inggrismu',
    why: 'Hampir semua beasiswa menilai bahasa Inggris.',
    k: 'b',
    lv: 1,
    w: '1 jam',
    s: [
      'Kerjakan satu tes latihan gratis di internet.',
      'Catat skor dan bagian yang paling lemah.',
      'Buat jadwal latihan 15 menit sehari.',
    ],
    p: 50,
  },
  {
    f: 1,
    id: 'bahasa',
    st: 'BAHASA',
    t: 'Belajar dasar bahasa negara tujuan',
    why: 'Kelihatan serius di mata pewawancara, dan kepakai pas sampai.',
    k: 'b',
    lv: 2,
    w: '15 menit per hari',
    s: [
      'Mulai dari sapaan dan perkenalan diri.',
      'Rekam suaramu, lalu bandingkan dengan aslinya.',
      'Kerjakan soal budaya di halaman negara.',
    ],
    p: 100,
  },
  {
    f: 1,
    id: 'rapor',
    st: 'RAPOR',
    t: 'Jaga nilai rapor',
    why: 'Beasiswa Jepang, contohnya, minta nilai minimal 84 di beberapa pelajaran.',
    k: 'k',
    lv: 3,
    w: 'Tiap semester',
    s: [
      'Cek pelajaran apa yang dinilai beasiswamu.',
      'Tandai nilai yang masih kurang.',
      'Minta bantuan guru atau teman satu tim.',
    ],
    p: 150,
  },
  {
    f: 2,
    id: 'paspor',
    st: 'PASPOR',
    t: 'Bikin paspor',
    why: 'Tanpa paspor, kamu nggak bisa daftar visa atau terbang.',
    k: 'd',
    lv: 2,
    w: 'Mulai hari ini',
    s: [
      'Siapkan KK, akta kelahiran, dan KTP kalau sudah punya.',
      'Daftar lewat aplikasi M-Paspor.',
      'Datang ke kantor imigrasi sesuai jadwal.',
    ],
    p: 100,
  },
  {
    f: 2,
    id: 'terjemah',
    st: 'LEGAL',
    t: 'Legalisir dan terjemahkan ijazah',
    why: 'Kampus luar negeri minta dokumen dalam bahasa mereka atau Inggris.',
    k: 'd',
    lv: 2,
    w: '1 sampai 2 minggu',
    s: [
      'Legalisir fotokopi ijazah dan rapor di sekolah.',
      'Cari penerjemah tersumpah.',
      'Simpan hasil pindaiannya di satu folder.',
    ],
    p: 100,
  },
  {
    f: 2,
    id: 'cv',
    st: 'CV',
    t: 'Tulis CV satu halaman',
    why: 'Ringkasan siapa kamu dan apa yang pernah kamu lakukan.',
    k: 'd',
    lv: 2,
    w: '2 jam',
    s: [
      'Tulis data diri, sekolah, kegiatan, dan prestasi.',
      'Pakai bahasa Inggris yang sederhana.',
      'Minta satu guru membaca dan mengoreksi.',
    ],
    p: 100,
  },
  {
    f: 2,
    id: 'esai',
    st: 'ESAI',
    t: 'Tulis esai motivasi',
    why: 'Tempat kamu bercerita kenapa kamu pantas dipilih.',
    k: 'b',
    lv: 3,
    w: '1 minggu',
    s: [
      'Jawab: kenapa negara itu, kenapa jurusan itu?',
      'Ceritakan satu pengalaman nyata.',
      'Minta masukan, lalu tulis versi kedua.',
    ],
    p: 150,
  },
  {
    f: 2,
    id: 'rekom',
    st: 'SURAT',
    t: 'Minta surat rekomendasi guru',
    why: 'Bukti dari orang yang kenal cara belajarmu.',
    k: 'k',
    lv: 1,
    w: 'Minta sebulan sebelumnya',
    s: [
      'Pilih guru yang benar-benar kenal kamu.',
      'Kirim CV dan tenggat waktunya.',
      'Cek tanda tangan dan cap sekolah.',
    ],
    p: 50,
  },
  {
    f: 3,
    id: 'daftar',
    st: 'DAFTAR',
    t: 'Isi formulir pendaftaran',
    why: 'Lakukan jauh sebelum tenggat, situs sering lambat di hari terakhir.',
    k: 'd',
    lv: 2,
    w: '2 jam',
    s: [
      'Baca semua pertanyaan sebelum mulai mengisi.',
      'Unggah dokumen sesuai format yang diminta.',
      'Simpan bukti pendaftaran.',
    ],
    p: 100,
  },
  {
    f: 3,
    id: 'wawancara',
    st: 'BICARA',
    t: 'Latihan wawancara',
    why: 'Biar nggak gugup dan jawabanmu jelas.',
    k: 'b',
    lv: 3,
    w: '3 kali latihan',
    s: ['Siapkan jawaban untuk 5 pertanyaan umum.', 'Latihan dengan teman satu tim.', 'Rekam, tonton, lalu perbaiki.'],
    p: 150,
  },
  {
    f: 4,
    id: 'visa',
    st: 'VISA',
    t: 'Urus visa pelajar',
    why: 'Izin resmi buat tinggal dan belajar di negara itu.',
    k: 'd',
    lv: 3,
    w: '1 sampai 2 bulan',
    s: [
      'Tunggu surat penerimaan dari kampus.',
      'Cek syarat visa di situs kedutaan.',
      'Buat janji dan bawa dokumen asli.',
    ],
    p: 150,
  },
  {
    f: 4,
    id: 'dana',
    st: 'UANG',
    t: 'Siapkan uang bulan pertama',
    why: 'Uang saku beasiswa bisa telat cair di awal.',
    k: 'k',
    lv: 2,
    w: 'Mulai nabung sekarang',
    s: [
      'Lihat tab Biaya hidup di negara tujuanmu.',
      'Siapkan dana untuk satu bulan pertama.',
      'Bawa sebagian dalam mata uang setempat.',
    ],
    p: 100,
  },
  {
    f: 4,
    id: 'budaya',
    st: 'BUDAYA',
    t: 'Kenali aturan dan budaya setempat',
    why: 'Biar nggak kaget waktu sampai.',
    k: 'b',
    lv: 1,
    w: '1 jam',
    s: ['Baca tab Bahasa dan budaya.', 'Simpan nomor darurat KBRI.', 'Kenalan dengan pelajar Indonesia di sana.'],
    p: 50,
  },
];

export const FASE: [judul: string, waktu: string][] = [
  ['Kenali pilihanmu', 'Mulai sekarang'],
  ['Siapkan kemampuan', 'Kelas 10 sampai 12'],
  ['Kumpulkan dokumen', '6 bulan sebelum daftar'],
  ['Daftar', 'Saat pendaftaran dibuka'],
  ['Siap berangkat', 'Setelah diterima'],
];

export const JENIS: Record<Jenis, [nama: string, warna: string, tinta: string, stempel: WarnaStempel]> = {
  d: ['Dokumen dan digital', '#7C4DFF', '#5B2FD6', 'technology'],
  b: ['Bahasa', '#12A583', '#0B6E57', 'language'],
  k: ['Kemandirian', '#FF5A4A', '#B3261A', 'leadership'],
};

export const TINGKAT = ['', 'Mudah', 'Sedang', 'Menantang'];
