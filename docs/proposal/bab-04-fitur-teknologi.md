# BAB IV: FITUR UTAMA & TEKNOLOGI

## 4.1 Pemetaan Fitur Wajib Brief ke NomadScholar

NomadScholar menjawab studi kasus *Explorer Passport* dari Young Explorers Network (YEN) dengan memposisikan diri sebagai **Global Opportunity Hub** bagi pelajar SMA/SMK/MA. Setiap misi (*Action Track*) ditautkan langsung ke peluang negara tujuan dan kesiapan nyata pelajar.

| Fitur Wajib Brief YEN | Implementasi di NomadScholar | Rute Halaman |
| :--- | :--- | :--- |
| **1. Daftar Misi** (min. 9, 3 kategori, cari/filter, kesulitan, estimasi waktu) | **Checklist Persiapan & Panduan 17 Negara:** daftar langkah terstruktur lintas kategori, dilengkapi pencarian, filter jenis & tingkat kesulitan, serta estimasi waktu dan poin XP. | `/checklist`, `/explore` |
| **2. Detail Misi** (tujuan, langkah, tandai selesai) | **Detail Langkah:** tujuan terukur, daftar sub-langkah interaktif, pengisian catatan pribadi, widget kontekstual, dan tombol klaim **Stempel Visa**. | `/tracks/:id` |
| **3. Paspor Digital** (stempel, total poin, progres per kategori) | **Paspor / Scholar Dossier:** koleksi Stempel Visa per langkah/negara, total XP, progres per kategori, **Readiness Score**, serta sinkronisasi dokumen negara fokus. | `/dossier` |
| **4. Dua Bahasa + Fitur Belajar Bahasa** | Toggle **`ID \| EN`** real-time tanpa muat ulang halaman (seluruh teks UI, data negara, dan rute), ditambah panduan bahasa & budaya (*Culture Coach* dan frasa penting per negara). | Global + `/explore` + `/tracks/:id` |
| **5. Papan Tim** (gabung tim lintas sekolah, peringkat poin) | **Tim Belajar & Komunitas:** gabung tim lintas sekolah dengan target negara/peluang bersama, peringkat poin dinamis, serta forum diskusi terfilter topik & negara. | `/squads`, `/komunitas` |
| **Nilai Tambah & Pembeda Utama** | **Globe 3D Interaktif** (17 ibu kota dengan tiang bendera berkibar & awan zoom) + **Kalkulator Biaya Hidup** (15 negara tujuan dengan gaya hidup Hemat/Biasa/Nyaman & kurs IDR) + **5 Meta OG per halaman**. | `/`, `/biaya`, `/masuk` |

---

## 4.2 Fitur Utama Aplikasi

### 1. Beranda & Globe 3D Interaktif (`/`)
- Menampilkan **Globe 3D** berbasis Three.js (`src/desain/globe/mesin.js` & `src/desain/komponen/BumiPutar.tsx`) dengan animasi portal pembuka, awan melengkung saat zoom, serta **17 tiang bendera 3D ibu kota negara tujuan**.
- Aset peta dunia dipanggang ke format biner ringan (`public/globe/bentuk.bin`) dan tekstur WebP (`day.webp`, `day-kecil.webp`, `night.webp`, `topo.webp`, `clouds.webp`) agar tetap berjalan mulus (**60 FPS** di perangkat mobile maupun desktop) dan ramah kuota pelajar.

### 2. Panduan 17 Negara (`/explore`)
- Menyajikan informasi terkurasi untuk **17 negara tujuan** kuliah/beasiswa dengan 6 tab topik: *Beasiswa*, *Kampus*, *Biaya hidup*, *Syarat dan dokumen*, *Cara daftar*, dan *Bahasa dan budaya*.
- Seluruh data peluang, estimasi biaya, dan contoh diskusi diberi label contoh secara transparan sesuai etika lomba.

### 3. Kalkulator Biaya Hidup 15 Negara (`/biaya`)
- Membantu pelajar menghitung estimasi biaya bulanan (tempat tinggal, makan, transport) dalam mata uang lokal dan konversi Rupiah (`IDR`) di **15 negara tujuan**.
- Pengguna dapat memilih gaya hidup (**Hemat / Biasa / Nyaman**), durasi tinggal (slider), serta memasukkan nominal uang saku/beasiswa untuk melihat surplus atau selisih dana secara langsung.

### 4. Checklist Persiapan, Detail Langkah & Paspor Digital (`/checklist`, `/tracks/:id`, `/dossier`)
- Pelajar mencentang sub-langkah persiapan, mencatat progres pribadi, dan mengklaim **Stempel Visa** (`Stempel.tsx`) yang menambah total XP.
- Di halaman **Paspor** (`/dossier`), pelajar dapat memantau dokumen yang sudah dimiliki, target maksimal 3 negara fokus, serta skor kesiapan yang dihitung otomatis (*derived state*).

### 5. Sistem Dwibahasa (`ID | EN`) Real-Time
- Tombol **`ID | EN`** di bilah navigasi mengganti bahasa seluruh antarmuka, judul halaman (`document.title`), `html[lang]`, dan konten data (`src/desain/data/inggris.ts` & `src/desain/bahasa.ts`) secara instan tanpa memuat ulang halaman.

### 6. Onboarding Akun, Tim Belajar & Komunitas (`/masuk`, `/squads`, `/komunitas`)
- Halaman **Masuk** dilengkapi globe 3D interaktif yang dapat digeser, pemilihan kelas, target negara (maks. 3), dan checklist awal dokumen.
- Halaman **Tim Belajar** dan **Komunitas** mendukung penyaringan topik, pencarian, dukungan (*vote*), serta penyimpanan progres di `localStorage` dengan arsitektur siap sambung ke API serverless (`/api/*`).

---

## 4.3 Pemilihan Tech Stack & Alasan Teknis

| Teknologi | Peran | Alasan Pemilihan |
| :--- | :--- | :--- |
| **Vite 6** | Build tool & dev server | Waktu startup dan HMR sangat cepat, mendukung *lazy-loading* per rute (`React.lazy`) dan kode split otomatis sehingga halaman beranda tidak terbebani data 17 negara. |
| **React 19 + TypeScript** | Library UI & pengetikan statis | Komponen modular mudah dikerjakan paralel oleh 3 anggota tim; `strict: true` mencegah bug tipe data lintas modul. |
| **Three.js + `three-conic-polygon-geometry`** | Visualisasi Globe 3D | Merender bola bumi 3D, tiang bendera, dan lintasan terbang secara native di WebGL dengan kontrol ukuran tekstur dan target 60 FPS di mobile. |
| **Tailwind CSS** | Styling & token desain | Konsistensi warna, tipografi (`Figtree` / `Plus Jakarta Sans` / `Inter` / `JetBrains Mono`), serta utilitas responsif 360px–1440px dan `prefers-reduced-motion`. |
| **React Router DOM v7** | Routing SPA | Navigasi antar 11 rute aplikasi secara instan di sisi klien tanpa muat ulang halaman, lengkap dengan fallback halaman 404 (`/tidak-ada`). |
| **Vercel + `vercel.json`** | Hosting & Serverless Functions | Deploy statis otomatis dari GitHub dengan rewrite SPA (`/((?!api/).*)` → `/index.html`) agar refresh langsung di sub-rute tidak menghasilkan 404, serta dukungan endpoint `/api/*`. |
| **Neon Postgres (`@neondatabase/serverless`)** *(opsional)* | Skema basis data serverless | Menyediakan fondasi API autentikasi (`scrypt` + cookie `HttpOnly`) dan forum komunitas (`api/**`, `db/schema.sql`) dengan fallback penuh ke `localStorage` untuk keandalan demo. |
| **Vitest + Testing Library** | Pengujian otomatis | Memverifikasi logika utilitas, validasi penyimpanan, alur pengguna, dan konsistensi dwibahasa ID/EN secara otomatis sebelum merge ke `main`. |
