import type { Country } from '../types';

export const countries: Country[] = [
  {
    code: 'ID',
    name: { id: 'Indonesia', en: 'Indonesia' },
    city: 'Jakarta',
    currency: 'IDR',
    exchangeRateToIDR: 1,
    monthlyCost: { accommodation: 3500000, food: 1800000, transport: 700000 },
    phrases: [
      { text: 'Selamat pagi', pronunciation: 'se-lamat pa-gi', meaning: { id: 'Sapaan untuk pagi hari', en: 'Greeting used in the morning' } },
      { text: 'Terima kasih', pronunciation: 'te-ri-ma ka-sih', meaning: { id: 'Ungkapan terima kasih', en: 'Thank you' } },
      { text: 'Boleh saya bertanya?', pronunciation: 'bo-leh sa-ya ber-ta-nya', meaning: { id: 'Permintaan sopan untuk bertanya', en: 'May I ask a question?' } },
    ],
    mapPosition: { x: 64, y: 68 },
  },
  {
    code: 'JP',
    name: { id: 'Jepang', en: 'Japan' },
    city: 'Tokyo',
    currency: 'JPY',
    exchangeRateToIDR: 108,
    monthlyCost: { accommodation: 45000, food: 35000, transport: 8000 },
    phrases: [
      { text: 'Ohayou gozaimasu', pronunciation: 'o-ha-yoh go-zai-mas', meaning: { id: 'Selamat pagi', en: 'Good morning' } },
      { text: 'Arigatou gozaimasu', pronunciation: 'a-ri-ga-toh go-zai-mas', meaning: { id: 'Terima kasih', en: 'Thank you' } },
      { text: 'Sumimasen', pronunciation: 'su-mi-ma-sen', meaning: { id: 'Maaf atau permisi', en: 'Excuse me or sorry' } },
    ],
    mapPosition: { x: 82, y: 37 },
  },
  {
    code: 'GB',
    name: { id: 'Inggris', en: 'United Kingdom' },
    city: 'London',
    currency: 'GBP',
    exchangeRateToIDR: 20500,
    monthlyCost: { accommodation: 650, food: 240, transport: 150 },
    phrases: [
      { text: 'Good morning', pronunciation: 'good mor-ning', meaning: { id: 'Selamat pagi', en: 'Good morning' } },
      { text: 'Could you repeat that, please?', pronunciation: 'kud yu ri-piit dat, pliiz', meaning: { id: 'Bisakah Anda mengulangnya?', en: 'Could you repeat that, please?' } },
      { text: 'Thank you for your help', pronunciation: 'thengk yu for yor help', meaning: { id: 'Terima kasih atas bantuan Anda', en: 'Thank you for your help' } },
    ],
    mapPosition: { x: 43, y: 31 },
  },
  {
    code: 'SG',
    name: { id: 'Singapura', en: 'Singapore' },
    city: 'Singapore',
    currency: 'SGD',
    exchangeRateToIDR: 11500,
    monthlyCost: { accommodation: 900, food: 300, transport: 100 },
    phrases: [
      { text: 'Good morning', pronunciation: 'good mor-ning', meaning: { id: 'Selamat pagi', en: 'Good morning' } },
      { text: 'Can you help me?', pronunciation: 'ken yu help mi', meaning: { id: 'Bisakah Anda membantu saya?', en: 'Can you help me?' } },
      { text: 'Thank you', pronunciation: 'thengk yu', meaning: { id: 'Terima kasih', en: 'Thank you' } },
    ],
    mapPosition: { x: 69, y: 58 },
  },
];
