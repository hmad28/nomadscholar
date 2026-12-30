# NomadScholar

> **Find Your Opportunity. Build Your Readiness.** / *Temukan Peluangmu. Bangun Kesiapanmu.*

NomadScholar adalah **Global Opportunity Hub** bagi pelajar SMA/SMK/MA untuk menemukan peluang kuliah, beasiswa, pertukaran pelajar, dan kompetisi internasional, lalu menyiapkan diri secara terstruktur hingga siap mendaftar.

Dibangun untuk studi kasus **Explorer Passport** dari **Young Explorers Network (YEN)** pada **Web Design & Development Competition, IDN International Festival 2026**, dengan tema *Young Innovators, Global Explorers*.

| | |
| :--- | :--- |
| **Live URL** | [https://nomadscholar.vercel.app/](https://nomadscholar.vercel.app/) |
| **Status** | Siap rilis · 20 test suite (**113/113 tes lulus**) · `typecheck`, `lint`, `build` lulus |
| **Tech stack** | Vite 6 · React 19 · TypeScript · Three.js (Globe 3D) · Tailwind CSS · React Router v7 · Vitest |
| **Backend** | Client-first (`localStorage` tervalidasi) + fondasi opsional Vercel Serverless Functions & Neon Postgres (`api/**`) |
| **Tim Pengembang** | Malik Ibrahim · Shilah · Alghifary |

### Tampilan Live ([https://nomadscholar.vercel.app/](https://nomadscholar.vercel.app/))

| Desktop (`1280×900`) | Mobile (`375×812`) |
| :---: | :---: |
| ![Beranda Desktop 1280px](docs/screenshots/beranda-desktop-1280.png) | ![Beranda Mobile 375px](docs/screenshots/beranda-mobile-375.png) |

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

Brief YEN meminta website tempat pelajar *mengambil misi, menyelesaikannya, dan mengumpulkan stempel di paspor digital*. Kami melangkah lebih jauh dengan menjawab pertanyaan inti: **misi itu untuk mengejar apa?** Jawabannya: mempersiapkan pelajar menuju **peluang kuliah, beasiswa, dan pertukaran global nyata**.

```mermaid
flowchart LR
    B["Brief YEN<br/>misi → stempel → paspor"] --> Q{"Misi untuk<br/>tujuan apa?"}
    Q --> O["17 Negara & Peluang Global<br/>beasiswa · kampus · biaya hidup"]
    O --> T["Checklist 16 Langkah + Catatan<br/>Tech · Language · Leadership"]
    T --> S["Stempel Visa + XP"]
    S --> R["Paspor Digital &<br/>Skor Kesiapan"]
    S --> SQ["Tim Belajar &<br/>Komunitas"]
```

Pembeda utama yang memperkaya brief:
- **Globe 3D Interaktif (17 Negara):** bola bumi Three.js 60 FPS dengan animasi portal pembuka, pesawat berjejak, 17 tiang bendera ibu kota berkibar, awan melengkung saat zoom, foto ikonik 17 negara, dan 384 foto kampus.
- **Kalkulator Biaya Hidup (15 Negara):** estimasi tempat tinggal, makan, dan transport per bulan dalam mata uang lokal & IDR (gaya hidup Hemat / Biasa / Nyaman), dibandingkan langsung dengan tunjangan beasiswa.
- **Checklist Interaktif + Catatan Otomatis:** 16 langkah terurut dari pilih negara sampai berangkat, lengkap dengan pertanyaan pemandu, contoh jawaban, dan kotak tulis pribadi tersimpan otomatis.

## 2. Masalah dan solusi

```mermaid
flowchart LR
    subgraph Masalah["Masalah YEN"]
        M1["Bingung mulai dari mana"]
        M2["Terhalang bahasa & budaya"]
        M3["Kontribusi tidak terlihat"]
    end
    subgraph Solusi["NomadScholar"]
        S1["Globe 3D 17 Negara + Checklist 16 Langkah<br/>terurut, ada estimasi waktu & catatan pribadi"]
        S2["UI ID | EN real-time penuh<br/>+ frasa lokal & latihan situasi budaya"]
        S3["Paspor Digital, Stempel Visa,<br/>Tim Belajar & Komunitas"]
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
| **1. Daftar Misi** (min. 9, 3 kategori, cari/filter, kesulitan, estimasi waktu) | **Checklist 16 Langkah & Panduan 17 Negara:** pencarian, filter kategori/kesulitan/topik, estimasi waktu, dan poin XP | `/checklist`, `/explore` |
| **2. Detail Misi** (tujuan, langkah, tandai selesai) | **Detail Langkah:** tujuan, sub-langkah interaktif, kotak catatan pribadi tersimpan otomatis, dan tombol klaim **Stempel Visa** | `/tracks/:id` |
| **3. Paspor Digital** (stempel, total poin, progres per kategori) | **Paspor / Scholar Dossier:** koleksi **Stempel Visa**, total XP, target maks. 3 negara, sinkronisasi dokumen, dan skor kesiapan | `/dossier` |
| **4. Dua Bahasa** + fitur belajar bahasa | Toggle **`ID \| EN`** real-time tanpa reload (seluruh menu, 17 negara, 16 langkah, stempel, dan forum) + frasa & latihan budaya per negara | Global + `/explore` |
| **5. Papan Tim** (tim lintas sekolah, peringkat poin) | **Tim Belajar & Komunitas:** gabung tim lintas sekolah, pantau progres anggota & peringkat poin, plus forum tanya jawab terfilter | `/squads`, `/komunitas` |
| **Nilai tambah & pembeda** | **Globe 3D Interaktif**, **Kalkulator Biaya Hidup 15 Negara**, loading screen portal, Meta OG statis per halaman, aksesibilitas & `prefers-reduced-motion` | `/`, `/biaya`, `/masuk`, `/about` |

Panduan bahasa & budaya berbasis data terkurasi dan **tidak diklaim sebagai AI**. Seluruh data peluang, biaya hidup, dan contoh diskusi diberi keterangan transparan di antarmuka.

## 4. Sitemap

```mermaid
flowchart TD
    Home["/ Beranda<br/>Globe 3D · Portal · Pilih Negara"]
    Explore["/explore<br/>Panduan 17 Negara (6 Topik)"]
    Biaya["/biaya<br/>Kalkulator Biaya Hidup 15 Negara"]
    Checklist["/checklist<br/>Checklist 16 Langkah + Catatan"]
    Track["/tracks/:id<br/>Detail Langkah & Klaim Stempel"]
    Dossier["/dossier<br/>Paspor Digital · Dokumen · Stempel"]
    Squads["/squads<br/>Tim Belajar & Peringkat"]
    Komunitas["/komunitas<br/>Forum Diskusi Terfilter"]
    Masuk["/masuk<br/>Onboarding + Globe 3D Interaktif"]
    About["/about<br/>Tentang NomadScholar & YEN"]
    NotFound["* (404)<br/>Halaman Tidak Ditemukan"]

    Home -- "Pilih negara" --> Explore
    Home --> Biaya
    Home --> Checklist --> Track
    Home --> Komunitas
    Home --> Squads
    Home --> Masuk --> Dossier
    Track -- "Klaim stempel" --> Dossier
    Dossier --> Explore
    Home -. "Footer" .-> About
    Home -. "Rute tidak dikenal" .-> NotFound
```

## 5. Alur pengguna

Alur 5 langkah dari brief (**Masuk → Pilih → Kerjakan → Dapat stempel → Lihat progres**) berjalan utuh end-to-end:

```mermaid
journey
    title Perjalanan seorang pelajar di NomadScholar
    section Masuk
      Buka beranda dan jelajahi Globe 3D: 5: Pelajar
      Daftar akun & pilih hingga 3 negara target: 5: Pelajar
    section Pilih
      Buka panduan negara & hitung biaya hidup: 5: Pelajar
      Pilih langkah di Checklist 16 langkah: 5: Pelajar
    section Kerjakan
      Baca panduan, tulis catatan pribadi, centang sub-langkah: 4: Pelajar
    section Dapat stempel
      Klaim Stempel Visa dan kumpulkan XP: 5: Pelajar
    section Lihat progres
      Cek Paspor Digital & sinkronisasi dokumen: 5: Pelajar
      Gabung Tim Belajar & diskusikan di Komunitas: 5: Pelajar, Tim
```

```mermaid
flowchart LR
    A([Buka /]) --> B["Jelajahi 17 Negara<br/>& Kalkulator Biaya"]
    B --> C{Sudah masuk<br/>akun?}
    C -- Belum --> D["/masuk: Daftar akun<br/>+ pilih negara target"]
    C -- Sudah --> E
    D --> E["/checklist → /tracks/:id"]
    E --> F{"Semua sub-langkah<br/>dicentang?"}
    F -- Belum --> E
    F -- Ya --> G["Tandai Selesai &<br/>Klaim Stempel Visa"]
    G --> H[("localStorage tervalidasi")]
    G --> I["/dossier: Stempel, XP,<br/>Dokumen & Kesiapan naik"]
    I --> J["/squads: Skor Tim naik"]
```

## 6. Arsitektur dan state

NomadScholar dibangun dengan prinsip **client-first & lazy-loaded routes** agar ringan di koneksi seluler pelajar (chunk Globe 3D terkompresi `bentuk.bin` 324 KB + tekstur WebP bertahap), dengan fondasi opsional Vercel Serverless Functions + Neon Postgres (`api/**`). Seluruh data dari `localStorage` divalidasi bentuknya agar aman dari data rusak, dan seluruh poin/progres dihitung sebagai *derived state*.

```mermaid
flowchart TB
    subgraph Browser["Browser Pengguna (SPA React + Vite)"]
        Router["React Router v7<br/>(Lazy Routes per Halaman)"]
        Lang["Bahasa Context (bahasa.ts)<br/>Toggle ID | EN real-time"]
        Store["Rencana Store (rencana.ts)<br/>State + Validasi localStorage"]
        Globe["Three.js Globe 3D<br/>bentuk.bin + tekstur WebP"]
        Meta["Meta & OG Statis<br/>(skrip/meta-html.ts saat build)"]
        LS[("localStorage<br/>Profil, Target, Catatan, Stempel")]
    end

    subgraph Hosting["Vercel Edge & Serverless"]
        CDN["Vercel CDN<br/>HTML, JS/CSS split, /public"]
        Rewrite["vercel.json<br/>/((?!api/).*) -> /index.html"]
        API["/api/* Serverless Functions<br/>auth · me · threads · react"]
        DB[("Neon Postgres<br/>(db/schema.sql)")]
    end

    CDN --> Router
    Rewrite --> CDN
    Router --> Lang
    Router --> Store
    Router --> Globe
    Store -- "simpan / muat tervalidasi" --> LS
    Router -. "src/api/client.ts (opsional)" .-> API
    API -.-> DB
```

Contoh alur saat pelajar menyelesaikan langkah persiapan:

```mermaid
sequenceDiagram
    actor U as Pelajar
    participant D as DetailLangkah
    participant R as rencana.ts
    participant S as localStorage
    participant P as Paspor / TimBelajar

    U->>D: Tulis catatan & centang sub-langkah
    D->>R: simpan jawaban & centang sub-langkah
    R->>S: simpan tervalidasi
    U->>D: Klik "Tandai selesai"
    D->>R: tandai langkah selesai + tanggal
    R->>S: simpan status & stempel
    R-->>D: state baru
    D-->>U: Stempel Visa terbuka + XP bertambah
    P->>R: baca state & hitung poin/progres
    R-->>P: skor paspor & tim terbaru
```

## 7. Model data

Skema TypeScript lengkap dan rincian data tersedia di [docs/06_DESAIN_DATABASE_DAN_DATA_DUMMY.md](docs/06_DESAIN_DATABASE_DAN_DATA_DUMMY.md) serta `src/desain/data/` (`negara.ts`, `biaya.ts`, `langkah.ts`, `pertanyaan.ts`, `komunitas.ts`, `inggris.ts`).

```mermaid
erDiagram
    NEGARA ||--o{ KAMPUS : "384 foto kampus"
    NEGARA ||--o| BIAYA_HIDUP : "15 negara di kalkulator"
    LANGKAH ||--|{ SUB_LANGKAH : "16 langkah persiapan"
    LANGKAH ||--|| PERTANYAAN : "panduan + kotak catatan"
    RENCANA_PENGGUNA }o--o{ NEGARA : "maks. 3 negara target"
    RENCANA_PENGGUNA }o--o{ LANGKAH : "selesai + stempel"
    RENCANA_PENGGUNA }o--o| TIM_BELAJAR : "gabung tim"

    NEGARA {
        string kode "17 kode ISO (JP, DE, KR, ...)"
        string nama "ID & EN"
        object beasiswa "daftar beasiswa & syarat"
        object bahasa "frasa & latihan budaya"
    }
    LANGKAH {
        string id "16 langkah persiapan"
        string stempel "label stempel visa"
        number poin "XP per langkah"
    }
    RENCANA_PENGGUNA {
        string bahasa "id | en"
        boolean masuk "status akun"
        object catatan "isian catatan per langkah"
        object dokumen "dokumen tersinkron ke paspor"
    }
```

## 8. Struktur folder

```text
nomadscholar/
├── api/                  # Vercel Serverless Functions (auth, /api/me, /api/threads, /api/react)
├── db/                   # Skema Postgres Neon (schema.sql)
├── docs/                 # Dokumen 00–11, papan tugas, progres, TEST_REPORT.md, AI_USAGE.md, proposal, screenshots
├── prototype/            # Prototipe klik awal (referensi sejarah konsep)
├── public/               # Aset statis: favicon.svg, apple-touch-icon.png, gambar/ (bendera, kampus, negara, ikon 34 WebP), globe/ (bentuk.bin + WebP), og/ (5 gambar 1200×630)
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
├── DESIGN.md             # Arah desain & panduan anti-slop
├── vercel.json           # Rewrite SPA (/((?!api/).*) -> /index.html)
└── README.md
```

## 9. Menjalankan secara lokal

```bash
npm install
npm run dev        # http://localhost:5173
npm run typecheck  # tsc --noEmit
npm run lint       # eslint .
npm test           # vitest run (20 file, 113 unit & integration tests)
npm run build      # hasil build produksi di dist/ (+ injeksi Meta OG)
```

Pengecekan tipe backend API opsional:

```bash
npx tsc --noEmit -p api/tsconfig.json
```

**Prototipe referensi awal** (tanpa install):

```bash
cd prototype
python -m http.server 5173     # atau: npx serve .
node --test tests/store.test.mjs
```

## 10. Tim dan pembagian tugas

Setiap anggota memegang satu domain dari depan sampai belakang: kode, polishing, bab proposal, dan bagiannya di video. Rincian lengkap ada di [docs/10_PEMBAGIAN_TUGAS_TIM.md](docs/10_PEMBAGIAN_TUGAS_TIM.md), alur kolaborasi di [docs/TEAM_WORKFLOW.md](docs/TEAM_WORKFLOW.md), dan daftar tugas di [docs/TASK_BOARD.md](docs/TASK_BOARD.md).

```mermaid
flowchart LR
    subgraph Malik["Malik Ibrahim · Fondasi & Explore"]
        MA1[Setup Vite/React/TS/Tailwind]
        MA2[Design tokens + komponen UI]
        MA3[Layout, Peta & Explore]
        MA4[Detail Langkah + Deploy Vercel]
        MA5[README, Bab 4–5 & Edit Video]
    end
    subgraph Shilah["Shilah · Konten, Bahasa & Cerita"]
        SH1[Data peluang, negara, checklist]
        SH2[Sistem ID/EN & Culture Coach]
        SH3[Beranda, Profil & Tentang YEN]
        SH4[40 Screenshot Live & Riset]
        SH5[PJ Proposal PDF & Naskah Video]
    end
    subgraph Alghifary["Alghifary · State, Gamifikasi & Kualitas"]
        AL1[Types, State & Validasi Storage]
        AL2[Rumus Biaya Hidup & Readiness]
        AL3[Paspor Digital, Stempel & Tim]
        AL4[Pengujian Lintas Browser & QA]
        AL5[Bab 7–8 & Demo Live Video]
    end

    AL1 == "kontrak types & state" ==> MA4
    SH1 == "data & terjemahan" ==> MA3
    MA3 == "peta & rute" ==> SH3
```

| Anggota | Fokus Utama | Bab Proposal | Bagian Video |
| :--- | :--- | :--- | :--- |
| **Malik Ibrahim** | Fondasi proyek, layout, Explore, Detail Langkah, README, Deploy Vercel | Bab 4, Bab 5 | Teknologi + editing video |
| **Shilah** | Konten & data dwibahasa ID/EN, Culture Coach, Beranda, Tentang, Riset | Bab 1–3, Bab 6, Bab 9–10 *(PJ PDF)* | Naskah + latar belakang |
| **Alghifary** | Kontrak tipe data, state & `localStorage`, Kalkulator Biaya, Paspor & Tim, QA | Bab 7, Bab 8 | Demo live aplikasi |

## 11. Timeline

```mermaid
gantt
    title NomadScholar · 21–30 Desember 2026
    dateFormat YYYY-MM-DD
    axisFormat %d %b

    section Malik
    Setup repo, tokens & UI       :m1, 2026-12-21, 2d
    Layout & toggle bahasa        :m3, 2026-12-23, 1d
    Peta Peluang & Explore        :m4, 2026-12-24, 1d
    Detail Langkah & Deploy       :m5, 2026-12-25, 3d
    README, Bab 4-5 & Edit Video  :m7, 2026-12-28, 3d

    section Shilah
    Data inti & DESIGN.md         :s1, 2026-12-21, 2d
    Translations & culture data   :s2, 2026-12-23, 1d
    Culture Coach & Beranda       :s3, 2026-12-24, 1d
    Profil, Tentang & Riset       :s4, 2026-12-25, 2d
    40 Screenshot & Proposal PDF  :s5, 2026-12-28, 3d

    section Alghifary
    Types, AppContext & utils     :a1, 2026-12-21, 2d
    Kalkulator & Tim Belajar      :a2, 2026-12-23, 2d
    Dossier & Stempel Visa        :a4, 2026-12-25, 1d
    QA lintas browser & HP        :a5, 2026-12-26, 3d
    Bab 7-8 & Rekam Demo          :a6, 2026-12-29, 2d

    section Bersama
    Polishing v2, Globe 3D & OG   :crit, p1, 2026-12-28, 2d
    Final Submission (21.00 WIB)  :milestone, 2026-12-30, 0d
```

## 12. Alur kerja Git

```mermaid
gitGraph
    commit id: "docs + prototype"
    branch feat/setup
    commit id: "vite + tailwind"
    checkout main
    merge feat/setup tag: "PR approved"
    branch feat/data
    commit id: "data + i18n"
    branch feat/state
    commit id: "types + state"
    checkout main
    merge feat/data
    merge feat/state
    branch feat/explore
    commit id: "explore + globe"
    checkout main
    merge feat/explore
```

1. Satu branch per fitur (`feat/<nama>`, `fix/<nama>`, `docs/<nama>`) dengan proteksi branch `main`.
2. Pesan commit mengikuti [Conventional Commits](https://www.conventionalcommits.org/): `feat:`, `fix:`, `docs:`, `perf:`, `chore:`, `test:`.
3. Setiap PR wajib lulus `npm run typecheck`, `npm run lint`, `npm test`, `npm run build`, serta peer review sebelum merge.

## 13. Dokumentasi lengkap

| No | Dokumen | Isi |
| :-: | :--- | :--- |
| 00 | [Panduan Handoff](docs/00_PANDUAN_HANDOFF.md) | Urutan baca & aturan inti proyek |
| 01 | [Konsep & Target Masalah](docs/01_KONSEP_DAN_TARGET_MASALAH.md) | Global Opportunity Hub, inovasi di atas brief, 3 masalah |
| 02 | [Scope & Timeline](docs/02_SCOPE_DAN_TIMELINE.md) | MVP, out-of-scope, jadwal 9 hari |
| 03 | [PRD](docs/03_PRD_NOMADSCHOLAR.md) | Persona, **pemetaan fitur brief**, F1–F8, acceptance criteria |
| 04 | [Flow Sistem & User Journey](docs/04_FLOW_SISTEM_DAN_USER_JOURNEY.md) | Sitemap, alur demo, status track, state flow |
| 05 | [Tech Stack & Arsitektur](docs/05_TECH_STACK_DAN_ARSITEKTUR.md) | Stack, struktur folder, optimasi |
| 06 | [Desain Data & Dummy](docs/06_DESAIN_DATABASE_DAN_DATA_DUMMY.md) | Skema TypeScript, struktur data & dummy |
| 07 | [Design System](docs/07_DESIGN_SYSTEM_UI_UX.md) | Warna, tipografi, komponen, prinsip UX |
| 08 | [Keamanan & Etika](docs/08_KEAMANAN_DAN_ETIKA.md) | XSS, validasi storage, kejujuran fitur, aturan lomba |
| 09 | [Checklist & Submission](docs/09_CHECKLIST_FINAL_DAN_SUBMISSION.md) | Uji akhir & berkas wajib |
| 10 | [Pembagian Tugas Tim](docs/10_PEMBAGIAN_TUGAS_TIM.md) | Tugas per anggota, skill, timeline harian, RACI |
| 11 | [Backend & API (Neon Postgres)](docs/11_BACKEND_DAN_API.md) | Arsitektur serverless `/api/*`, skema `db/schema.sql`, panduan setup |
| — | [Papan Tugas (Task Board)](docs/TASK_BOARD.md) | Daftar tugas per anggota, langkah kerja, dan status |
| — | [Team Workflow](docs/TEAM_WORKFLOW.md) | Peran, kepemilikan file, standar anti-slop, Git |
| — | [Progres Implementasi](docs/IMPLEMENTATION_PROGRESS.md) | Log progres terverifikasi & hasil uji |
| — | [Laporan Pengujian (Test Report)](docs/TEST_REPORT.md) | Matriks QA lintas browser, temuan & status perbaikan |
| — | [Catatan Penggunaan AI](docs/AI_USAGE.md) | Pernyataan transparan penggunaan AI untuk Bab 10 proposal |

## 14. Penggunaan AI

Sesuai Guidebook IDN IT Fest 2026 (Bab 5 & Bab 10), penggunaan alat bantu AI selama pengembangan dicatat secara transparan di [docs/AI_USAGE.md](docs/AI_USAGE.md) dan dikutip pada Bab 10 proposal. Seluruh arah produk, integrasi, peninjauan, dan verifikasi akhir dilakukan oleh tim.

---

<sub>IDN International Festival 2026 · Web Design & Development · Young Innovators, Global Explorers</sub>
