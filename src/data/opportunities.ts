import type { Opportunity } from '../types';

export const opportunities: Opportunity[] = [
  {
    id: 'opp-jp-exchange',
    type: 'exchange',
    countryCode: 'JP',
    title: {
      id: 'Tokyo Youth Exchange Semester (contoh)',
      en: 'Tokyo Youth Exchange Semester (sample)',
    },
    summary: {
      id: 'Program pertukaran remaja yang membantu pelajar mengenal sekolah, budaya, dan kehidupan sehari-hari di Tokyo.',
      en: 'A youth exchange programme for students to learn about schools, culture, and daily life in Tokyo.',
    },
    trackIds: ['tech-jp-budget', 'lang-jp-greetings', 'lead-jp-team'],
  },
  {
    id: 'opp-gb-scholarship',
    type: 'scholarship',
    countryCode: 'GB',
    title: {
      id: 'UK STEM Summer Scholarship (contoh)',
      en: 'UK STEM Summer Scholarship (sample)',
    },
    summary: {
      id: 'Program musim panas STEM untuk melatih riset, komunikasi, dan persiapan aplikasi beasiswa.',
      en: 'A summer STEM programme focused on research, communication, and scholarship applications.',
    },
    trackIds: ['tech-gb-tracker', 'lang-gb-email', 'lead-gb-mentor'],
  },
  {
    id: 'opp-sg-competition',
    type: 'competition',
    countryCode: 'SG',
    title: {
      id: 'ASEAN Youth Innovation Challenge (contoh)',
      en: 'ASEAN Youth Innovation Challenge (sample)',
    },
    summary: {
      id: 'Ajang inovasi pelajar ASEAN untuk membangun ide yang menjawab kebutuhan masyarakat dan tujuan pembangunan berkelanjutan.',
      en: 'An ASEAN youth innovation challenge for ideas that address community needs and sustainable development goals.',
    },
    trackIds: ['tech-sg-safety', 'lang-sg-slang', 'lead-sg-sdg'],
  },
  {
    id: 'opp-id-camp',
    type: 'exchange',
    countryCode: 'ID',
    title: {
      id: 'Nusantara Global Leaders Camp (contoh)',
      en: 'Nusantara Global Leaders Camp (sample)',
    },
    summary: {
      id: 'Kemah kepemimpinan lintas daerah untuk mempraktikkan kerja tim, komunikasi, dan aksi lingkungan nyata.',
      en: 'A cross-region leadership camp for practising teamwork, communication, and practical environmental action.',
    },
    trackIds: ['tech-id-portfolio', 'lang-id-pitch', 'lead-id-community'],
  },
];
