import type { ChecklistItem } from '../types';

export const checklist: ChecklistItem[] = [
  {
    id: 'paspor',
    label: {
      id: 'Cek masa berlaku paspor sesuai ketentuan tujuan (sering kali minimal 6 bulan)',
      en: 'Check passport validity against destination rules (often at least 6 months)',
    },
  },
  {
    id: 'cv',
    label: {
      id: 'CV satu halaman dalam Bahasa Inggris',
      en: 'One-page CV in English',
    },
  },
  {
    id: 'essay',
    label: {
      id: 'Esai motivasi sudah selesai',
      en: 'Motivation essay is ready',
    },
  },
  {
    id: 'language',
    label: {
      id: 'Sertifikat atau skor tes bahasa tersedia',
      en: 'Language certificate or test score is available',
    },
  },
  {
    id: 'recommendation',
    label: {
      id: 'Surat rekomendasi dari guru tersedia',
      en: 'Teacher recommendation letter is available',
    },
  },
  {
    id: 'parent-consent',
    label: {
      id: 'Izin orang tua sudah ditulis',
      en: 'Written parental consent is ready',
    },
  },
];
