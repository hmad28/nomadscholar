export interface NegaraFokus {
  c: string;
  n: string;
  bea: string;
  d: string[];
  img: string;
  s2: number;
}

export const NEGARA_FOKUS: NegaraFokus[] = [
  {
    c: 'JP',
    n: 'Jepang',
    bea: 'Beasiswa MEXT',
    d: ['form', 'foto', 'ijazah', 'rapor', 'rekom', 'akred'],
    img: '/gambar/bendera/jp.webp',
    s2: 0,
  },
  {
    c: 'KR',
    n: 'Korea Selatan',
    bea: 'Beasiswa GKS',
    d: ['form', 'paspor', 'ijazah', 'rapor', 'rekom', 'esai', 'ortu', 'apos'],
    img: '/gambar/bendera/kr.webp',
    s2: 0,
  },
  {
    c: 'CN',
    n: 'China',
    bea: 'Beasiswa CSC',
    d: ['form', 'paspor', 'ijazah', 'rapor', 'esai', 'bahasa', 'csca', 'loa', 'sehat', 'skck'],
    img: '/gambar/bendera/cn.webp',
    s2: 0,
  },
  {
    c: 'TR',
    n: 'Turki',
    bea: 'Türkiye Bursları',
    d: ['paspor', 'foto', 'ijazah', 'rapor'],
    img: '/gambar/bendera/tr.webp',
    s2: 0,
  },
  {
    c: 'HU',
    n: 'Hungaria',
    bea: 'Stipendium Hungaricum',
    d: ['paspor', 'foto', 'ijazah', 'rapor', 'terjemah', 'esai', 'bahasa'],
    img: '/gambar/bendera/hu.webp',
    s2: 0,
  },
  {
    c: 'BN',
    n: 'Brunei',
    bea: 'Beasiswa BDGS',
    d: ['ktp', 'ijazah', 'rapor', 'terjemah', 'bahasa'],
    img: '/gambar/bendera/bn.webp',
    s2: 0,
  },
  {
    c: 'SA',
    n: 'Arab Saudi',
    bea: 'Study in Saudi',
    d: ['paspor', 'foto', 'ijazah', 'rapor', 'terjemah', 'akta', 'rekom', 'sehat', 'skck'],
    img: '/gambar/bendera/sa.webp',
    s2: 0,
  },
  {
    c: 'DE',
    n: 'Jerman',
    bea: 'Kuliah tanpa UKT atau Ausbildung',
    d: ['paspor', 'ijazah', 'rapor', 'terjemah', 'bahasa', 'dana'],
    img: '/gambar/bendera/de.webp',
    s2: 0,
  },
  {
    c: 'RU',
    n: 'Rusia',
    bea: 'Kuota Pemerintah Rusia',
    d: ['paspor', 'ijazah', 'rapor', 'terjemah'],
    img: '/gambar/bendera/ru.webp',
    s2: 0,
  },
  {
    c: 'CA',
    n: 'Kanada',
    bea: 'Lester B. Pearson',
    d: ['paspor', 'rapor', 'esai', 'nomin'],
    img: '/gambar/bendera/ca.webp',
    s2: 0,
  },
  {
    c: 'TW',
    n: 'Taiwan',
    bea: 'Taiwan Scholarship',
    d: ['form', 'paspor', 'akta', 'ijazah', 'rapor', 'terjemah', 'rekom', 'bahasa', 'loa'],
    img: '/gambar/bendera/tw.webp',
    s2: 0,
  },
  {
    c: 'FI',
    n: 'Finlandia',
    bea: 'Beasiswa kampus Finlandia',
    d: ['paspor', 'ijazah', 'rapor', 'terjemah', 'sat'],
    img: '/gambar/bendera/fi.webp',
    s2: 0,
  },
  {
    c: 'NL',
    n: 'Belanda',
    bea: 'NL Scholarship',
    d: ['paspor', 'ijazah', 'rapor', 'terjemah', 'bahasa'],
    img: '/gambar/bendera/nl.webp',
    s2: 0,
  },
  {
    c: 'AU',
    n: 'Australia',
    bea: 'Australia Awards',
    d: ['paspor', 's1', 'bahasa'],
    img: '/gambar/bendera/au.webp',
    s2: 1,
  },
  {
    c: 'NO',
    n: 'Norwegia',
    bea: 'Erasmus Mundus dan beasiswa kampus',
    d: ['paspor', 's1', 'bahasa', 'dana'],
    img: '/gambar/bendera/no.webp',
    s2: 1,
  },
  {
    c: 'CH',
    n: 'Swiss',
    bea: 'Beasiswa ETH, EPFL, dan pemerintah Swiss',
    d: ['paspor', 's1', 'bahasa'],
    img: '/gambar/bendera/ch.webp',
    s2: 1,
  },
  {
    c: 'CO',
    n: 'Kolombia',
    bea: 'Beca Colombia',
    d: ['paspor', 's1', 'kerja', 'loa'],
    img: '/gambar/bendera/co.webp',
    s2: 1,
  },
];

export const DOKUMEN: Record<string, [nama: string, keterangan: string]> = {
  paspor: ['Paspor', 'Masih berlaku lama, minimal setahun lebih aman'],
  ktp: ['KTP atau kartu pelajar', ''],
  foto: ['Pasfoto terbaru', 'Latar polos, siapkan file dan cetak'],
  akta: ['Akta kelahiran dan KK', ''],
  ijazah: ['Ijazah atau surat keterangan lulus', 'Fotokopi dilegalisir sekolah'],
  rapor: ['Rapor semua semester', 'Fotokopi dilegalisir sekolah'],
  terjemah: ['Terjemahan resmi ijazah dan rapor', 'Lewat penerjemah tersumpah'],
  rekom: ['Surat rekomendasi guru', 'Bertanda tangan dan bercap sekolah'],
  esai: ['Esai motivasi atau rencana studi', 'Tulis dalam bahasa Inggris'],
  bahasa: ['Sertifikat bahasa', 'IELTS, TOEFL, atau bahasa negara tujuan'],
  form: ['Formulir pendaftaran', 'Unduh dari situs resminya'],
  sehat: ['Surat keterangan sehat', 'Dari dokter atau rumah sakit'],
  skck: ['SKCK', 'Dari kepolisian, berlaku 6 bulan'],
  akred: ['Surat akreditasi sekolah', 'Minta ke tata usaha'],
  csca: ['Nilai tes CSCA', 'Tes masuk kampus China'],
  sat: ['Nilai SAT atau ACT', ''],
  loa: ['Surat penerimaan dari kampus', 'Atau surat pra-penerimaan'],
  dana: ['Bukti dana jaminan', 'Rekening khusus untuk visa'],
  nomin: ['Surat pencalonan sekolah', 'Satu sekolah satu siswa'],
  ortu: ['Bukti kewarganegaraan orang tua', 'Misalnya KTP dan KK'],
  apos: ['Apostille ijazah', 'Pengesahan dokumen di Kemenkum'],
  s1: ['Ijazah dan transkrip S1', ''],
  kerja: ['Bukti pengalaman kerja', 'Minimal 1 tahun'],
};

export const TUTUP: Partial<Record<string, string>> = {
  HU: '15 Januari 2027',
  FI: '22 Januari 2027',
  CN: '14 Februari 2027',
  BN: '15 Februari 2027',
  TR: '20 Februari 2027',
  TW: '15 Maret 2027',
};

export const KELAS = ['Kelas 10', 'Kelas 11', 'Kelas 12', 'Sudah lulus'];
export const MAKS_FOKUS = 3;
