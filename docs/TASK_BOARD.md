# Papan Tugas & Gerbang Persetujuan Hammad (NomadScholar Task Board)

Dokumen ini adalah **satu-satunya acuan tugas aktif** untuk **Malik**, **Shilah**, dan **Alghifary**. Setiap orang cukup fokus pada **1 tugas yang sedang terbuka**, tidak perlu membaca seluruh backlog sekaligus.

---

## Aturan Main (Wajib Dibaca Tim & AI Agent)

1. **Kerjakan 1 tugas secara berurutan.** Mulai dari tugas milikmu yang berstatus `🟡 SIAP DIKERJAKAN`.
2. **Wajib cek & ACC Hammad sebelum lanjut.** Setelah 1 tugas selesai, buka PR + isi laporan setor, lalu **berhenti**.
3. **Dilarang melompat ke tugas `🔒 TERKUNCI`.** Tugas berikutnya baru boleh dikerjakan setelah Hammad mengubah status tugas sebelumnya menjadi `✅ DISETUJUI HAMMAD` dan membuka kuncinya di file ini.
4. **Hanya Hammad yang boleh mengubah status** menjadi `✅ DISETUJUI HAMMAD` atau membuka kunci tugas.
5. **Patuhi batas file dan anti-slop** sesuai [AGENTS.md](../AGENTS.md) dan [TEAM_WORKFLOW.md](TEAM_WORKFLOW.md).

```mermaid
flowchart TD
  Start["Hammad selesaikan H0<br/>(dokumen + papan tugas di main)"] --> Unlock1["Hammad buka kunci M1, S1, A1"]
  Unlock1 --> Work["Malik, Shilah, Alghifary kerjakan paralel"]
  Work --> Submit["PR + Laporan Setor<br/>status: MENUNGGU CEK HAMMAD"]
  Submit --> Review{"Hammad cek: fitur, batas file,<br/>anti-slop, typecheck/lint/test/build"}
  Review -->|Ada catatan| Fix["Status: REVISI<br/>perbaiki tugas yang sama"]
  Fix --> Submit
  Review -->|Lolos| Approve["Status: DISETUJUI HAMMAD<br/>merge ke main"]
  Approve --> Next["Hammad buka kunci tahap berikutnya"]
```

### Arti Status
- `🟡 SIAP DIKERJAKAN` — tugas terbuka dan boleh langsung dikerjakan.
- `🔵 SEDANG DIKERJAKAN` — sedang dikerjakan pemiliknya.
- `🟠 MENUNGGU CEK HAMMAD` — PR sudah dikirim; pemilik berhenti menunggu review.
- `🔴 REVISI` — ada catatan dari Hammad; perbaiki lalu setor ulang.
- `✅ DISETUJUI HAMMAD` — lulus cek & anti-slop, sudah merge ke `main`.
- `🔒 TERKUNCI` — belum boleh disentuh sampai prasyaratnya ACC.

---

## Papan Status Global (Cek Posisi Tim di Sini)

| Tahap | Hammad (Pengawas) | Malik (Fondasi & Explore) | Shilah (Konten & Bahasa) | Alghifary (State & Kualitas) |
|---|---|---|---|---|
| **Tahap 0: Mulai** · 21 Des | **`H0`** `✅ DISETUJUI HAMMAD` — Dokumen 00–10, workflow, papan tugas, AGENTS.md | *(siap `M1`)* | *(siap `S1`)* | *(siap `A1`)* |
| **Tahap 1: Fondasi & Data** · 21–22 Des | **`H1`** `✅ DISETUJUI HAMMAD` — Tahap 1 tuntas (`main` terproteksi, 4 collaborator, `M1`/`A1`/`S1` ✅) | **`M1`** `✅ DISETUJUI HAMMAD` — Setup Vite/React/TS/Tailwind, token, komponen `ui/` (PR #2) | **`S1`** `✅ DISETUJUI HAMMAD` — Data 4 peluang, 12 track, negara, squad, checklist + `DESIGN.md` (PR #4) | **`A1`** `✅ DISETUJUI HAMMAD` — `types/` (PR #1) + `utils/` & unit test (PR #3) |
| **Tahap 2: Layout, State, i18n** · 23 Des | **`H2`** `✅ DISETUJUI HAMMAD` — Tahap 2 tuntas (`M2`/`S2`/`A2` ✅) | **`M2`** `✅ DISETUJUI HAMMAD` — Navbar, MobileNav, Footer, toggle bahasa, 404 (PR #7) | **`S2`** `✅ DISETUJUI HAMMAD` — `translations.ts` + `culture.ts` + 2 tes (PR #5) | **`A2`** `✅ DISETUJUI HAMMAD` — `AppContext` + storage tervalidasi + `useApp()` + `t()` (PR #6) |
| **Tahap 3: Explore, Beranda, Squad** · 24 Des | **`H3`** `✅ DISETUJUI HAMMAD` — Tahap 3 tuntas (`M3`/`S3`/`A3` ✅) | **`M3`** `✅ DISETUJUI HAMMAD` — `OpportunityMap` + Explore + `/squads` (PR #9) | **`S3`** `✅ DISETUJUI HAMMAD` — `CultureCoach`, `DailyPhrase`, `PhraseList`, `HomePage` + `<OpportunityMap />` (PR #11) | **`A3`** `✅ DISETUJUI HAMMAD` — `CostCalculator` + halaman Study Squad (PR #8) |
| **Tahap 4: Detail, Tentang, Dossier** · 25 Des | **`H4`** `✅ DISETUJUI HAMMAD` — Tahap 4 tuntas (`M4`/`S4`/`A4` ✅) | **`M4`** `✅ DISETUJUI HAMMAD` — `StepChecklist`, `ClaimPanel`, `TrackDetailPage`, `/tracks/:id` & `/dossier` (PR #12) | **`S4`** `✅ DISETUJUI HAMMAD` — `ProfileForm`, `ProfilePrompt`, `AboutPage`, kerangka `riset.md` (PR #13) | **`A4`** `✅ DISETUJUI HAMMAD` — Scholar Dossier + Visa Stamp + Readiness Ring (PR #10) |
| **Tahap 5: Poles, Uji, Deploy** · 26–27 Des | **`H5`** `🔵 SEDANG DIKERJAKAN` — Desain v2 + **`ID \| EN` penuh** + optimasi Globe/loading/footer + `api/` + `M5`/`S5`/`A5` bag. 1 di `main` (`build`/`lint`/`typecheck` ✅, 105/106 tes); tunggu proofread `inggris.ts`, deploy/Neon, & QA HP/browser | **`M5`** `🔵 SEDANG DIKERJAKAN` — Bag. 1 ✅ (PR #14); Bag. 2 (v2): deploy Vercel + env Neon + wiring `Masuk`/`Komunitas` (`api/client.ts`) + README | **`S5`** `🔵 SEDANG DIKERJAKAN` — Bag. 1 ✅ (PR #15); Bag. 2 (v2): **proofread `src/desain/data/inggris.ts`** + audit copy + screenshot live URL & `riset.md` | **`A5`** `🔵 SEDANG DIKERJAKAN` — Bag. 1 ✅ (PR #16: `<ProfilePrompt />`, kontras WCAG AA, `TEST_REPORT.md` v1); Bag. 2 (v2): `rencana.ts` ↔ `api.me` + tombol Keluar + timeout `desain.test.tsx` + QA 3 browser & HP asli (Globe 3D, loading portal, footer) |
| **Tahap 6: Proposal, Video, Submit** · 28–30 Des | **`H6`** `🔒 TERKUNCI` — Cek berkas akhir & submit sebelum 21.00 WIB | **`M6`** `🔒 TERKUNCI` — Bab 4–5 + edit video | **`S6`** `🔒 TERKUNCI` — Proposal Bab 1–3, 6, 9–10 + gabung & ekspor PDF + naskah | **`A6`** `🔒 TERKUNCI` — Bab 7–8 + rekam demo + checklist final |

---

## Bagian A — Tugas Hammad (Tech Lead / Pengawas)

> Hammad **tidak menulis kode aplikasi**. Tugasnya menjaga dokumen, me-review, memberi ACC, dan menjaga tenggat.

### Tugas `H0` — Dokumen, Workflow & Papan Tugas *(Selesai)*
- **Status:** `✅ DISETUJUI HAMMAD` (2026-12-21)
- **Membuka kunci:** `M1`, `S1`, `A1` → **sudah dibuka**
- **Hasil:** `docs/00`–`10`, `docs/TEAM_WORKFLOW.md`, `docs/TASK_BOARD.md`, `docs/IMPLEMENTATION_PROGRESS.md`, `AGENTS.md`, `CLAUDE.md`, `README.md`, `prototype/` (referensi).

### Tugas `H1` — ACC Tahap 1 & Proteksi `main` *(Selesai)*
- **Status:** `✅ DISETUJUI HAMMAD` (2026-12-25)
- **Membuka kunci:** `S2`, `A2` → **sudah dibuka** *(`M2` dibuka segera setelah `A2` ACC karena butuh `useApp()`)*
- **Langkah:**
  - [x] 1. Aktifkan proteksi branch `main` di GitHub (wajib PR, 1 approval, dismiss stale reviews, larang force push & delete).
  - [x] 2. Undang Malik, Shilah, Alghifary sebagai collaborator repo *(semua aktif: `ghifaila25-art`, `likdevsec`, `obado14`)*.
  - [x] 3. Review PR `M1`, `S1`, `A1` memakai checklist ACC masing-masing. Pastikan `S1` (data) lolos typecheck terhadap `types` dari `A1` *(`M1` ✅ PR #2; `A1` ✅ PR #1 + PR #3; `S1` ✅ PR #4)*.
  - [x] 4. Merge urutan: `A1` (`types/` ✅ `88891eb`) → `M1` (✅ `8b63f20`) → `A1` (`utils/` + test ✅ `127bd4a`) → `S1` (✅ `8c7e0bd`).

### Tugas `H2` — ACC Tahap 2 & Cek Kontrak *(Selesai)*
- **Status:** `✅ DISETUJUI HAMMAD` (2026-12-28) · **Membuka kunci:** `M3`, `S3`, `A3` → **sudah dibuka** *(`S2` PR #5 `99ca654`, `A2` PR #6 `66cf09e`, `M2` PR #7 `6b6c97b`)*
- **Langkah:** pastikan semua teks UI lewat `t()`/`L()`, toggle bahasa tidak reload, `localStorage` rusak tidak bikin crash (teruji di `storage.test.ts`, `AppContext.test.tsx`, `layout.test.tsx`).

### Tugas `H3` — ACC Tahap 3 *(Selesai)*
- **Status:** `✅ DISETUJUI HAMMAD` (2026-12-29) · **Membuka kunci:** `M4`, `S4`, `A4` → **semua terbuka** *(`A3` PR #8 `e427f91`, `M3` PR #9 `0eddb1c`, `S3` PR #11 `4afbdd7`)*
- **Langkah:** klik negara di peta Beranda → Explore terfilter; kombinasi filter + search; gabung/keluar squad; kalkulator menghitung benar *(terverifikasi 16 file, 80/80 tes lulus di `main`)*.

### Tugas `H4` — ACC Tahap 4 & Pendaftaran Lomba *(Selesai)*
- **Status:** `✅ DISETUJUI HAMMAD` (2026-12-29) · **Membuka kunci:** `M5`, `S5`, `A5` → **semua terbuka** *(`A4` PR #10 `b8ac02d`, `S4` PR #13 `56cec9d`, `M4` PR #12 `51869fa` — 19 file, 86/86 tes lulus)*
- **Langkah:**
  1. **Pastikan ketua tim sudah mendaftar di itfest.idn.sch.id dan berstatus "Terverifikasi".**
  2. Jalankan alur demo lengkap (dok. 04 bagian 2) segera setelah `M5` menyambungkan seluruh 6 rute & deploy Vercel.

### Tugas `H5` — ACC Rilis
- **Status:** `🔵 SEDANG DIKERJAKAN` *(2026-12-29: desain v2 `src/desain/Aplikasi.tsx` + **`ID | EN` penuh 17 negara** + optimasi Globe 3D/loading screen portal/footer modern `Kaki.tsx` + backend `api/` + `M5`/`S5`/`A5` bag. 1 sudah masuk `main`, `build`/`lint`/`typecheck` ✅, 105/106 tes — 1 timeout cold-load lazy `/` di `desain.test.tsx:15`; sisa: proofread `src/desain/data/inggris.ts` oleh Shilah, deploy live URL Vercel + sambung/cut-off Neon, serta QA HP asli & 3 browser)* · **Membuka kunci:** `M6`, `S6`, `A6`
- **Langkah:** buka live URL Vercel di HP + laptop (Chrome, Edge, Firefox), ulangi alur demo, cek `docs/TEST_REPORT.md` tidak menyisakan bug kritis, cek README lengkap.

### Tugas `H6` — Submission Final
- **Status:** `🔒 TERKUNCI`
- **Langkah:** cek folder Google Drive publik berisi: Proposal PDF (`IDNFEST_WEBDEV_FinalSubmission_NamaTim.pdf`, ≤30 halaman), Surat Orisinalitas bertanda tangan + meterai, link repo publik, live URL, link YouTube publik ≤5 menit. **Submit sebelum 30 Des 21.00 WIB.**

---

## Bagian B — Tugas Malik (Fondasi & Explore)

> **Catatan untuk Malik & AI agent-nya:** kerjakan hanya 1 tugas yang `🟡 SIAP DIKERJAKAN`. Jangan menyentuh `src/data/**` (Shilah) atau `src/types/**`, `src/context/**`, `src/utils/**` (Alghifary).

### Tugas `M1` — Setup Proyek, Design Tokens & Komponen UI Dasar *(Selesai)*
- **Status:** `✅ DISETUJUI HAMMAD` (2026-12-24, PR #2 `8b63f20`)
- **Branch:** `feat/malik-m1-setup` *(merged & deleted)*
- **Tujuan:** menyiapkan fondasi yang dipakai semua orang: proyek bisa di-run, punya token desain dari dok. 07, dan komponen dasar.
- **File:** `package.json`, `vite.config.ts`, `tsconfig*.json`, `tailwind.config.js`, `postcss.config.js`, `eslint.config.js`, `index.html`, `src/main.tsx`, `src/App.tsx`, `src/index.css`, `src/components/ui/**`
- **Langkah konkret:**
  1. `npm create vite@latest . -- --template react-ts`, lalu pasang `tailwindcss`, `react-router-dom`, `lucide-react`, `vitest`.
  2. Tambah script di `package.json`: `"typecheck": "tsc --noEmit"`, `"test": "vitest run"`, `"lint"`, `"build"`, `"dev"`. Pastikan `strict: true` di `tsconfig`.
  3. Pakai **ui-ux-pro-max** untuk menurunkan dok. 07 jadi token di `tailwind.config.js`: warna (`navy`, `sky`, `teal`, `amber`, `paper`, `ink`), font (Plus Jakarta Sans, Inter, JetBrains Mono), radius, shadow.
  4. Buat `src/components/ui/`: `Button` (varian primary/ghost, ukuran ≥44px), `Badge` (per kategori), `Card`, `ProgressBar` (dengan `role="progressbar"`), `Toast` (`aria-live`).
  5. `src/App.tsx`: routing kosong 6 halaman + 404 (komponen placeholder sederhana).
  6. Tambahkan `@media (prefers-reduced-motion: reduce)` dan gaya `:focus-visible` di `src/index.css`.
- **Larangan anti-slop:** jangan pasang UI kit besar (MUI/Chakra), jangan gradasi ungu, jangan komponen yang belum dipakai.
- **Bukti setor:** screenshot halaman demo komponen di 375px & 1280px + output `typecheck`, `lint`, `test`, `build`.
- **Checklist ACC Hammad:**
  - [x] `npm install && npm run dev` jalan di laptop Hammad *(diverifikasi `npm ci` + `build` + 8/8 tes lokal)*
  - [x] Token warna & font sesuai dok. 07, kontras teks ≥4.5:1 *(terverifikasi 4.84:1–14.83:1 WCAG AA)*
  - [x] Komponen `ui/` bisa dipakai dengan keyboard, fokus terlihat *(termasuk fix ref fokus `Modal` & timer `Toast` di `dd71311`)*
  - [x] `typecheck`, `lint`, `test`, `build` lulus *(8/8 tes di `ui.test.tsx`)*

### Tugas `M2` — Layout Global, Toggle Bahasa & Routing *(Selesai)*
- **Status:** `✅ DISETUJUI HAMMAD` (2026-12-28, PR #7 `6b6c97b`)
- **Branch:** `feat/malik-m2-layout` *(merged & deleted)*
- **File:** `src/components/layout/**` (`Navbar`, `MobileNav`, `Footer`, `SkipLink`, `LanguageToggle`, `layout.test.tsx`), `src/main.tsx`, `src/App.tsx`, `src/pages/NotFoundPage.tsx`
- **Langkah konkret:**
  1. Navbar: logo NomadScholar, menu 5 halaman, toggle `ID | EN` (memanggil `setLanguage` dari `useApp()`), XP mini.
  2. MobileNav (<768px): bottom nav 5 ikon `lucide-react`, `aria-current="page"` untuk halaman aktif. Navbar desktop dan MobileNav tidak boleh dua-duanya masuk urutan Tab.
  3. Skip link "Lewati ke konten", Footer dengan link ringkasan pengurus (opsional).
  4. Halaman 404 ramah + tombol kembali.
- **Bukti setor:** video/GIF pendek ganti bahasa tanpa reload + navigasi keyboard.
- **Checklist ACC Hammad:**
  - [x] Semua label navigasi berganti bahasa tanpa reload *(teruji di `layout.test.tsx`, termasuk toast bahasa terbaru di `07d19bd`)*
  - [x] Nol scroll horizontal di 360px *(spacing mobile `Navbar` dirapatkan di `07d19bd`)*
  - [x] `typecheck`, `lint`, `test`, `build` lulus *(9 file, 53/53 tes lulus)*

### Tugas `M3` — Peta Peluang Interaktif & Halaman Explore *(Selesai)*
- **Status:** `✅ DISETUJUI HAMMAD` (2026-12-28, PR #9 `0eddb1c`)
- **Branch:** `feat/malik-m3-explore` *(merged & deleted)*
- **File:** `src/components/explore/**` (`OpportunityMap`, `CountryPills`, `FilterBar`, `OpportunityCard`, `TrackCard`, `explore.test.tsx`), `src/pages/ExplorePage.tsx`, `src/App.tsx`, `src/components/layout/{Navbar,MobileNav,layout.test}.tsx`
- **Langkah konkret:**
  1. `OpportunityMap`: SVG ringan, 4 pin dari `country.mapPosition`. Hover/fokus menampilkan biaya hidup bulanan (pakai util dari Alghifary). Klik → `/explore?country=JP`. Di bawah peta ada daftar tombol negara untuk keyboard & pembaca layar.
  2. `ExplorePage`: baca `?country=` dari URL, search (judul track, nama peluang, negara), filter kategori (`aria-pressed`), kesulitan, dan jenis peluang. Semua filter instan di klien.
  3. `OpportunityCard` berisi 3 `TrackCard` + tombol bookmark (`toggleBookmark`). `TrackCard`: badge kategori, titik kesulitan, durasi, XP, label *Cocok untukmu* (sesuai minat profil) / *Selesai*.
  4. State kosong: "Tidak ada yang cocok" + tombol reset filter.
- **Bukti setor:** screenshot 375/768/1280px + GIF klik negara → hasil terfilter.
- **Checklist ACC Hammad:**
  - [x] Peta bisa dipakai penuh dengan keyboard *(daftar tombol negara + `OpportunityMap`, teruji di `explore.test.tsx`)*
  - [x] Kombinasi search + 3 filter benar, ada state kosong *(teruji di `explore.test.tsx`)*
  - [x] Grid 1/2/3 kolom sesuai lebar layar *(+ breakpoint `Navbar`/`MobileNav` `lg` bebas overflow 768px)*
  - [x] `typecheck`, `lint`, `test`, `build` lulus *(12 file, 65/65 tes lulus)*

### Tugas `M4` — Halaman Detail Action Track & Claim *(Selesai)*
- **Status:** `✅ DISETUJUI HAMMAD` (2026-12-29, PR #12 `51869fa`, memuat `3044482` + revisi `a2c42b0`)
- **Branch:** `feat/malik-m4-track-detail` *(merged & deleted)*
- **File:** `src/pages/TrackDetailPage.tsx`, `src/pages/TrackDetailPage.test.tsx`, `src/components/track/StepChecklist.tsx`, `src/components/track/ClaimPanel.tsx`, `src/App.tsx`, `src/components/ui/ui.test.tsx`
- **Langkah konkret:**
  1. Layout 2 kolom (desktop) / 1 kolom (mobile). Kiri: tujuan, info peluang induk, `StepChecklist` (memanggil `toggleStep`). Kanan: sticky `ClaimPanel`.
  2. Widget kontekstual: `widget === 'cost-calculator'` → `<CostCalculator>` (Alghifary), `'culture-coach'` → `<CultureCoach>` (Shilah).
  3. `ClaimPanel`: XP, pratinjau `<VisaStamp>` (Alghifary), Readiness peluang sesudah klaim, tombol *Claim Visa Stamp* **disabled sampai semua langkah dicentang**. Klik → `completeTrack()` → animasi stempel + toast.
  4. Kalau belum ada profil: tampilkan ajakan isi profil (komponen dari Shilah). Kalau `:id` tidak ada: state tidak ditemukan.
  5. Link "Track berikutnya" ke track lain yang belum selesai.
- **Checklist ACC Hammad:**
  - [x] Tombol claim terkunci sampai semua langkah dicentang *(teruji di `TrackDetailPage.test.tsx`; + `focus-within:outline` di `StepChecklist.tsx` pada `a2c42b0`)*
  - [x] Setelah klaim: status Selesai, XP naik, data bertahan setelah refresh *(teruji persistensi `localStorage` di `TrackDetailPage.test.tsx`)*
  - [x] ID tidak valid tidak bikin crash *(state ramah 404 teruji)*
  - [x] `typecheck`, `lint`, `test`, `build` lulus *(19 file, 86/86 tes lulus di lokal)*

### Tugas `M5` — Polishing, Deploy Vercel & README
- **Status:** `🔵 SEDANG DIKERJAKAN` *(Bag. 1 ACC & merge 2026-12-29 di PR #14 `bdb676d`; **PERHATIAN v2:** `src/main.tsx` kini menjalankan **`src/desain/Aplikasi.tsx`**, bukan `src/App.tsx` — jalankan `git pull origin main && npm install` sebelum lanjut Bag. 2)*
- **Branch:** `feat/malik-m5-deploy` *(Bag. 1 merged & deleted; buka branch baru mis. `feat/malik-m5-v2-deploy` untuk Bag. 2)*
- **File:** `vercel.json` (sudah memakai `/((?!api/).*)`), konfigurasi deploy Vercel, wiring `Masuk`/`Komunitas` dengan `src/api/client.ts` (lihat `docs/11_BACKEND_DAN_API.md`), `README.md`
- **Langkah konkret (Bag. 2 pada v2):**
  1. Jalankan `git pull origin main && npm install` (menambah `three`, `three-conic-polygon-geometry`, `@neondatabase/serverless`, `@types/node`).
  2. Deploy ke Vercel (`vercel.json` sudah menjaga `/api/*` agar tidak tertelan SPA rewrite), set env `DATABASE_URL` Neon + jalankan `db/schema.sql` jika backend diaktifkan, lalu verifikasi refresh di semua rute tidak 404.
  3. Sambungkan halaman `src/desain/halaman/Masuk.tsx` & `Komunitas.tsx` ke `src/api/client.ts` bersama Alghifary *(aturan cut-off `docs/11`: bila login/Neon belum stabil 30 Des 12.00 WIB, rilis dalam mode demo lokal bersih)*.
  4. Perbarui `README.md`: live URL publik, screenshot asli, dan perbaiki bug milik Malik dari `docs/TEST_REPORT.md` (`A5`).
- **Checklist ACC Hammad:**
  - [ ] Live URL bisa dibuka publik, refresh di semua rute tidak 404
  - [x] Laporan anti-slop PASS untuk halaman Malik *(PR #14: seluruh 6 rute + `CultureCoach`/`ProfilePrompt` teruji)*
  - [ ] README berisi live URL + screenshot asli

### Tugas `M6` — Proposal Bab 4–5 & Edit Video
- **Status:** `🔒 TERKUNCI` *(menunggu `M5`)*
- **File:** `docs/proposal/bab-04-fitur-teknologi.md`, `docs/proposal/bab-05-sitemap-arsitektur.md`, file video
- **Langkah konkret:**
  1. Bab 4: deskripsi fitur + alasan memilih Vite/React/TS/Tailwind. Bab 5: sitemap & diagram arsitektur (boleh ekspor diagram Mermaid dari README).
  2. Edit video pitching ≤5 menit dari rekaman bersama (pembuka kamera menyala → masalah → solusi → demo → penutup), unggah YouTube **publik**.
  3. Jika lolos final: siapkan pitch deck ≤15 halaman (skill `pptx`).

---

## Bagian C — Tugas Shilah (Konten, Bahasa & Cerita)

> **Catatan untuk Shilah & AI agent-nya:** kerjakan hanya 1 tugas yang `🟡 SIAP DIKERJAKAN`. Bentuk data **wajib** mengikuti `src/types/` milik Alghifary. Jangan menyentuh konfigurasi proyek milik Malik.

### Tugas `S1` — Data Dummy Inti & `DESIGN.md` *(Selesai)*
- **Status:** `✅ DISETUJUI HAMMAD` (2026-12-25, PR #4 `8c7e0bd`)
- **Branch:** `feat/shilah-s1-data` *(merged & deleted)*
- **Tujuan:** semua konten yang dibutuhkan aplikasi tersedia rapi dalam dua bahasa.
- **File:** `src/data/opportunities.ts`, `src/data/tracks.ts`, `src/data/countries.ts`, `src/data/squads.ts`, `src/data/checklist.ts`, `DESIGN.md`
- **Langkah konkret:**
  1. `opportunities.ts`: 4 peluang fiktif sesuai dok. 06 bagian 3.1, judul diakhiri "(contoh)".
  2. `tracks.ts`: **12 Action Track** persis sesuai tabel dok. 06 bagian 3.2. Setiap track: `objective` + 3–4 `steps`, semua `{ id, en }`, `stampLabel` maks. 7 huruf.
  3. `countries.ts`: ID, JP, GB, SG dengan kurs & biaya bulanan contoh, `mapPosition`, dan **min. 3 frasa** (teks lokal, cara baca, arti ID/EN).
  4. `squads.ts`: 5–6 squad lintas sekolah/negara dengan `targetOpportunityId`. `checklist.ts`: 6 dokumen global.
  5. `DESIGN.md`: arah desain dari dok. 07 (palet, tipografi, tone copy, larangan) untuk dipakai **anti-slop**.
  6. Pakai **anti-slop** (copywriting) untuk semua teks: kalimat pendek, jelas untuk umur 15–18, tanpa buzzword.
- **Larangan anti-slop:** jangan pakai nama beasiswa/lomba asli dengan tenggat atau nominal karangan. Semua berlabel contoh.
- **Bukti setor:** `npm run typecheck` lulus (data cocok dengan types) + tabel ringkas 12 track.
- **Checklist ACC Hammad:**
  - [x] 12 track, 4 per kategori, 3 per peluang *(persis dok. 06 bagian 3.2, `stampLabel` ≤7 huruf)*
  - [x] Setiap teks punya versi ID & EN yang benar (bukan terjemahan mesin kaku)
  - [x] Semua data fiktif berlabel "contoh" / "sample"
  - [x] `typecheck`, `lint`, `build` lulus *(terverifikasi pasca-merge `main`: 36/36 tes lulus)*

### Tugas `S2` — Kamus Terjemahan & Data Culture Coach *(Selesai)*
- **Status:** `✅ DISETUJUI HAMMAD` (2026-12-26, PR #5 `99ca654`)
- **Branch:** `feat/shilah-s2-i18n` *(merged & deleted)*
- **File:** `src/data/translations.ts`, `src/data/culture.ts`, `src/data/i18n-culture.test.ts` *(+ perbaikan catatan S1 di `countries.ts` & `checklist.ts`)*
- **Langkah konkret:**
  1. `translations.ts`: semua teks UI (navigasi, tombol, judul, label filter, pesan kosong, toast, form, footer) dalam objek `{ id: {...}, en: {...} }` dengan kunci yang sama. Kunci diketik ketat (`keyof`) bersama Alghifary.
  2. `culture.ts`: **min. 2 skenario per negara** (total 8). Tiap skenario: situasi, 2–3 pilihan, satu benar, umpan balik + alasan budaya untuk tiap pilihan.
- **Checklist ACC Hammad:**
  - [x] Tidak ada kunci yang hanya ada di satu bahasa (dicek typecheck & `i18n-culture.test.ts`)
  - [x] Skenario masuk akal dan sopan secara budaya *(8 skenario, 3 opsi, tepat 1 benar, non-stereotip, non-AI)*
  - [x] `typecheck`, `lint`, `build` lulus *(38/38 tes lulus di lokal)*

### Tugas `S3` — Culture Coach & Halaman Beranda *(Selesai)*
- **Status:** `✅ DISETUJUI HAMMAD` (2026-12-29, PR #11 `4afbdd7`, memuat `3b6c145` + revisi `c023a1d`)
- **Branch:** `feat/shilah-s3-home-culture` *(merged & deleted)*
- **File:** `src/components/culture/**` (`CultureCoach`, `ScenarioCard`, `PhraseList`, `DailyPhrase`, `culture.test.tsx`, `index.ts`), `src/data/translations.ts`, `src/pages/HomePage.tsx`, `src/pages/HomePage.test.tsx`
- **Langkah konkret:**
  1. `ScenarioCard`: pilih jawaban (tombol asli, bisa keyboard) → umpan balik dengan **ikon + teks** (bukan warna saja), `aria-live`. Tombol "Coba skenario lain".
  2. `PhraseList`: frasa, cara baca, arti sesuai bahasa aktif. `DailyPhrase`: berganti tiap hari + tombol "frasa lain".
  3. `HomePage`: hero + CTA ganda (*Jelajahi Peluang*, *Buka Dossier*), `<OpportunityMap>` dari Malik, 3 kartu masalah → solusi, `DailyPhrase`, alur 5 langkah.
- **Larangan anti-slop:** jangan label "AI", jangan statistik karangan di hero.
- **Checklist ACC Hammad:**
  - [x] Culture Coach bisa dipakai penuh dengan keyboard *(+ prop opsional `countryCode?: CountryCode` pada `CultureCoach` & `PhraseList` di `c023a1d`)*
  - [x] Beranda rapi di 360px dan 1440px, CTA berfungsi *(+ `<OpportunityMap />`, token `text-teal-ink`/`text-amber-ink`, dan `flex-wrap` di `DailyPhrase`)*
  - [x] `typecheck`, `lint`, `build` lulus *(+ 16 file, 80/80 tes lulus di lokal)*

### Tugas `S4` — Onboarding Profil & Halaman Tentang YEN *(Selesai)*
- **Status:** `✅ DISETUJUI HAMMAD` (2026-12-29, PR #13 `56cec9d`, memuat `19b45ca`; 2 catatan kecil & pengisian `riset.md` dilanjutkan di `S5`)
- **Branch:** `feat/shilah-s4-profile-about` *(merged & deleted)*
- **File:** `src/components/profile/**` (`ProfileForm`, `ProfilePrompt`, `index.ts`, `profile.test.tsx`), `src/pages/AboutPage.tsx`, `src/pages/AboutPage.test.tsx`, `docs/proposal/riset.md`
- **Langkah konkret:**
  1. `ProfileForm` (modal/halaman): nama (`maxLength` 40), sekolah (60), bahasa, minat (min. 1). Validasi dengan pesan error jelas, fokus ke field yang salah. Simpan via `setProfile()`.
  2. `ProfilePrompt`: kartu ajakan isi profil, dipakai Malik di Detail Track dan Alghifary di Dossier.
  3. `AboutPage`: latar YEN, 3 masalah, **tabel pemetaan fitur brief** (dok. 03 bagian 2), 3 sub-tema, privasi data, kredit tim.
  4. Kumpulkan riset singkat 3–5 pelajar + 2 aplikasi sejenis (bahan Bab 2) di `docs/proposal/riset.md`.
- **Checklist ACC Hammad:**
  - [x] Form menolak input kosong dengan pesan yang jelas *(teruji di `profile.test.tsx`, fokus ke field kosong)*
  - [x] Tabel pemetaan fitur brief tampil di halaman Tentang *(5 baris fitur wajib teruji di `AboutPage.test.tsx`)*
  - [x] `typecheck`, `lint`, `build` lulus *(+ 18 file, 83/83 tes lulus di lokal)*

### Tugas `S5` — Polishing, Audit Copy & Screenshot
- **Status:** `🔵 SEDANG DIKERJAKAN` *(Bag. 1 ACC & merge 2026-12-29 di PR #15 `315093b`; versi Inggris penuh + toggle `ID | EN` desktop/mobile sudah aktif di `src/desain/**` — sekarang jalankan `git pull origin main` dan lanjut **proofread `src/desain/data/inggris.ts`** + `riset.md` + screenshot live URL!)*
- **Branch:** `feat/shilah-s5-polish` *(Bag. 1 merged & deleted; buka branch baru mis. `feat/shilah-s5-v2-copy` untuk Bag. 2)*
- **Langkah konkret (Bag. 2 pada v2):**
  1. **PRIORITAS #1 (Proofread terjemahan AI):** baca ulang dan perbaiki seluruh copy bahasa Inggris di `src/desain/data/inggris.ts` dan teks antarmuka di `src/desain/bahasa.ts` (pastikan natural, konsisten, konteks Indonesia jelas bagi juri internasional, nol klaim AI palsu, data contoh tetap jelas).
  2. Lengkapi wawancara nyata 3–5 pelajar + 2 pembanding resmi di `docs/proposal/riset.md` sebelum `S6`.
  3. Ambil screenshot asli semua halaman v2 (375px & 1280px, termasuk tampilan ID & EN) dari live URL Vercel untuk proposal Bab 6 → `docs/proposal/screenshots/`.

### Tugas `S6` — Proposal PDF & Naskah Video
- **Status:** `🔒 TERKUNCI` *(menunggu `S5`)*
- **File:** `docs/proposal/**`
- **Langkah konkret:**
  1. Tulis Bab 1–3, 6, 9–10 mengikuti Lampiran B guidebook. **Bab 10 wajib mengutip `docs/AI_USAGE.md`.**
  2. Gabungkan Bab 4–5 (Malik) dan 7–8 (Alghifary), rapikan layout, ekspor PDF ≤30 halaman (skill `pdf`/`docx`) dengan nama `IDNFEST_WEBDEV_FinalSubmission_NamaTim.pdf`.
  3. Tulis naskah video ≤5 menit (pembuka kamera menyala semua anggota → nama tim & sekolah → masalah → solusi → demo → teknologi → penutup).

---

## Bagian D — Tugas Alghifary (State, Gamifikasi & Kualitas)

> **Catatan untuk Alghifary & AI agent-nya:** kerjakan hanya 1 tugas yang `🟡 SIAP DIKERJAKAN`. `src/types/` adalah kontrak bersama: umumkan setiap perubahan ke tim. Jangan menyentuh `src/data/**` (Shilah) atau konfigurasi milik Malik.

### Tugas `A1` — Kontrak Types & Utils Teruji *(Selesai)*
- **Status:** `✅ DISETUJUI HAMMAD` (2026-12-24, PR #1 `88891eb` + PR #3 `127bd4a`)
- **Branch:** `feat/alghifary-a1-types-utils` *(PR #1 merged & deleted)* · `feat/alghifary-a1-utils` *(PR #3 merged & deleted)*
- **File:** `src/types/index.ts`, `src/utils/*.ts`, `src/utils/*.test.ts`
- **Langkah konkret:**
  1. `src/types/index.ts` persis sesuai dok. 06 bagian 2. **Push types lebih dulu** (PR kecil terpisah boleh) supaya Shilah bisa mulai.
  2. `utils/progress.ts`: `totalXp`, `rankFor`, `nextRank`, `categoryProgress`, `readinessScore(opportunity, state)` (rumus dok. 03 F4), `globalReadiness`.
  3. `utils/squads.ts`: `squadRanking(state)` (XP pengguna masuk ke squad yang diikuti, urut menurun).
  4. `utils/cost.ts`: `livingCost(country, style, months, stipend)` → bulanan lokal, bulanan IDR, total, selisih. `utils/format.ts`: format Rupiah & tanggal sesuai bahasa.
  5. Unit test (vitest) untuk tiap fungsi: kasus normal, nol, batas, track ganda tidak dihitung dua kali.
- **Larangan anti-slop:** nol `any`, nol fungsi yang belum dipakai, nol komentar narasi.
- **Bukti setor:** output `npm test` (jumlah tes) + `typecheck`.
- **Checklist ACC Hammad:**
  - [x] Types sama persis dengan dok. 06 (+ `ChecklistItem` & satuan `mapPosition` 0–100, PR #1 `88891eb`)
  - [x] Readiness Score sesuai rumus, dibulatkan, 0–100 *(teruji di `progress.test.ts`)*
  - [x] Semua util punya tes dan lulus *(28 tes util: `progress` 14, `cost` 5, `squads` 5, `format` 4)*
  - [x] `typecheck`, `lint`, `test`, `build` lulus *(total 36/36 tes lulus di PR #3)*

### Tugas `A2` — AppContext, Storage Tervalidasi & `t()` *(Selesai)*
- **Status:** `✅ DISETUJUI HAMMAD` (2026-12-28, PR #6 `66cf09e`)
- **Branch:** `feat/alghifary-a2-context` *(merged & deleted)*
- **File:** `src/context/AppContext.tsx`, `src/context/AppContext.test.tsx`, `src/hooks/useApp.ts`, `src/utils/storage.ts`, `src/utils/storage.test.ts`
- **Langkah konkret:**
  1. `storage.ts`: `loadState()` membaca key `nomadscholar_state_v1` dalam `try/catch`, **memvalidasi bentuk** setiap field (ID track yang tidak dikenal dibuang). Data rusak → state default. `saveState()` aman jika storage penuh/mode privat.
  2. `AppContext`: state `UserState` + aksi `setProfile`, `setLanguage`, `toggleStep`, `completeTrack` (hanya jika semua langkah dicentang; idempoten), `toggleBookmark`, `toggleChecklist`, `joinSquad`, `leaveSquad`, `resetAll`. Simpan setiap perubahan.
  3. `useApp()` mengembalikan state, aksi, nilai turunan (XP, rank, readiness), dan `t(key)` + `L(localizedText)` sesuai bahasa aktif.
  4. Set `document.documentElement.lang` saat bahasa berganti.
- **Checklist ACC Hammad:**
  - [x] Isi key `localStorage` dengan teks acak → app tetap jalan dengan state default *(teruji di `storage.test.ts` & `AppContext.test.tsx`)*
  - [x] `completeTrack` dua kali tidak menggandakan XP (ada tes) *(teruji idempoten di `AppContext.test.tsx`)*
  - [x] Ganti bahasa tanpa reload *(sinkron `document.documentElement.lang`, `t()`, `L()`)*
  - [x] `typecheck`, `lint`, `test`, `build` lulus *(8 file, 49/49 tes lulus)*

### Tugas `A3` — Kalkulator Biaya Hidup & Halaman Study Squad *(Selesai)*
- **Status:** `✅ DISETUJUI HAMMAD` (2026-12-28, PR #8 `e427f91`)
- **Branch:** `feat/alghifary-a3-calculator-squads` *(merged & deleted)*
- **File:** `src/components/track/CostCalculator.tsx`, `src/components/track/CostCalculator.test.tsx`, `src/components/squad/**` (`SquadPodium`, `SquadRow`), `src/pages/SquadsPage.tsx`, `src/pages/SquadsPage.test.tsx`
- **Langkah konkret:**
  1. `CostCalculator`: pilih negara (default dari track), gaya hidup (hemat 0.8 / normal 1 / nyaman 1.3), lama tinggal (1–24 bulan), tunjangan per bulan. Hasil: rincian per pos + bar, total IDR, sisa/kurang (warna + teks). Hasil di `aria-live`. Label "estimasi contoh".
  2. `SquadsPage`: podium top 3, tabel peringkat (nama, sekolah, target peluang, anggota, XP), tombol Gabung/Keluar, badge *Squad Kamu*, toast saat bergabung. Tanpa profil: ajakan isi profil.
- **Checklist ACC Hammad:**
  - [x] Input kosong/negatif tidak bikin NaN *(teruji di `CostCalculator.test.tsx`)*
  - [x] XP pengguna masuk ke squad yang diikuti dan urutan berubah *(teruji di `SquadsPage.test.tsx`)*
  - [x] Tabel jadi kartu yang rapi di 360px *(kartu bertumpuk mobile → `lg:grid` desktop)*
  - [x] `typecheck`, `lint`, `test`, `build` lulus *(gabungan `main`: 11 file, 60/60 tes lulus)*

### Tugas `A4` — Scholar Dossier, Visa Stamp & Readiness Ring *(Selesai)*
- **Status:** `✅ DISETUJUI HAMMAD` (2026-12-28, PR #10 `b8ac02d`)
- **Branch:** `feat/alghifary-a4-dossier` *(merged & deleted)*
- **File:** `src/components/dossier/**` (`DossierCard`, `VisaStamp`, `VisaStamp.test.tsx`, `ReadinessRing`, `GlobalChecklist`), `src/pages/DossierPage.tsx`, `src/pages/DossierPage.test.tsx`
- **Langkah konkret:**
  1. `VisaStamp`: cap bulat, warna per kategori, miring ±6° (deterministik dari ID track, bukan acak tiap render). Varian terkunci = siluet putus-putus. Animasi klaim (skala 2.2 → 1, ±500ms), mati saat reduced motion.
  2. `DossierCard`: avatar inisial, nama, sekolah, squad, rank, XP, nomor dossier (dibentuk dari nama + XP, font mono).
  3. `ReadinessRing` per peluang yang di-bookmark + skor global. Kalau belum ada bookmark: ajakan ke Explore.
  4. Grid 12 Visa Stamp (yang terkunci menuju track-nya), progress bar per kategori, `GlobalChecklist` (memanggil `toggleChecklist`, Readiness langsung berubah).
  5. Tombol "Hapus data di perangkat ini" dengan konfirmasi.
- **Checklist ACC Hammad:**
  - [x] Stempel & Readiness langsung update setelah klaim/centang *(teruji di `DossierPage.test.tsx`)*
  - [x] Kemiringan stempel stabil (tidak berubah saat render ulang) *(teruji deterministik di `VisaStamp.test.tsx`)*
  - [x] Animasi mati saat `prefers-reduced-motion` *(teruji `prefersReducedMotion()` + `motion-reduce:*`)*
  - [x] `typecheck`, `lint`, `test`, `build` lulus *(gabungan `main`: 14 file, 74/74 tes lulus)*

### Tugas `A5` — Polishing & Uji Lintas Browser
- **Status:** `🔵 SEDANG DIKERJAKAN` *(Bag. 1 ACC & merge 2026-12-29 di PR #16: integrasi `<ProfilePrompt />` di `DossierPage`/`SquadsPage`, fix kontras WCAG AA `CostCalculator`/`VisaStamp`, warning ESLint `3 → 2`, & baseline `docs/TEST_REPORT.md`; **lanjut Bag. 2 pada v2:** `git pull origin main && npm install`, lalu sambungkan `src/desain/rencana.ts` + tombol Keluar + QA 3 browser & HP asli!)*
- **Branch:** `feat/alghifary-a5-qa` *(Bag. 1 merged & deleted; buka branch baru mis. `feat/alghifary-a5-v2-qa` untuk Bag. 2)*
- **File:** `src/desain/rencana.ts` (sambungkan state profil/negara fokus/dokumen ke `src/api/client.ts` + tombol Keluar), `src/desain/desain.test.tsx`, `docs/TEST_REPORT.md`, (opsional) `tests/e2e/**`
- **Langkah konkret (pada v2):**
  1. **State akun & tombol Keluar (`docs/11_BACKEND_DAN_API.md`):** sambungkan `src/desain/rencana.ts` ke `api.me` / `api.updateMe` / `api.logout` (dengan fallback lokal aman saat mode demo tanpa server) dan tambahkan tombol Keluar di Paspor/Nav.
  2. Jalankan checklist dok. 09 di Chrome, Edge, Firefox × 375px, 768px, 1280px **+ uji Globe 3D di HP asli** pada seluruh rute `src/desain/Aplikasi.tsx`.
  3. Tulis `docs/TEST_REPORT.md`: tabel **temuan → perbaikan → lokasi → status**. Kirim bug ke pemilik file lewat Permintaan Serah Terima.
- **Checklist ACC Hammad:**
  - [ ] 3 browser × 3 ukuran sudah diuji dan tercatat
  - [ ] Tidak ada bug kritis yang masih terbuka
  - [ ] Console tanpa error di semua halaman

### Tugas `A6` — Proposal Bab 7–8, Rekam Demo & Checklist Final
- **Status:** `🔒 TERKUNCI` *(menunggu `A5`)*
- **File:** `docs/proposal/bab-07-pengujian-deployment.md`, `docs/proposal/bab-08-catatan-perbaikan.md`
- **Langkah konkret:**
  1. Bab 7 (metode & hasil pengujian, proses deploy) dan Bab 8 (tabel catatan perbaikan) dari `TEST_REPORT.md`.
  2. Rekam layar demo alur lengkap di live URL (bahan video).
  3. Centang ulang seluruh checklist dok. 09 di live URL pada 30 Des.

---

## Template Laporan Setor Tugas (copy-paste ke deskripsi PR)

```markdown
### Laporan Selesai Tugas: [Kode, mis. M1 / S1 / A1]
- **Dikerjakan oleh:** [Malik / Shilah / Alghifary]
- **Branch / PR:** `feat/...`
- **File yang diubah:**
  - `path/file-1`
  - `path/file-2`
- **Yang sudah dikerjakan:**
  - ...
- **Alasan desain 1 baris (untuk tugas UI):**
  - Warna/layout/animasi: ...
- **Screenshot:** 375px · 1280px
- **Laporan anti-slop:** PASS / FAIL (+ yang diperbaiki)
- **Bukti verifikasi nyata:**
  - `npm run typecheck`: LULUS
  - `npm run lint`: LULUS
  - `npm test`: LULUS (... tes)
  - `npm run build`: LULUS
  - Console browser: nol error
- **Pemakaian AI:** sudah dicatat di `docs/AI_USAGE.md` (ya/tidak dipakai)
- **Permintaan serah terima lintas file:** tidak ada / butuh <pemilik> mengubah ...
- **Status:** `🟠 MENUNGGU CEK HAMMAD`, berhenti sampai ada ACC.
```
