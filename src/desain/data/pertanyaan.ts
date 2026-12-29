/** Pertanyaan yang dijawab pengguna di tiap langkah: [pertanyaan, contoh jawaban]. Kuncinya id di langkah.ts. */
export const PERTANYAAN: Record<string, [tanya: string, contoh: string]> = {
  negara: ['Kenapa kamu pilih negara itu?', 'Contoh: Jepang karena mau teknik mesin, Turki buat cadangan.'],
  syarat: ['Syarat mana yang belum kamu penuhi?', 'Contoh: rata-rata raporku 82, syaratnya 85.'],
  ortu: ['Apa kata orang tuamu?', 'Contoh: boleh, asal biayanya ditanggung beasiswa.'],
  inggris: ['Berapa skormu sekarang, dan mau sampai berapa?', 'Contoh: tes latihan 480, targetnya 550.'],
  bahasa: ['Kapan jadwal belajarmu?', 'Contoh: 15 menit tiap habis Magrib.'],
  rapor: ['Pelajaran mana yang nilainya perlu naik?', 'Contoh: Fisika, dari 78 ke 85.'],
  paspor: ['Kapan dan di kantor mana kamu bikin paspor?', 'Contoh: 12 Januari, Kantor Imigrasi Bekasi.'],
  terjemah: ['Dokumen apa saja yang perlu diterjemahkan?', 'Contoh: ijazah, rapor, akta kelahiran.'],
  cv: ['Tulis kegiatan dan prestasi yang mau dimasukkan ke CV.', 'Contoh: ketua OSIS 2025, juara 2 lomba esai.'],
  esai: ['Tulis kerangka esaimu di sini.', 'Contoh: kenapa jurusan ini, pengalamanku, rencana setelah lulus.'],
  rekom: ['Guru siapa yang mau kamu minta, dan kapan?', 'Contoh: Bu Rina, guru Matematika, minggu depan.'],
  daftar: ['Kapan batas pendaftarannya, dan di mana formulirnya?', 'Contoh: 15 Januari, lewat situs beasiswanya.'],
  wawancara: [
    'Tulis jawabanmu untuk: ceritakan tentang dirimu.',
    'Contoh: nama, sekolah, satu pencapaian, satu tujuan.',
  ],
  visa: ['Apa saja yang diminta kedutaan?', 'Contoh: surat diterima kampus, pas foto, bukti dana.'],
  dana: [
    'Berapa uang yang perlu kamu siapkan untuk bulan pertama?',
    'Contoh: Rp12 juta untuk kamar, makan, dan transport.',
  ],
  budaya: ['Kebiasaan apa yang perlu kamu ingat?', 'Contoh: lepas sepatu sebelum masuk rumah.'],
};
