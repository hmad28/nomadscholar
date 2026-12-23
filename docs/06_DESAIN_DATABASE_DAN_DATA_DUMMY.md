# 06. DESAIN DATA (SKEMA & LOCALSTORAGE) + DATA DUMMY

Proyek ini tidak memakai backend. "Database"-nya berupa **skema TypeScript yang ketat** di `src/data/` dan state persisten di `localStorage`. Semua data peluang dan biaya hidup adalah **data contoh (fiktif)** dan wajib diberi label itu di UI.

## 1. Relasi Data

```mermaid
erDiagram
    COUNTRY ||--|| OPPORTUNITY : "1 peluang contoh per negara"
    OPPORTUNITY ||--|{ ACTION_TRACK : "3 track (1 per kategori)"
    ACTION_TRACK ||--|{ TRACK_STEP : "3-4 langkah"
    COUNTRY ||--|{ CULTURE_SCENARIO : "Culture Coach"
    SQUAD }o--|| OPPORTUNITY : "target bersama"
    USER_STATE }o--o| SQUAD : "joinedSquadId"
    USER_STATE }o--o{ ACTION_TRACK : "completedTrackIds"
    USER_STATE }o--o{ OPPORTUNITY : "bookmarkedOpportunityIds"
```

## 2. Skema TypeScript (`src/types/index.ts`)

```typescript
export type Language = 'id' | 'en';
export type Category = 'technology' | 'language' | 'leadership';
export type Difficulty = 'easy' | 'medium' | 'hard';
export type CountryCode = 'ID' | 'JP' | 'GB' | 'SG';
export type OpportunityType = 'scholarship' | 'exchange' | 'competition';
export type TrackWidget = 'cost-calculator' | 'culture-coach';

export interface LocalizedText {
  id: string;
  en: string;
}

export interface Country {
  code: CountryCode;
  name: LocalizedText;
  city: string;
  currency: string;
  exchangeRateToIDR: number;      // contoh, bukan kurs resmi
  monthlyCost: {                  // dalam mata uang lokal, gaya hidup "normal"
    accommodation: number;
    food: number;
    transport: number;
  };
  phrases: Phrase[];              // frasa penting Culture Coach
  mapPosition: { x: number; y: number }; // posisi pin di Peta Peluang (persentase 0-100)
}

export interface Phrase {
  text: string;                   // dalam bahasa lokal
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
  title: LocalizedText;           // nama fiktif + label "(contoh)"
  summary: LocalizedText;
  trackIds: string[];             // 3 Action Track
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
  stampLabel: string;             // teks pendek di Visa Stamp, mis. "BUDGET"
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
  weeklyGrowth: number;           // untuk ringkasan pengurus
}

export interface UserState {
  profile: { name: string; school: string; interests: Category[] } | null;
  language: Language;
  joinedSquadId: string | null;
  completedTrackIds: Record<string, string>;  // trackId -> tanggal ISO selesai
  checkedStepIds: Record<string, string[]>;   // trackId -> stepId[]
  bookmarkedOpportunityIds: string[];
  completedChecklistIds: string[];
}

export interface ChecklistItem {
  id: string;
  label: LocalizedText;
}
```

## 3. Data Dummy Wajib

### 3.1 Empat Peluang (`src/data/opportunities.ts`)

| ID | Negara | Jenis | Judul (fiktif) |
| :--- | :-: | :--- | :--- |
| `opp-jp-exchange` | JP | Exchange | Tokyo Youth Exchange Semester (contoh) |
| `opp-gb-scholarship` | GB | Scholarship | UK STEM Summer Scholarship (contoh) |
| `opp-sg-competition` | SG | Competition | ASEAN Youth Innovation Challenge (contoh) |
| `opp-id-camp` | ID | Exchange | Nusantara Global Leaders Camp (contoh) |

### 3.2 Dua Belas Action Track (`src/data/tracks.ts`)

Satu track per kategori di setiap peluang, total **12** (brief minta minimal 9).

| Peluang | Technology | Language | Leadership |
| :--- | :--- | :--- | :--- |
| **JP Exchange** | `tech-jp-budget`: Simulasi Biaya Hidup Tokyo (Medium, 20 mnt, 150 XP, *cost-calculator*) | `lang-jp-greetings`: Kuasai 3 Sapaan & Etika Membungkuk (Easy, 15 mnt, 100 XP, *culture-coach*) | `lead-jp-team`: Manajemen Waktu Tim Lintas Zona Waktu (Medium, 25 mnt, 150 XP) |
| **GB Scholarship** | `tech-gb-tracker`: Filter Beasiswa STEM di Tracker (Hard, 45 mnt, 200 XP) | `lang-gb-email`: Draf Email Sopan ke Panitia (Medium, 30 mnt, 150 XP, *culture-coach*) | `lead-gb-mentor`: Checklist Persiapan untuk Adik Kelas (Easy, 20 mnt, 100 XP) |
| **SG Competition** | `tech-sg-safety`: Riset Keamanan Digital Pelajar (Medium, 25 mnt, 150 XP) | `lang-sg-slang`: Formal English vs Singlish (Easy, 15 mnt, 100 XP, *culture-coach*) | `lead-sg-sdg`: Pilih 1 Masalah SDG untuk Lomba (Hard, 50 mnt, 200 XP) |
| **ID Camp** | `tech-id-portfolio`: Halaman CV Digital Sederhana (Easy, 30 mnt, 100 XP) | `lang-id-pitch`: Perkenalkan Sekolahmu dalam B. Inggris 1 Menit (Hard, 40 mnt, 200 XP) | `lead-id-community`: Rancang Aksi Bersih Lingkungan (Medium, 45 mnt, 150 XP, *cost-calculator* untuk anggaran aksi) |

### 3.3 Data lain
- `countries.ts`: 4 negara di atas, masing-masing minimal **3 frasa**.
- `culture.ts`: minimal **2 skenario per negara** (total 8), masing-masing 2–3 pilihan + umpan balik.
- `squads.ts`: **5–6 squad** lintas sekolah/negara, masing-masing dengan target peluang.
- `checklist.ts`: 6 dokumen global (paspor, CV, esai motivasi, sertifikat bahasa, surat rekomendasi, izin orang tua).
- `translations.ts`: kamus seluruh teks UI ID/EN.

## 4. `localStorage`
- **Key:** `nomadscholar_state_v1`, berisi satu objek `UserState`.
- Dibaca dengan `try/catch` + validasi bentuk data. Jika rusak, kembali ke state default tanpa crash (lihat dok. 08).
- XP, rank, progres kategori, Readiness Score, dan skor squad **tidak disimpan**. Semuanya dihitung dari `UserState` + data statis.
