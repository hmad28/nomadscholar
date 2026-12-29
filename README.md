# NomadScholar

> **Find Your Opportunity. Build Your Readiness.** / *Temukan Peluangmu. Bangun Kesiapanmu.*

NomadScholar adalah **Global Opportunity Hub** untuk pelajar SMA/SMK/MA. Pelajar menemukan peluang **beasiswa, exchange, dan lomba internasional** lewat peta interaktif, lalu menyiapkan diri lewat **Action Track** berkategori *Technology, Language, Leadership*. Setiap track yang selesai memberi **Visa Stamp** dan XP, menaikkan **Readiness Score** di **Scholar Dossier**, dan menambah skor **Study Squad** lintas sekolah.

Dibangun untuk studi kasus **Explorer Passport** dari **Young Explorers Network (YEN)** pada **Web Design & Development Competition, IDN International Festival 2026**, dengan tema *Young Innovators, Global Explorers*.

> **Status Saat Ini (29 Desember 2026 — H-1 Deadline 30 Des):** **Desain v2 (`src/desain/Aplikasi.tsx` + Globe 3D 60 FPS dengan tiang bendera berkibar 17 ibu kota, awan melengkung saat zoom, & globe 3D interaktif di halaman Masuk + `ID | EN` penuh + Kalkulator 15 negara + Checklist catatan + tombol Keluar + loading portal + footer modern + animasi entrance + 5 gambar Meta OG) + fondasi backend Neon (`api/**`) + `M5`/`S5`/`A5` bag. 1 sudah di `main` (20 file, 113/113 tes LULUS)!** Lanjut Tahap 5 Bag. 2 di **[docs/TASK_BOARD.md](docs/TASK_BOARD.md)**: **Shilah** (proofread `inggris.ts` + `riset.md` + screenshot live URL), **Malik** (deploy Vercel + cek OG WhatsApp + sambung/cut-off Neon + live URL & screenshot di README), dan **Alghifary** (QA HP asli & 3 browser termasuk geser globe di `/masuk` + 60 FPS mobile + `TEST_REPORT.md`).

| | |
| :--- | :--- |
| **Status** | Sprint Tahap 5 (v2 + **`ID \| EN`** + Kalkulator 15 Negara + Mobile 60 FPS + OG per Halaman + API) · **20 file, 113/113 tes LULUS** · **deadline 30 Des 2026** |
| **Live URL** | [https://nomadscholar.vercel.app/](https://nomadscholar.vercel.app/) |
| **Tech stack** | Vite · React · TypeScript · Three.js (Globe 3D) · Tailwind CSS · react-router-dom · Vercel Functions · Neon Postgres |
| **Backend** | Opsional Vercel Serverless Functions + Neon Postgres (`api/**`, lihat `docs/11_BACKEND_DAN_API.md`) + fallback `localStorage` |
| **Tim** | Malik Ibrahim · Shilah · Alghifary |
| **Tech Lead / Pengawas** | Hammad (review & merge, tidak menulis kode) |

---

## Mulai dari Mana? & Status Tugas (Hammad, Malik, Shilah & Alghifary)

Tim memakai sistem **1 tugas pada 1 waktu dengan Gerbang ACC Hammad** supaya tidak ada yang bingung mulai dari mana dan tidak ada kerjaan yang bentrok:

1. **Buka [docs/TASK_BOARD.md](docs/TASK_BOARD.md)** untuk melihat 1 tugasmu yang berstatus `🟡 SIAP DIKERJAKAN` atau `🔴 REVISI`.
2. **Jangan kerjakan tugas yang masih `🔒 TERKUNCI`.** Tunggu tugas sebelumnya di-ACC Hammad (`✅ DISETUJUI HAMMAD`) dan kunci dibuka.
3. **Jika memakai AI Agent:** Agent otomatis menanyakan identitasmu (**Hammad / Malik / Shilah / Alghifary**), membaca `docs/TASK_BOARD.md`, hanya mengerjakan 1 tugas terbuka di area file milikmu, menjalankan `typecheck`/`lint`/`test`/`build`, lalu berhenti dan menyiapkan laporan setor untuk dicek Hammad.

```mermaid
flowchart LR
  H0["1. Hammad: H0 Dokumen & Board"] --> Open1["Buka Kunci M1, S1, A1"]
  Open1 --> Work["2. Malik / Shilah / Alghifary kerjakan 1 tugas"]
  Work --> ACC["3. Wajib Cek & ACC Hammad"]
  ACC -->|Revisi| Fix["Perbaiki Tugas yang Sama"]
  Fix --> ACC
  ACC -->|ACC + Merge main| Next["4. Buka Tahap Berikutnya (M2, S2, A2 -> dst.)"]
```

| Anggota | Tugas Aktif Sekarang | Fokus Kerja |
| :--- | :--- | :--- |
| **Hammad** *(Tech Lead & Pengawas)* | **`H5`** `🔵 SEDANG DIKERJAKAN` *(v2 lengkap + 113/113 tes di `main`)* | Seluruh UX Negara/Checklist/Tim, Kalkulator 15 negara (rumus tim), mobile 60 FPS, tiang bendera 3D + awan zoom + globe interaktif `/masuk`, tombol Keluar, dan 5 gambar OG sudah lulus penuh di `main` (20 file, 113/113 tes). Memantau proofread `inggris.ts`, deploy Vercel + cek OG WhatsApp, dan QA HP asli sebelum tutup `H5`. |
| **Malik Ibrahim** *(Fondasi & Explore)* | **`M5`** `🔵 SEDANG DIKERJAKAN` *(Bag. 2 pada v2)* | `git pull origin main`, deploy live URL Vercel (cek preview OG WhatsApp tiap halaman & set `SITE_URL` bila domain kustom), putuskan sambung/cut-off Neon (30 Des 12.00 WIB), lalu update `README.md` (live URL + screenshot asli). |
| **Shilah** *(Konten, Bahasa & Cerita)* | **`S5`** `🔵 SEDANG DIKERJAKAN` *(Bag. 2 pada v2 — proofread `inggris.ts`)* | `git pull origin main`, baca ulang & perbaiki terjemahan Inggris di `src/desain/data/inggris.ts` + `src/desain/bahasa.ts`, lengkapi wawancara nyata di `docs/proposal/riset.md`, dan ambil screenshot 375px/1280px (ID & EN) dari live URL. |
| **Alghifary** *(State, Gamifikasi & Kualitas)* | **`A5`** `🔵 SEDANG DIKERJAKAN` *(Bag. 1 ✅ PR #16; lanjut Bag. 2 pada v2)* | `git pull origin main`, uji performa Globe 3D (60 FPS) + kalkulator 15 negara + tulis catatan checklist + `ID \| EN` di 3 browser & HP asli, sambungkan `rencana.ts` ↔ `api.me` bila Neon diaktifkan, dan perbarui `docs/TEST_REPORT.md`. |

---

## Daftar isi

1. [Dari studi kasus ke inovasi](#1-dari-studi-kasus-ke-inovasi)
2. [Masalah dan solusi](#2-masalah-dan-solusi)
3. [Pemetaan fitur wajib brief](#3-pemetaan-fitur-wajib-brief)
4. [Sitemap](#4-sitemap)
5. [Alur pengguna](#5-alur-pengguna)
6. [Arsitektur dan state](#6-arsitektur-dan-state)
7. [Model data](#7-model-data)
8. [Struktur folder](#8-struktur-folder)
9. [Menjalankan secara lokal](#9-menjalankan-secara-lokal)
10. [Tim dan pembagian tugas](#10-tim-dan-pembagian-tugas)
11. [Timeline](#11-timeline)
12. [Alur kerja Git](#12-alur-kerja-git)
13. [Dokumentasi lengkap](#13-dokumentasi-lengkap)
14. [Penggunaan AI](#14-penggunaan-ai)

---

## 1. Dari studi kasus ke inovasi

Brief YEN meminta website tempat pelajar *mengambil misi, menyelesaikannya, dan mengumpulkan stempel di paspor digital*. Kami tidak membuat ulang paspor apa adanya. Kami bertanya dulu: **misi itu untuk mengejar apa?**

```mermaid
flowchart LR
    B["Brief YEN<br/>misi → stempel → paspor"] --> Q{"Misi untuk<br/>tujuan apa?"}
    Q --> O["Peluang global nyata<br/>beasiswa · exchange · lomba"]
    O --> T["Action Track<br/>Tech · Language · Leadership"]
    T --> S["Visa Stamp + XP"]
    S --> R["Readiness Score<br/>di Scholar Dossier"]
    S --> SQ["Skor Study Squad"]
```

Dua fitur yang **tidak ada di brief** menjadi pembeda utama:
- **Peta Peluang Interaktif:** klik negara untuk langsung melihat peluang dan ringkasan biaya hidupnya.
- **Kalkulator Biaya Hidup:** estimasi tempat tinggal, makan, dan transport per bulan, dibandingkan dengan tunjangan beasiswa.

## 2. Masalah dan solusi

```mermaid
flowchart LR
    subgraph Masalah["Masalah YEN"]
        M1["Bingung mulai dari mana"]
        M2["Terhalang bahasa & budaya"]
        M3["Kontribusi tidak terlihat"]
    end
    subgraph Solusi["NomadScholar"]
        S1["Peta Peluang + Action Track<br/>terurut, berkategori, ada estimasi waktu"]
        S2["UI ID/EN real-time<br/>+ Culture Coach"]
        S3["Scholar Dossier, Visa Stamp,<br/>Readiness Score + Study Squad"]
    end
    M1 --> S1
    M2 --> S2
    M3 --> S3
    S1 -.-> T1(["Technology"])
    S2 -.-> T2(["Language"])
    S3 -.-> T3(["Leadership"])
```

## 3. Pemetaan fitur wajib brief

| Fitur wajib brief | Implementasi NomadScholar | Halaman |
| :--- | :--- | :--- |
| **1. Daftar Misi** (min. 9, 3 kategori, cari/filter, kesulitan, estimasi waktu) | **Explore:** 4 Peluang × 3 Action Track = **12 track**, dengan search + filter kategori, kesulitan, negara, jenis peluang | `/explore` |
| **2. Detail Misi** (tujuan, langkah, tandai selesai) | **Detail Action Track:** checklist langkah, Kalkulator Biaya Hidup / Culture Coach, tombol *Claim Visa Stamp* | `/tracks/:id` |
| **3. Paspor Digital** (stempel, total poin, progres per kategori) | **Scholar Dossier:** koleksi **Visa Stamp**, total XP, progres per kategori, **Readiness Score**, checklist dokumen | `/dossier` |
| **4. Dua Bahasa** + fitur belajar bahasa | Toggle **ID / EN** tanpa reload + **Culture Coach** (skenario etika & frasa) + Frasa Hari Ini | global |
| **5. Papan Tim** (tim lintas sekolah, peringkat poin) | **Study Squad:** gabung squad lintas sekolah dengan target peluang bersama + **Squad Leaderboard** | `/squads` |
| Nilai tambah: dashboard pengurus, aksesibilitas, offline | Ringkasan pengurus (opsional), kontras/label/keyboard, `localStorage` | `/admin` |

Culture Coach berbasis data terkurasi dan **tidak diklaim sebagai AI**. Semua data peluang dan biaya hidup adalah **data contoh** dan diberi label begitu di UI.

## 4. Sitemap

```mermaid
flowchart TD
    Home["/ Beranda<br/>Peta Peluang · Frasa Hari Ini"]
    Explore["/explore<br/>Peluang & Action Track"]
    Track["/tracks/:id<br/>Detail Action Track"]
    Dossier["/dossier<br/>Scholar Dossier"]
    Squads["/squads<br/>Study Squad"]
    About["/about<br/>Tentang YEN"]

    Home -- "klik negara" --> Explore --> Track
    Home --> Dossier
    Home --> Squads
    Home --> About
    Track -- "Claim Visa Stamp" --> Dossier
    Dossier -- "Gabung squad" --> Squads

    subgraph Global["Selalu tampil"]
        Nav["Navbar: logo, menu, toggle ID/EN, XP mini"]
        Bottom["Bottom nav (mobile)"]
    end
```

## 5. Alur pengguna

Alur 5 langkah dari brief (**Masuk → Pilih → Kerjakan → Dapat stempel → Lihat progres**) tetap utuh dan **wajib bisa didemokan**:

```mermaid
journey
    title Perjalanan seorang pelajar di NomadScholar
    section Masuk
      Buka beranda dan lihat peta peluang: 5: Pelajar
      Isi profil dan pilih bahasa: 4: Pelajar
    section Pilih
      Klik Jepang di peta: 5: Pelajar
      Pilih Action Track budget: 5: Pelajar
    section Kerjakan
      Hitung biaya hidup Tokyo: 4: Pelajar
      Centang semua langkah: 4: Pelajar
    section Dapat stempel
      Claim Visa Stamp dan dapat XP: 5: Pelajar
    section Lihat progres
      Cek Readiness Score di Dossier: 5: Pelajar
      Gabung squad dan lihat peringkat: 5: Pelajar, Squad
```

```mermaid
flowchart LR
    A([Buka /]) --> B{Sudah punya<br/>profil?}
    B -- Belum --> C["Onboarding:<br/>nama, sekolah, bahasa, minat"]
    B -- Sudah --> D
    C --> D["Peta Peluang"]
    D --> E["/explore"]
    E --> F["/tracks/:id"]
    F --> G{"Semua langkah<br/>dicentang?"}
    G -- Belum --> F
    G -- Ya --> H["Claim Visa Stamp"]
    H --> I[("localStorage")]
    H --> J["Dossier: stempel, XP,<br/>Readiness naik"]
    J --> K["Squad: skor naik"]
```

## 6. Arsitektur dan state

Tanpa server. Data peluang, track, negara, Culture Coach, dan squad berupa modul TypeScript statis. Progres pengguna tersimpan di satu objek `localStorage` dengan key `nomadscholar_state_v1`. XP, rank, Readiness Score, dan skor squad adalah **derived state** yang dihitung, bukan disimpan.

```mermaid
flowchart TB
    subgraph Browser
        subgraph UI["Pages & Components"]
            P1[HomePage]
            P2[ExplorePage]
            P3[TrackDetailPage]
            P4[DossierPage]
            P5[SquadsPage]
            P6[AboutPage]
        end
        Ctx["AppContext<br/>(state + actions)"]
        Utils["utils/<br/>XP · rank · readiness · squad · kurs"]
        Data["data/<br/>opportunities · tracks · countries<br/>culture · squads · translations"]
        LS[("localStorage<br/>nomadscholar_state_v1")]
    end
    Host["Vercel (hosting statis)"]

    UI -- "baca state / panggil aksi" --> Ctx
    Ctx --> Utils
    UI --> Data
    Ctx -- "save" --> LS
    LS -- "load (try/catch + validasi)" --> Ctx
    Host -- "HTML, JS, CSS" --> Browser
```

Contoh alur saat pelajar menyelesaikan Action Track:

```mermaid
sequenceDiagram
    actor U as Pelajar
    participant D as TrackDetailPage
    participant C as AppContext
    participant S as localStorage
    participant P as DossierPage / SquadsPage

    U->>D: Centang langkah 1..n
    D->>C: toggleStep(trackId, stepId)
    C->>S: simpan checkedStepIds
    U->>D: Klik "Claim Visa Stamp"
    D->>C: completeTrack(trackId)
    C->>C: cek semua langkah selesai
    C->>S: simpan completedTrackIds
    C-->>D: state baru
    D-->>U: animasi Visa Stamp + toast "+XP"
    Note over C,P: XP, progres kategori, Readiness Score,<br/>dan skor squad dihitung ulang
    P->>C: baca state
    C-->>P: angka terbaru
```

**Readiness Score per peluang** = `70% × (track selesai / 3) + 30% × (dokumen tercentang / total dokumen)`

## 7. Model data

Skema TypeScript lengkap ada di [docs/06](docs/06_DESAIN_DATABASE_DAN_DATA_DUMMY.md).

```mermaid
erDiagram
    COUNTRY ||--|| OPPORTUNITY : "1 peluang contoh per negara"
    OPPORTUNITY ||--|{ ACTION_TRACK : "3 track"
    ACTION_TRACK ||--|{ TRACK_STEP : "3-4 langkah"
    COUNTRY ||--|{ CULTURE_SCENARIO : "Culture Coach"
    SQUAD }o--|| OPPORTUNITY : "target bersama"
    USER_STATE }o--o| SQUAD : "joinedSquadId"
    USER_STATE }o--o{ ACTION_TRACK : "completedTrackIds"
    USER_STATE }o--o{ OPPORTUNITY : "bookmarkedOpportunityIds"

    COUNTRY {
        CountryCode code "ID | JP | GB | SG"
        string currency
        number exchangeRateToIDR
        object monthlyCost
    }
    OPPORTUNITY {
        string id
        OpportunityType type "scholarship | exchange | competition"
        LocalizedText title
    }
    ACTION_TRACK {
        string id
        Category category "technology | language | leadership"
        Difficulty difficulty "easy | medium | hard"
        number durationMinutes
        number xp
        string stampLabel
        TrackWidget widget "cost-calculator | culture-coach"
    }
    SQUAD {
        string id
        string name
        number baseXp
        number memberCount
    }
    USER_STATE {
        Language language "id | en"
        string joinedSquadId
    }
```

| Peluang (fiktif) | Technology | Language | Leadership |
| :--- | :--- | :--- | :--- |
| **JP** Tokyo Youth Exchange | Simulasi Biaya Hidup Tokyo | 3 Sapaan & Etika Membungkuk | Kerja Tim Lintas Zona Waktu |
| **GB** UK STEM Summer Scholarship | Filter Beasiswa di Tracker | Email Sopan ke Panitia | Checklist untuk Adik Kelas |
| **SG** ASEAN Youth Innovation Challenge | Riset Keamanan Digital | Formal English vs Singlish | Pilih Masalah SDG |
| **ID** Nusantara Global Leaders Camp | CV Digital Sederhana | Pitch Sekolah 1 Menit | Aksi Bersih Lingkungan |

## 8. Struktur folder

```text
nomadscholar/
├── api/                  # Vercel Serverless Functions (auth, /api/me, /api/threads, /api/react)
├── db/                   # Skema Postgres Neon (schema.sql)
├── docs/                 # Dokumen 00–11, papan tugas, progres, TEST_REPORT.md, AI_USAGE.md, proposal
├── prototype/            # Prototipe klik awal (konsep lama), referensi saja
├── public/               # Aset statis: favicon.svg, apple-touch-icon.png, gambar/ (53), globe/ (bentuk.bin + WebP), og/ (5 gambar 1200×630)
├── skrip/                # Skrip build: geo.json, panggang-globe.mjs, meta-html.ts (OG statis per rute)
├── src/                  # Aplikasi React + TypeScript
│   ├── api/client.ts     # Klien API terpusat ke /api/*
│   ├── desain/           # Aplikasi v2 aktif (Aplikasi.tsx, bahasa.ts, rencana.ts, data/, globe/, halaman/, komponen/)
│   ├── components/       # Komponen arsip v1 ({ui,layout,explore,track,dossier,squad,culture,profile}/)
│   ├── context/          # AppContext v1 (teruji)
│   ├── data/             # Data v1 (teruji)
│   ├── hooks/            # useApp v1
│   ├── pages/            # Halaman arsip v1 (teruji)
│   ├── types/index.ts    # Kontrak tipe data
│   └── utils/            # Utilitas teruji ({cost,format,progress,squads,storage}.ts)
├── DESIGN.md             # Arah desain untuk anti-slop
├── vercel.json           # Rewrite SPA (/((?!api/).*) -> /index.html)
└── README.md
```

## 9. Menjalankan secara lokal

**Aplikasi utama:**

```bash
npm install
npm run dev        # http://localhost:5173
npm run typecheck  # tsc --noEmit
npm run lint       # eslint .
npm test           # vitest run (unit & integration tests)
npm run build      # hasil build di dist/
```

### Tampilan Live (`https://nomadscholar.vercel.app/`)

| Desktop (`1280×900`) | Mobile (`375×812`) |
| :---: | :---: |
| ![Beranda Desktop 1280px](docs/screenshots/beranda-desktop-1280.png) | ![Beranda Mobile 375px](docs/screenshots/beranda-mobile-375.png) |

**Prototipe referensi** (tanpa install):

```bash
cd prototype
python -m http.server 5173     # atau: npx serve .
node --test tests/store.test.mjs
```

## 10. Tim dan pembagian tugas

Setiap anggota memegang satu bagian dari depan sampai belakang: kode, polishing, bab proposal, dan bagiannya di video. Rincian lengkap ada di [docs/10](docs/10_PEMBAGIAN_TUGAS_TIM.md).

> **Mulai kerja di sini:** buka [docs/TASK_BOARD.md](docs/TASK_BOARD.md) untuk tugas aktif kamu (`M1`–`M6`, `S1`–`S6`, `A1`–`A6`), langkah konkretnya, dan checklist ACC Hammad. Aturan main, kepemilikan file, dan anti-slop ada di [docs/TEAM_WORKFLOW.md](docs/TEAM_WORKFLOW.md). AI agent wajib mengikuti [AGENTS.md](AGENTS.md).

```mermaid
flowchart LR
    H(["Hammad<br/>Tech Lead · review & merge"])

    subgraph Malik["Malik Ibrahim · Fondasi & Explore"]
        MA1[Setup Vite/React/TS/Tailwind]
        MA2[Design tokens + komponen UI]
        MA3[Navbar, MobileNav]
        MA4[Peta Peluang + Explore]
        MA5[Detail Action Track]
        MA6[README + Deploy]
    end
    subgraph Shilah["Shilah · Konten, Bahasa & Cerita"]
        SH1[Data peluang, track, negara, squad]
        SH2[translations.ts ID/EN]
        SH3[Culture Coach]
        SH4[Beranda + Tentang YEN]
        SH5[PJ Proposal PDF]
    end
    subgraph Alghifary["Alghifary · State, Gamifikasi & Kualitas"]
        AL1[types + AppContext + localStorage]
        AL2[Readiness Score + utils]
        AL3[CostCalculator + Visa Stamp]
        AL4[Scholar Dossier + Study Squad]
        AL5[Testing lintas browser]
    end

    H -. review .-> Malik
    H -. review .-> Shilah
    H -. review .-> Alghifary
    AL1 == "kontrak types & context" ==> MA5
    SH1 == "data & teks" ==> MA4
    MA4 == "komponen peta" ==> SH4
```

| Anggota | Halaman | Bab proposal | Video | Estimasi |
| :--- | :--- | :--- | :--- | :-: |
| **Malik Ibrahim** | Explore, Detail Action Track, layout, Peta Peluang | 4, 5 | Teknologi + editing | 41 jam |
| **Shilah** | Beranda, Tentang YEN, Culture Coach | 1–3, 6, 9–10 (penanggung jawab PDF) | Naskah + latar belakang | 41 jam |
| **Alghifary** | Scholar Dossier, Study Squad | 7, 8 | Demo live | 41 jam |

**Skill wajib:** [ui-ux-pro-max](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill) · [frontend-expert](https://github.com/sukirman1901/frontend-expert) · [anti-slop](https://github.com/miqdadbadjuber/anti-slop) · [unslop](https://github.com/heydamir/unslop) · [anthropics/skills](https://github.com/anthropics/skills). Kegunaan masing-masing ada di [docs/10 bagian 3](docs/10_PEMBAGIAN_TUGAS_TIM.md#3-kewajiban-pemakaian-5-repo-skill).

## 11. Timeline

```mermaid
gantt
    title NomadScholar · 21–30 Desember 2026
    dateFormat YYYY-MM-DD
    axisFormat %d %b

    section Malik
    Setup repo & stack            :m1, 2026-12-21, 1d
    Tokens & komponen UI          :m2, 2026-12-22, 1d
    Layout & toggle bahasa        :m3, 2026-12-23, 1d
    Peta Peluang & Explore        :m4, 2026-12-24, 1d
    Detail Action Track           :m5, 2026-12-25, 1d
    Deploy Vercel                 :m6, 2026-12-27, 1d
    README & Bab 4-5              :m7, 2026-12-28, 1d
    Edit video                    :m8, 2026-12-29, 1d

    section Shilah
    Data peluang, track, negara   :s1, 2026-12-21, 2d
    Translations & culture data   :s2, 2026-12-23, 1d
    Culture Coach & Beranda       :s3, 2026-12-24, 1d
    Tentang YEN & riset           :s4, 2026-12-25, 1d
    Screenshot                    :s5, 2026-12-27, 1d
    Proposal Bab 1-3, 6, 9-10     :s6, 2026-12-28, 2d
    Ekspor PDF                    :s7, 2026-12-30, 1d

    section Alghifary
    Types, AppContext, readiness  :a1, 2026-12-21, 2d
    CostCalculator                :a2, 2026-12-23, 1d
    Study Squad                   :a3, 2026-12-24, 1d
    Dossier & Visa Stamp          :a4, 2026-12-25, 1d
    Uji lintas browser            :a5, 2026-12-27, 1d
    Bab 7-8 & rekam demo          :a6, 2026-12-28, 2d

    section Bersama
    Polishing unslop/anti-slop    :crit, p1, 2026-12-26, 1d
    Rekam video & tanda tangan    :crit, p2, 2026-12-29, 1d
    Batas daftar lomba            :milestone, 2026-12-25, 0d
    Submit (target 21.00 WIB)     :milestone, 2026-12-30, 0d
```

## 12. Alur kerja Git

```mermaid
gitGraph
    commit id: "docs + prototype"
    branch feat/setup
    commit id: "vite + tailwind"
    checkout main
    merge feat/setup tag: "review Hammad"
    branch feat/data
    commit id: "tracks.ts"
    branch feat/app-context
    commit id: "AppContext"
    checkout main
    merge feat/data
    merge feat/app-context
    branch feat/explore-page
    commit id: "map + filter"
    checkout main
    merge feat/explore-page
```

1. Satu branch per fitur: `feat/<nama>`, `fix/<nama>`, `docs/<nama>`. **Tidak boleh push langsung ke `main`.**
2. Pesan commit memakai [Conventional Commits](https://www.conventionalcommits.org/): `feat:`, `fix:`, `docs:`, `style:`, `refactor:`, `test:`.
3. Setiap PR wajib menyertakan: screenshot mobile (375px) + desktop (1280px), laporan PASS/FAIL anti-slop, dan konfirmasi Console tanpa error.
4. Hammad me-review dan merge maksimal 12 jam setelah PR dibuka.

## 13. Dokumentasi lengkap

| No | Dokumen | Isi |
| :-: | :--- | :--- |
| 00 | [Panduan Handoff](docs/00_PANDUAN_HANDOFF.md) | Urutan baca & aturan emas |
| 01 | [Konsep & Target Masalah](docs/01_KONSEP_DAN_TARGET_MASALAH.md) | Global Opportunity Hub, inovasi di atas brief, 3 masalah |
| 02 | [Scope & Timeline](docs/02_SCOPE_DAN_TIMELINE.md) | MVP, out-of-scope, jadwal 9 hari |
| 03 | [PRD](docs/03_PRD_NOMADSCHOLAR.md) | Persona, **pemetaan fitur brief**, F1–F8, acceptance criteria |
| 04 | [Flow Sistem & User Journey](docs/04_FLOW_SISTEM_DAN_USER_JOURNEY.md) | Sitemap, alur demo, status track, state flow |
| 05 | [Tech Stack & Arsitektur](docs/05_TECH_STACK_DAN_ARSITEKTUR.md) | Stack, struktur folder, optimasi |
| 06 | [Desain Data & Dummy](docs/06_DESAIN_DATABASE_DAN_DATA_DUMMY.md) | Skema TypeScript, 4 peluang, 12 track |
| 07 | [Design System](docs/07_DESIGN_SYSTEM_UI_UX.md) | Warna, tipografi, komponen, konsep per halaman |
| 08 | [Keamanan & Etika](docs/08_KEAMANAN_DAN_ETIKA.md) | XSS, validasi storage, kejujuran fitur, aturan lomba |
| 09 | [Checklist & Submission](docs/09_CHECKLIST_FINAL_DAN_SUBMISSION.md) | Uji akhir & berkas wajib |
| 10 | [Pembagian Tugas Tim](docs/10_PEMBAGIAN_TUGAS_TIM.md) | Tugas per anggota, skill, timeline harian, RACI |
| 11 | [Backend & API (Neon Postgres)](docs/11_BACKEND_DAN_API.md) | Arsitektur serverless `/api/*`, skema `db/schema.sql`, panduan setup |
| — | [**Papan Tugas (Task Board)**](docs/TASK_BOARD.md) | Tugas aktif per orang, langkah kerja, status & ACC Hammad |
| — | [Team Workflow](docs/TEAM_WORKFLOW.md) | Peran, gerbang ACC, kepemilikan file, anti-slop, Git |
| — | [Progres Implementasi](docs/IMPLEMENTATION_PROGRESS.md) | Log tugas yang sudah ACC + bukti verifikasi |
| — | [Laporan Pengujian (Test Report)](docs/TEST_REPORT.md) | Matriks QA lintas browser, temuan & status perbaikan |
| — | [AGENTS.md](AGENTS.md) | Aturan untuk AI coding agent |
| — | [Catatan Penggunaan AI](docs/AI_USAGE.md) | Wajib dikutip di Bab 10 proposal |

## 14. Penggunaan AI

Guidebook (Bab 5 & 10) mengizinkan bantuan AI **asal disebutkan di proposal**. Semua pemakaian AI dicatat di [docs/AI_USAGE.md](docs/AI_USAGE.md), termasuk prototipe di `prototype/` dan dokumen perencanaan. Kode aplikasi final di `src/` ditulis oleh anggota tim.

---

<sub>IDN International Festival 2026 · Web Design & Development · Young Innovators, Global Explorers</sub>
