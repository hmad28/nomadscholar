# 06. DESAIN DATABASE (SKEMA DATA & LOCALSTORAGE)

Karena proyek ini tidak menggunakan backend, "database" kita dirancang menggunakan **skema TypeScript yang ketat** di folder `src/data/` dan state persisten di `localStorage`.

## 1. Skema TypeScript (`src/types/index.ts`)

```typescript
export type Language = 'id' | 'en';
export type MissionCategory = 'technology' | 'language' | 'leadership';
export type Difficulty = 'easy' | 'medium' | 'hard';
export type CountryCode = 'ID' | 'JP' | 'GB' | 'SG';

export interface LocalizedText {
  id: string;
  en: string;
}

export interface MissionStep {
  id: string;
  text: LocalizedText;
}

export interface Mission {
  id: string;
  title: LocalizedText;
  description: LocalizedText;
  objective: LocalizedText;
  category: MissionCategory;
  countryCode: CountryCode;
  difficulty: Difficulty;
  durationMinutes: number;
  points: number;
  stampLabel: string;
  stampColor: string;
  hasCostCalculator?: boolean;
  steps: MissionStep[];
}

export interface CountryInfo {
  code: CountryCode;
  name: LocalizedText;
  currency: string;
  exchangeRateToIDR: number;
  monthlyCost: {
    accommodation: number; // dalam mata uang lokal
    food: number;
    transport: number;
  };
  phraseCard: {
    phrase: string;
    pronunciation: string;
    meaning: LocalizedText;
    etiquetteTip: LocalizedText;
  };
}

export interface Team {
  id: string;
  name: string;
  schools: string[];
  basePoints: number;
  memberCount: number;
  badgeIcon: string;
}

export interface UserState {
  name: string;
  school: string;
  language: Language;
  joinedTeamId: string | null;
  completedMissionIds: string[];
  completedChecklistIds: string[];
  checkedStepIds: Record<string, string[]>; // key: missionId
}
```

## 2. Daftar 12 Misi Dummy Wajib (`src/data/missions.ts`)
Siapkan 12 misi (4 per kategori) agar filter selalu penuh dan terasa nyata:

**Kategori: Technology (4 Misi)**
1. `tech-jp-budget`: Simulasi Biaya Hidup Tokyo (JP, Medium, 20 mnt, 150 XP) — *aktifkan kalkulator biaya*.
2. `tech-id-portfolio`: Buat Halaman CV Digital Sederhana (ID, Easy, 30 mnt, 100 XP).
3. `tech-sg-safety`: Riset Keamanan Digital Pelajar di Singapura (SG, Medium, 25 mnt, 150 XP).
4. `tech-gb-scholarship`: Filter Beasiswa STEM Inggris di Tracker (GB, Hard, 45 mnt, 200 XP).

**Kategori: Language (4 Misi)**
5. `lang-jp-greetings`: Kuasai 3 Sapaan & Etika Membungkuk Jepang (JP, Easy, 15 mnt, 100 XP).
6. `lang-gb-email`: Susun Draf Email Sopan ke Panitia Exchange (GB, Medium, 30 mnt, 150 XP).
7. `lang-sg-slang`: Pahami Perbedaan Formal English & Singlish (SG, Easy, 15 mnt, 100 XP).
8. `lang-id-pitch`: Perkenalkan Sekolahmu dalam Bahasa Inggris 1 Menit (ID, Hard, 40 mnt, 200 XP).

**Kategori: Leadership (4 Misi)**
9. `lead-id-community`: Rancang Aksi Bersih Lingkungan Sekolah (ID, Medium, 45 mnt, 150 XP).
10. `lead-jp-team`: Simulasi Manajemen Waktu Tim Lintas Zona Waktu (JP, Medium, 25 mnt, 150 XP).
11. `lead-sg-sdg`: Identifikasi 1 Masalah SDG untuk Lomba Esai (SG, Hard, 50 mnt, 200 XP).
12. `lead-gb-mentor`: Buat Checklist Persiapan Exchange untuk Adik Kelas (GB, Easy, 20 mnt, 100 XP).