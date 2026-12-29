/**
 * Judul, ringkasan, dan gambar tiap halaman saat link-nya dibagikan.
 * Dipakai dua tempat: vite.config.ts menulisnya ke HTML saat build, Aplikasi.tsx mengganti judul tab.
 */
export interface MetaHalaman {
  alamat: string;
  judul: string;
  ringkasan: string;
  gambar: string;
  alt: string;
}

export const META: MetaHalaman[] = [
  {
    alamat: '/',
    judul: 'NomadScholar: persiapan kuliah di luar negeri',
    ringkasan: 'Cari beasiswa, cek biaya hidup, dan ikuti checklist persiapannya. Buat lulusan SMA, SMK, dan MA.',
    gambar: '/og/beranda.jpg',
    alt: 'Tiga Bumi di dalam portal, dengan tulisan Kuliah di luar negeri, mulai dari sini',
  },
  {
    alamat: '/explore',
    judul: 'Panduan 17 negara | NomadScholar',
    ringkasan: 'Beasiswa, kampus, biaya hidup, syarat, dan cara daftar di 17 negara tujuan.',
    gambar: '/og/negara.jpg',
    alt: 'Globe yang menyorot Jepang dan deretan 17 bendera negara tujuan',
  },
  {
    alamat: '/biaya',
    judul: 'Kalkulator biaya hidup | NomadScholar',
    ringkasan: 'Hitung biaya hidup di negara tujuan, lalu lihat uang bulananmu cukup atau kurang.',
    gambar: '/og/negara.jpg',
    alt: 'Globe yang menyorot Jepang dan deretan 17 bendera negara tujuan',
  },
  {
    alamat: '/checklist',
    judul: 'Checklist persiapan | NomadScholar',
    ringkasan: '16 langkah menyiapkan kuliah di luar negeri, urut dari sekarang sampai berangkat.',
    gambar: '/og/checklist.jpg',
    alt: 'Stempel paspor dengan tulisan 16 langkah sampai berangkat',
  },
  {
    alamat: '/komunitas',
    judul: 'Komunitas | NomadScholar',
    ringkasan: 'Tanya, berbagi pengalaman, dan cari teman seperjuangan.',
    gambar: '/og/komunitas.jpg',
    alt: 'Balon obrolan berisi topik beasiswa, dokumen, biaya hidup, cari teman, dan cerita',
  },
  {
    alamat: '/squads',
    judul: 'Tim belajar | NomadScholar',
    ringkasan: 'Siapkan kuliahmu bareng teman. Tiap langkah yang selesai menambah poin buat tim.',
    gambar: '/og/tim.jpg',
    alt: 'Podium peringkat dengan tulisan Siapkan bareng teman',
  },
  {
    alamat: '/about',
    judul: 'Tentang kami | NomadScholar',
    ringkasan: 'Young Explorers Network membantu pelajar Indonesia menyiapkan kuliah di luar negeri.',
    gambar: '/og/beranda.jpg',
    alt: 'Tiga Bumi di dalam portal, dengan tulisan Kuliah di luar negeri, mulai dari sini',
  },
];

export const metaUntuk = (alamat: string): MetaHalaman => META.find((m) => m.alamat === alamat) ?? META[0];
