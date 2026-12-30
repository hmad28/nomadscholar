/**
 * Kontrak tipe data utama NomadScholar (mengacu ke docs/06_DESAIN_DATABASE_DAN_DATA_DUMMY.md).
 * Perubahan pada file ini wajib disepakati tim (Malik, Shilah, Alghifary) karena dipakai lintas modul.
 */

export type Language = 'id' | 'en';
export type Category = 'technology' | 'language' | 'leadership';
export type Difficulty = 'easy' | 'medium' | 'hard';
export type CountryCode = 'ID' | 'JP' | 'GB' | 'SG';
export type OpportunityType = 'scholarship' | 'exchange' | 'competition';
export type TrackWidget = 'cost-calculator' | 'culture-coach';

/** Teks dwibahasa wajib untuk seluruh konten yang tampil di UI. */
export interface LocalizedText {
  id: string;
  en: string;
}

export interface Country {
  code: CountryCode;
  name: LocalizedText;
  city: string;
  currency: string;
  /** Kurs contoh ke IDR, bukan kurs resmi pasar. */
  exchangeRateToIDR: number;
  /** Estimasi biaya bulanan dalam mata uang lokal untuk gaya hidup "normal". */
  monthlyCost: {
    accommodation: number;
    food: number;
    transport: number;
  };
  /** Frasa penting untuk Culture Coach dan Frasa Hari Ini. */
  phrases: Phrase[];
  /** Koordinat pin negara pada SVG Peta Peluang dalam persentase (x: 0-100, y: 0-100). */
  mapPosition: { x: number; y: number };
}

export interface Phrase {
  /** Teks frasa dalam bahasa lokal negara tujuan. */
  text: string;
  pronunciation: string;
  meaning: LocalizedText;
}

export interface CultureScenario {
  id: string;
  countryCode: CountryCode;
  situation: LocalizedText;
  options: { text: LocalizedText; correct: boolean; feedback: LocalizedText }[];
}

export interface Opportunity {
  id: string;
  type: OpportunityType;
  countryCode: CountryCode;
  /** Nama peluang fiktif, wajib disertai label "(contoh)". */
  title: LocalizedText;
  summary: LocalizedText;
  /** Daftar 3 ID Action Track (1 per kategori) yang terkait dengan peluang ini. */
  trackIds: string[];
}

export interface TrackStep {
  id: string;
  text: LocalizedText;
}

export interface ActionTrack {
  id: string;
  opportunityId: string;
  category: Category;
  difficulty: Difficulty;
  durationMinutes: number;
  xp: number;
  title: LocalizedText;
  objective: LocalizedText;
  /** Teks singkat pada Visa Stamp (maks. 7 huruf, mis. "BUDGET"). */
  stampLabel: string;
  widget?: TrackWidget;
  steps: TrackStep[];
}

export interface Squad {
  id: string;
  name: string;
  schools: string[];
  targetOpportunityId: string;
  baseXp: number;
  memberCount: number;
  /** Data contoh pertumbuhan mingguan untuk ringkasan pengurus. */
  weeklyGrowth: number;
}

/** State persisten pengguna di localStorage (`nomadscholar_state_v1`). Nilai turunan dihitung di utils/. */
export interface UserState {
  profile: { name: string; school: string; interests: Category[] } | null;
  language: Language;
  joinedSquadId: string | null;
  /** Peta trackId -> tanggal selesai dalam format ISO. */
  completedTrackIds: Record<string, string>;
  /** Peta trackId -> daftar stepId yang sudah dicentang. */
  checkedStepIds: Record<string, string[]>;
  bookmarkedOpportunityIds: string[];
  completedChecklistIds: string[];
}

export interface ChecklistItem {
  id: string;
  label: LocalizedText;
}
