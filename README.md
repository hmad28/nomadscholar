# NomadScholar · Explorer Passport

> **Explore the World, Collect Your Impact.** / *Jelajahi Dunia, Kumpulkan Jejak Dampakmu.*

NomadScholar adalah **Explorer Passport** untuk komunitas **Young Explorers Network (YEN)**. Di sini pelajar SMA/SMK/MA mengambil misi persiapan beasiswa, exchange, dan lomba internasional, menyelesaikannya langkah demi langkah, lalu mengumpulkan **stempel digital** di paspor mereka. Poin dari setiap misi ikut menaikkan peringkat tim lintas sekolah.

Karya untuk **Web Design & Development Competition, IDN International Festival 2026** dengan tema *Young Innovators, Global Explorers* (sub-tema Technology · Language · Leadership).

| | |
| :--- | :--- |
| **Status** | Tahap build: 21–30 Desember 2026 |
| **Live URL** | _menyusul setelah deploy Vercel (27 Des)_ |
| **Tech stack** | Vite · React · TypeScript · Tailwind CSS · react-router-dom · lucide-react |
| **Backend** | Tidak ada. Data dummy statis + `localStorage` (diizinkan oleh brief) |
| **Tim** | Malik Ibrahim · Shilah · Alghifary |
| **Tech Lead / Pengawas** | Hammad (review & merge, tidak menulis kode) |

---

## Daftar isi

1. [Masalah dan solusi](#1-masalah-dan-solusi)
2. [Fitur inti](#2-fitur-inti)
3. [Sitemap](#3-sitemap)
4. [Alur pengguna](#4-alur-pengguna)
5. [Arsitektur dan state](#5-arsitektur-dan-state)
6. [Model data](#6-model-data)
7. [Struktur folder](#7-struktur-folder)
8. [Menjalankan secara lokal](#8-menjalankan-secara-lokal)
9. [Tim dan pembagian tugas](#9-tim-dan-pembagian-tugas)
10. [Timeline](#10-timeline)
11. [Alur kerja Git](#11-alur-kerja-git)
12. [Dokumentasi lengkap](#12-dokumentasi-lengkap)
13. [Penggunaan AI](#13-penggunaan-ai)

---

## 1. Masalah dan solusi

Kegiatan YEN selama ini tersebar di grup chat dan formulir terpisah. Brief menyebut tiga masalah inti, dan NomadScholar menjawab masing-masing secara langsung:

```mermaid
flowchart LR
    subgraph Masalah["Masalah YEN"]
        M1["Bingung mulai dari mana"]
        M2["Terhalang bahasa & budaya"]
        M3["Kontribusi tidak terlihat"]
    end
    subgraph Solusi["Solusi NomadScholar"]
        S1["Daftar misi terkurasi<br/>filter kategori, kesulitan, waktu, negara"]
        S2["UI dua bahasa ID/EN<br/>+ Kartu Ungkapan & Etika Lokal"]
        S3["Paspor digital, stempel, poin<br/>+ Papan Tim lintas sekolah"]
    end
    M1 --> S1
    M2 --> S2
    M3 --> S3
    S1 -.-> T1(["Technology"])
    S2 -.-> T2(["Language"])
    S3 -.-> T3(["Leadership"])
```

## 2. Fitur inti

| # | Fitur (wajib menurut brief) | Versi NomadScholar |
| :-: | :--- | :--- |
| 1 | **Daftar Misi** (min. 9, 3 kategori, cari/filter, kesulitan, estimasi waktu) | 12 misi, 4 negara contoh (ID · JP · GB · SG), Country Pills ala boarding pass |
| 2 | **Detail Misi** (tujuan, langkah, tandai selesai) | Checklist langkah interaktif, **Kalkulator Biaya Hidup**, tombol *Claim Stamp* + animasi |
| 3 | **Paspor Digital** (stempel, total poin, progres per kategori) | Buku paspor terbuka, stempel miring ala cap imigrasi, rank, **Checklist Persiapan Global** |
| 4 | **Dua Bahasa** + fitur belajar bahasa | Toggle `ID / EN` real-time tanpa reload + **Kartu Ungkapan & Etika Lokal** (flip card) |
| 5 | **Papan Tim** (gabung tim, peringkat poin) | Podium top 3, leaderboard, poin pengguna masuk ke skor tim |

Nilai tambah: tetap bisa dipakai saat sinyal lemah atau offline, aksesibilitas (kontras, label, navigasi keyboard), dan ringkasan untuk pengurus.

## 3. Sitemap

```mermaid
flowchart TD
    Home["/ Beranda"]
    Missions["/missions<br/>Daftar Misi"]
    Detail["/missions/:id<br/>Detail Misi"]
    Passport["/passport<br/>Paspor Saya"]
    Teams["/teams<br/>Papan Tim"]
    About["/about<br/>Tentang YEN"]

    Home --> Missions --> Detail
    Home --> Passport
    Home --> Teams
    Home --> About
    Detail -- "Claim Stamp" --> Passport
    Passport -- "Gabung tim" --> Teams

    subgraph Global["Selalu tampil"]
        Nav["Navbar: logo, menu, toggle ID/EN, XP mini"]
        Bottom["Bottom nav (mobile)"]
    end
```

## 4. Alur pengguna

Alur ini **wajib bisa didemokan dari awal sampai akhir** (brief bagian 4):

```mermaid
journey
    title Perjalanan seorang pelajar di NomadScholar
    section Masuk
      Buka beranda: 5: Pelajar
      Isi profil singkat & pilih bahasa: 4: Pelajar
    section Pilih misi
      Filter negara Jepang / kategori Language: 5: Pelajar
      Buka kartu misi: 5: Pelajar
    section Kerjakan
      Coba kalkulator biaya / kartu etika: 4: Pelajar
      Centang semua langkah: 4: Pelajar
    section Dapat stempel
      Claim Stamp, animasi +XP: 5: Pelajar
    section Lihat progres
      Cek paspor & progres kategori: 5: Pelajar
      Gabung tim, lihat peringkat naik: 5: Pelajar, Tim
```

```mermaid
flowchart LR
    A([Buka website]) --> B{Sudah punya profil?}
    B -- Belum --> C[Onboarding:<br/>nama, sekolah, bahasa]
    B -- Sudah --> D
    C --> D[Daftar Misi]
    D --> E[Detail Misi]
    E --> F{Semua langkah<br/>dicentang?}
    F -- Belum --> E
    F -- Ya --> G[Claim Stamp]
    G --> H[(localStorage)]
    G --> I[Paspor: stempel + poin]
    I --> J[Papan Tim: skor naik]
```

## 5. Arsitektur dan state

Tanpa server. Semua data misi, negara, dan tim berupa modul TypeScript statis. Progres pengguna tersimpan di satu objek `localStorage` dengan key `nomadscholar_state_v1`.

```mermaid
flowchart TB
    subgraph Browser
        subgraph UI["Pages & Components"]
            P1[HomePage]
            P2[MissionsPage]
            P3[MissionDetailPage]
            P4[PassportPage]
            P5[TeamsPage]
            P6[AboutPage]
        end
        Ctx["AppContext<br/>(state + actions)"]
        Utils["utils/<br/>poin, ranking, kurs, storage"]
        Data["data/<br/>missions · countries · teams · translations"]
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

Contoh alur saat pelajar menyelesaikan misi:

```mermaid
sequenceDiagram
    actor U as Pelajar
    participant D as MissionDetailPage
    participant C as AppContext
    participant S as localStorage
    participant P as PassportPage / TeamsPage

    U->>D: Centang langkah 1..n
    D->>C: toggleStep(missionId, stepId)
    C->>S: simpan checkedStepIds
    U->>D: Klik "Claim Stamp"
    D->>C: completeMission(missionId)
    C->>C: cek semua langkah selesai
    C->>S: simpan completedMissionIds
    C-->>D: state baru
    D-->>U: animasi stempel + toast "+XP"
    Note over C,P: totalPoints, progres kategori,<br/>dan skor tim adalah derived state
    P->>C: baca state
    C-->>P: poin & peringkat terbaru
```

Ganti bahasa: `setLanguage('en')` lalu semua komponen yang memakai `t()` dari context di-render ulang. Tidak ada reload halaman.

## 6. Model data

Skema lengkap ada di [docs/06](docs/06_DESAIN_DATABASE_DAN_DATA_DUMMY.md).

```mermaid
erDiagram
    COUNTRY ||--o{ MISSION : "destinasi"
    MISSION ||--|{ MISSION_STEP : "berisi"
    TEAM ||--o{ USER_STATE : "diikuti"
    USER_STATE }o--o{ MISSION : "completedMissionIds"
    USER_STATE }o--o{ MISSION_STEP : "checkedStepIds"

    COUNTRY {
        CountryCode code "ID | JP | GB | SG"
        LocalizedText name
        string currency
        number exchangeRateToIDR
        object monthlyCost
        object phraseCard
    }
    MISSION {
        string id
        LocalizedText title
        MissionCategory category "technology | language | leadership"
        Difficulty difficulty "easy | medium | hard"
        number durationMinutes
        number points
        string stampLabel
        boolean hasCostCalculator
    }
    MISSION_STEP {
        string id
        LocalizedText text
    }
    TEAM {
        string id
        string name
        string_array schools
        number basePoints
        number memberCount
    }
    USER_STATE {
        string name
        string school
        Language language "id | en"
        string joinedTeamId
    }
```

## 7. Struktur folder

```text
nomadscholar/
├── docs/                 # Dokumen 00–10: konsep, PRD, flow, desain, pembagian tugas
├── prototype/            # Prototipe klik vanilla JS (referensi desain, bukan karya final)
├── public/               # (Hari 1, Malik) aset statis
├── src/                  # (Hari 1, Malik) aplikasi React; lihat docs/05
│   ├── components/{ui,layout,missions,passport,language}/
│   ├── context/AppContext.tsx
│   ├── data/{missions,countries,teams,translations}.ts
│   ├── pages/            # 6 halaman
│   ├── types/index.ts
│   └── utils/
├── DESIGN.md             # (Hari 2, Shilah) arah desain untuk anti-slop
└── README.md
```

## 8. Menjalankan secara lokal

**Aplikasi utama** (setelah setup hari pertama):

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # hasil build di dist/
npm test         # unit test utils
```

**Prototipe referensi** (tanpa install apa pun):

```bash
cd prototype
python -m http.server 5173     # atau: npx serve .
# buka http://localhost:5173
node --test tests/store.test.mjs
```

## 9. Tim dan pembagian tugas

Setiap anggota memegang satu bagian dari depan sampai belakang: kode, polishing, bab proposal, dan bagiannya di video. Rincian lengkap ada di [docs/10](docs/10_PEMBAGIAN_TUGAS_TIM.md).

```mermaid
flowchart LR
    H(["Hammad<br/>Tech Lead · review & merge"])

    subgraph Malik["Malik Ibrahim · Fondasi & Alur Misi"]
        MA1[Setup Vite/React/TS/Tailwind]
        MA2[Design tokens + komponen UI]
        MA3[Layout: Navbar, MobileNav]
        MA4[Daftar Misi + Detail Misi]
        MA5[README + Deploy Vercel]
    end
    subgraph Shilah["Shilah · Konten, Bahasa & Cerita"]
        SH1[Data 12 misi, 4 negara, tim]
        SH2[translations.ts ID/EN]
        SH3[PhraseFlipCard]
        SH4[Beranda + Tentang YEN]
        SH5[PJ Proposal PDF]
    end
    subgraph Alghifary["Alghifary · State, Gamifikasi & Kualitas"]
        AL1[types + AppContext + localStorage]
        AL2[CostCalculator + animasi stempel]
        AL3[Paspor Saya + Papan Tim]
        AL4[Testing lintas browser]
    end

    H -. review .-> Malik
    H -. review .-> Shilah
    H -. review .-> Alghifary
    AL1 == "kontrak types & context" ==> MA4
    SH1 == "data & teks" ==> MA4
    SH2 == "teks UI" ==> AL3
```

| Anggota | Halaman yang dipegang | Bab proposal | Video | Estimasi |
| :--- | :--- | :--- | :--- | :-: |
| **Malik Ibrahim** | Daftar Misi, Detail Misi, layout global | 4, 5 | Teknologi + editing | 38 jam |
| **Shilah** | Beranda, Tentang YEN | 1–3, 6, 9–10 (penanggung jawab PDF) | Naskah + latar belakang | 39 jam |
| **Alghifary** | Paspor Saya, Papan Tim | 7, 8 | Demo live | 39 jam |

**Skill wajib:** [ui-ux-pro-max](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill) · [frontend-expert](https://github.com/sukirman1901/frontend-expert) · [anti-slop](https://github.com/miqdadbadjuber/anti-slop) · [unslop](https://github.com/heydamir/unslop) · [anthropics/skills](https://github.com/anthropics/skills). Kegunaan masing-masing ada di [docs/10 bagian 3](docs/10_PEMBAGIAN_TUGAS_TIM.md#3-kewajiban-pemakaian-5-repo-skill).

## 10. Timeline

```mermaid
gantt
    title NomadScholar · 21–30 Desember 2026
    dateFormat YYYY-MM-DD
    axisFormat %d %b

    section Malik
    Setup repo & stack            :m1, 2026-12-21, 1d
    Tokens & komponen UI          :m2, 2026-12-22, 1d
    Layout & toggle bahasa        :m3, 2026-12-23, 1d
    Daftar Misi                   :m4, 2026-12-24, 1d
    Detail Misi                   :m5, 2026-12-25, 1d
    Deploy Vercel                 :m6, 2026-12-27, 1d
    README & Bab 4-5              :m7, 2026-12-28, 1d
    Edit video                    :m8, 2026-12-29, 1d

    section Shilah
    Data misi, negara, tim        :s1, 2026-12-21, 2d
    translations.ts               :s2, 2026-12-23, 1d
    FlipCard & Beranda            :s3, 2026-12-24, 1d
    Tentang YEN & riset           :s4, 2026-12-25, 1d
    Screenshot                    :s5, 2026-12-27, 1d
    Proposal Bab 1-3, 6, 9-10     :s6, 2026-12-28, 2d
    Ekspor PDF                    :s7, 2026-12-30, 1d

    section Alghifary
    Types & AppContext            :a1, 2026-12-21, 2d
    CostCalculator                :a2, 2026-12-23, 1d
    Papan Tim                     :a3, 2026-12-24, 1d
    Paspor & animasi stempel      :a4, 2026-12-25, 1d
    Uji lintas browser            :a5, 2026-12-27, 1d
    Bab 7-8 & rekam demo          :a6, 2026-12-28, 2d

    section Bersama
    Polishing unslop/anti-slop    :crit, p1, 2026-12-26, 1d
    Rekam video & tanda tangan    :crit, p2, 2026-12-29, 1d
    Batas daftar lomba            :milestone, 2026-12-25, 0d
    Submit (target 21.00 WIB)     :milestone, 2026-12-30, 0d
```

## 11. Alur kerja Git

```mermaid
gitGraph
    commit id: "docs + prototype"
    branch feat/setup
    commit id: "vite + tailwind"
    checkout main
    merge feat/setup tag: "review Hammad"
    branch feat/data
    commit id: "missions.ts"
    branch feat/app-context
    commit id: "AppContext"
    checkout main
    merge feat/data
    merge feat/app-context
    branch feat/missions-page
    commit id: "filter + cards"
    checkout main
    merge feat/missions-page
```

1. Satu branch per fitur: `feat/<nama>`, `fix/<nama>`, `docs/<nama>`. **Tidak boleh push langsung ke `main`.**
2. Pesan commit memakai format [Conventional Commits](https://www.conventionalcommits.org/): `feat:`, `fix:`, `docs:`, `style:`, `refactor:`, `test:`.
3. Setiap PR wajib menyertakan: screenshot mobile (375px) + desktop (1280px), laporan PASS/FAIL anti-slop, dan konfirmasi Console tanpa error.
4. Hammad me-review dan merge maksimal 12 jam setelah PR dibuka.

## 12. Dokumentasi lengkap

| No | Dokumen | Isi |
| :-: | :--- | :--- |
| 00 | [Panduan Handoff](docs/00_PANDUAN_HANDOFF.md) | Urutan baca & aturan emas |
| 01 | [Konsep & Target Masalah](docs/01_KONSEP_DAN_TARGET_MASALAH.md) | Visi, pivot ke YEN, 3 masalah |
| 02 | [Scope & Timeline](docs/02_SCOPE_DAN_TIMELINE.md) | MVP, out-of-scope, jadwal 9 hari |
| 03 | [PRD](docs/03_PRD_NOMADSCHOLAR.md) | Persona, fitur F1–F7, acceptance criteria |
| 04 | [Flow Sistem & User Journey](docs/04_FLOW_SISTEM_DAN_USER_JOURNEY.md) | Sitemap, alur demo, state flow |
| 05 | [Tech Stack & Arsitektur](docs/05_TECH_STACK_DAN_ARSITEKTUR.md) | Stack, struktur folder, optimasi |
| 06 | [Desain Data & Dummy](docs/06_DESAIN_DATABASE_DAN_DATA_DUMMY.md) | Skema TypeScript, 12 misi |
| 07 | [Design System](docs/07_DESIGN_SYSTEM_UI_UX.md) | Warna, tipografi, konsep per halaman |
| 08 | [Keamanan & Etika](docs/08_KEAMANAN_DAN_ETIKA.md) | XSS, validasi storage, aturan lomba |
| 09 | [Checklist & Submission](docs/09_CHECKLIST_FINAL_DAN_SUBMISSION.md) | Uji akhir & berkas wajib |
| 10 | [Pembagian Tugas Tim](docs/10_PEMBAGIAN_TUGAS_TIM.md) | Tugas per anggota, skill, timeline harian |
| — | [Catatan Penggunaan AI](docs/AI_USAGE.md) | Wajib dikutip di Bab 10 proposal |

## 13. Penggunaan AI

Guidebook (Bab 5 & 10) mengizinkan bantuan AI **asal disebutkan di proposal**. Semua pemakaian AI dicatat di [docs/AI_USAGE.md](docs/AI_USAGE.md), termasuk prototipe di folder `prototype/` dan dokumen perencanaan. Kode aplikasi final di `src/` ditulis oleh anggota tim.

---

<sub>IDN International Festival 2026 · Web Design & Development · Young Innovators, Global Explorers</sub>
