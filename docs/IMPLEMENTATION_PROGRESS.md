# NomadScholar — Catatan Progres Implementasi

Dokumen ini mencatat pekerjaan yang **sudah terverifikasi** per tugas di [docs/TASK_BOARD.md](TASK_BOARD.md): file yang berubah, perintah verifikasi nyata, dan keterbatasan yang diketahui. Hammad menambahkan entri setiap kali memberi ACC.

---

## Tugas `H0` — Dokumen, Workflow & Papan Tugas (`✅ DISETUJUI HAMMAD`)

- **Tanggal:** 2026-12-21
- **Pemilik:** Hammad (Tech Lead / Pengawas)

### Perubahan yang Diterapkan
1. **Dokumen perencanaan `docs/00`–`10`:** konsep, scope, PRD, flow, stack, data, design system, keamanan, checklist, pembagian tugas.
2. **Reframing konsep (keputusan tim):** NomadScholar diposisikan sebagai *Global Opportunity Hub*, tidak lagi "paspor apa adanya":
   - Misi → **Action Track** yang melekat ke **Peluang** (4 peluang × 3 track = 12).
   - Paspor Digital → **Scholar Dossier** + **Readiness Score**, dengan **Visa Stamp** tetap ada supaya fitur wajib brief "stempel" terpenuhi.
   - Kartu ungkapan → **Culture Coach** (skenario etika + frasa), sengaja **tidak dilabeli AI**.
   - Papan Tim → **Study Squad** + Squad Leaderboard.
   - Pembeda: **Peta Peluang Interaktif** + **Kalkulator Biaya Hidup**.
   - Tabel pemetaan fitur brief → NomadScholar ada di `docs/03` bagian 2 dan wajib masuk proposal.
3. **Tata kelola tim:** `docs/TEAM_WORKFLOW.md` (peran, gerbang ACC, matriks kepemilikan file, skill, anti-slop, git), `docs/TASK_BOARD.md` (tugas `H0`–`H6`, `M1`–`M6`, `S1`–`S6`, `A1`–`A6`), `AGENTS.md` + `CLAUDE.md` (gerbang untuk AI agent).
4. **Prototipe referensi** di `prototype/` (vanilla JS, konsep lama), dibuat dengan bantuan AI dan dicatat di `docs/AI_USAGE.md`. **Bukan karya final.**

### Hasil Verifikasi Nyata (`H0`)

| Perintah | Status | Ringkasan |
|---|---|---|
| Parser Mermaid v11 untuk semua blok di `README.md` & `docs/*.md` | **LULUS** | Semua diagram ter-parse tanpa error |
| `node --test prototype/tests/store.test.mjs` | **LULUS** | 6/6 tes logika prototipe |

### Keterbatasan yang Diketahui
- Belum ada kode aplikasi di `src/`. Dimulai di `M1`/`A1`/`S1`.
- Prototipe masih memakai konsep & negara lama (JP/DE/KR/AU), hanya untuk referensi pola.

### Tugas Terbuka Berikutnya
- **Malik:** `M1` (`🟡 SIAP DIKERJAKAN`): setup Vite/React/TS/Tailwind + token + komponen `ui/`.
- **Shilah:** `S1` (`🟡 SIAP DIKERJAKAN`): data 4 peluang, 12 track, negara, squad, checklist + `DESIGN.md`.
- **Alghifary:** `A1` (`🟡 SIAP DIKERJAKAN`): `types/` (push duluan) + utils teruji.

---

## Tugas `M1` — Setup Proyek, Design Tokens & Komponen UI Dasar (`✅ DISETUJUI HAMMAD`)

- **Tanggal:** 2026-12-24
- **Pemilik:** Malik Ibrahim
- **PR / Commit:** #2 (`8b63f20`, memuat `f48de74` + revisi `dd71311`)

### Perubahan yang Diterapkan
1. **Fondasi proyek:** setup Vite 6 + React 19 + TypeScript (`strict: true`) + Tailwind CSS 3 + `react-router-dom` + `lucide-react` + ESLint (`@typescript-eslint/no-explicit-any: error`) + Vitest (`jsdom`), mengecualikan `prototype/`.
2. **Design tokens dok. 07:** palet `navy`, `sky`, `teal`, `amber`, `paper`, `surface`, `line`, `ink`, `ink-muted` di `tailwind.config.js` dan CSS variables di `src/index.css`; semua 11 pasangan warna utama lulus WCAG AA (4.84:1–14.83:1); font `Plus Jakarta Sans`, `Inter`, `JetBrains Mono` (`display=swap`); `:focus-visible`; `@media (prefers-reduced-motion: reduce)`.
3. **Komponen `src/components/ui/`:** `Button` (target sentuh ≥44px), `Badge` (mapping kategori dari `src/types/index.ts`), `Card`, `ProgressBar` (`role="progressbar"`, sanitasi batas & `NaN`), `Modal` (`role="dialog"`, focus-trap, `Escape`, `onCloseRef` stabil saat re-render), `Toast` (`aria-live="polite"`, `onDismissRef`), beserta 8 unit test di `src/components/ui/ui.test.tsx`.
4. **Kerangka routing:** 6 halaman utama (`/`, `/explore`, `/tracks/:id`, `/dossier`, `/squads`, `/about`) + 404 di `src/App.tsx` dengan pratinjau interaktif token & komponen pada `/`.

### Hasil Verifikasi Nyata (`M1`)

| Perintah | Status | Ringkasan |
|---|---|---|
| `npm ci` | **LULUS** | 331 paket terpasang bersih di mesin pengawas |
| `npm run typecheck` | **LULUS** | `tsc --noEmit`, 0 error |
| `npm run lint` | **LULUS** | `eslint .`, 0 error, 0 warning |
| `npm test` | **LULUS** | 8/8 tes lulus (`src/components/ui/ui.test.tsx`, termasuk regresi fokus `Modal`) |
| `npm run build` | **LULUS** | `dist/` JS 91.34 kB gzip, CSS 4.17 kB gzip |

### Keterbatasan yang Diketahui
- Gambar screenshot 375px & 1280px belum ditempel sebagai lampiran gambar di komentar PR #2 (diminta menyusul sebagai arsip bukti setor).
- `M2` masih `🔒 TERKUNCI` menunggu ACC Tahap 1 dan `A2` (`useApp()`).
- Catatan lintas tim: `tailwind.config.js` menimpa skala `sky`, `teal`, `amber` bawaan Tailwind menjadi token semantik dok. 07 (`DEFAULT`, `dark`/`ink`, `light`, `border`).

---

## Tugas `A1` — Kontrak Types & Utils Teruji (`✅ DISETUJUI HAMMAD`)

- **Tanggal:** 2026-12-24
- **Pemilik:** Alghifary
- **PR / Commit:** #1 (`88891eb`, types) + #3 (`127bd4a`, memuat `256aaaf` + revisi `2a3c924`)

### Perubahan yang Diterapkan
1. **Kontrak TypeScript (`src/types/index.ts`, PR #1):** seluruh 15 tipe/interface sesuai `docs/06` bagian 2 ditambah `ChecklistItem` (`{ id: string; label: LocalizedText }`) dan kesepakatan satuan persentase `(x: 0-100, y: 0-100)` pada JSDoc `Country.mapPosition`.
2. **Modul utilitas (`src/utils/`, PR #3):**
   - `progress.ts`: `RANKS`, `totalXp`, `rankFor`, `nextRank`, `categoryProgress` (object literal tanpa `as`), `readinessScore` (rumus 70/30 dibulatkan & di-clamp 0–100), `globalReadiness`.
   - `squads.ts`: `squadRanking` (XP user masuk squad diikuti, immutability, tie-break deterministik).
   - `cost.ts`: `LIFESTYLE_MULTIPLIERS` & `livingCost` (sanitasi `NaN`/negatif/bulan 1–24, tanpa export tipe menganggur).
   - `format.ts`: `formatRupiah` & `formatDate` sesuai bahasa `id`/`en`.
3. **Unit test Vitest:** 28 tes baru (`progress.test.ts` 14, `cost.test.ts` 5, `squads.test.ts` 5, `format.test.ts` 4) mencakup kasus normal, nol, batas, input `NaN`/negatif, dan deduplikasi track ganda.

### Hasil Verifikasi Nyata (`A1`)

| Perintah | Status | Ringkasan |
|---|---|---|
| `npm ci` | **LULUS** | 331 paket terpasang bersih di mesin pengawas |
| `npm run typecheck` | **LULUS** | `tsc --noEmit`, 0 error |
| `npm run lint` | **LULUS** | `eslint .`, 0 error, 0 warning |
| `npm test` | **LULUS** | 5 file, 36/36 tes lulus (`cost` 5, `progress` 14, `squads` 5, `format` 4, `ui` 8) |
| `npm run build` | **LULUS** | `dist/` JS 91.34 kB gzip, CSS 4.17 kB gzip |

### Keterbatasan yang Diketahui
- `A2` dibuka (`🟡 SIAP DIKERJAKAN`) karena `A1` & `M1` sudah ACC, namun pengikatan final terhadap `src/data/*` & kamus `translations.ts` masih menunggu `S1` dan `S2` dari Shilah.
- Ambang `RANKS` (`0 / 100 / 300 / 550`) sengaja dipertahankan mengikuti prototipe agar progres rank mudah terlihat saat demo 1–4 track.

---

## Tugas `S1` — Data Dummy Inti & `DESIGN.md` (`✅ DISETUJUI HAMMAD`)

- **Tanggal:** 2026-12-25
- **Pemilik:** Shilah
- **PR / Commit:** #4 (`8c7e0bd`, memuat `21faed0`)

### Perubahan yang Diterapkan
1. **Data peluang & track (`src/data/opportunities.ts`, `src/data/tracks.ts`):** 4 peluang fiktif berlabel `(contoh)`/`(sample)` (`opp-jp-exchange`, `opp-gb-scholarship`, `opp-sg-competition`, `opp-id-camp`) dan 12 Action Track dwibahasa (4 per kategori, 3 per peluang, `stampLabel` 2–6 huruf, 3–4 langkah per track) sesuai `docs/06` bagian 3.1–3.2.
2. **Data negara, squad, & checklist (`src/data/countries.ts`, `src/data/squads.ts`, `src/data/checklist.ts`):** 4 negara (`ID`, `JP`, `GB`, `SG`) lengkap dengan biaya/kurs contoh, `mapPosition` persen `0–100`, 3 frasa/negara; 5 Study Squad lintas sekolah/negara; dan 6 dokumen global bertipe `ChecklistItem[]`.
3. **Panduan desain (`DESIGN.md`):** arah desain, palet dok. 07, tipografi, tone copy, interaksi, dan aturan anti-slop di root repo.

### Hasil Verifikasi Nyata (`S1`, pasca-merge `main`)

| Perintah | Status | Ringkasan |
|---|---|---|
| `npm ci` | **LULUS** | 331 paket terpasang bersih di mesin pengawas |
| `npm run typecheck` | **LULUS** | `tsc --noEmit`, 0 error (cocok ketat dengan `src/types/index.ts`) |
| `npm run lint` | **LULUS** | `eslint .`, 0 error, 0 warning |
| `npm test` | **LULUS** | 5 file, 36/36 tes lulus |
| `npm run build` | **LULUS** | `dist/` JS 91.34 kB gzip, CSS 4.17 kB gzip |

### Keterbatasan yang Diketahui
- 2 catatan copy minor non-blocking untuk dirapikan saat `S2`/`S5`: typo `te-ri-ma ka-siH` di `src/data/countries.ts:13` dan teks masa berlaku paspor `lebih dari 18 bulan` di `src/data/checklist.ts:6` (standar internasional umumnya minimal 6 bulan).

---

## Tugas `H1` — ACC Tahap 1 & Proteksi `main` (`✅ DISETUJUI HAMMAD`)

- **Tanggal:** 2026-12-25
- **Pemilik:** Hammad (Tech Lead / Pengawas)
- **Hasil:** Proteksi branch `main` aktif (wajib PR + 1 approval, `dismiss_stale_reviews`, larang force push & delete), seluruh 4 collaborator aktif (`hmad28`, `likdevsec`, `ghifaila25-art`, `obado14`), seluruh tugas Tahap 1 lulus verifikasi lokal dan di-merge berurutan (`A1` PR #1 `88891eb` → `M1` PR #2 `8b63f20` → `A1` PR #3 `127bd4a` → `S1` PR #4 `8c7e0bd`). Membuka Tahap 2 (`S2` & `A2` aktif, `H2` dimulai; `M2` menunggu `A2` untuk `useApp()`).

---

## Tugas `S2` — Kamus Terjemahan & Data Culture Coach (`✅ DISETUJUI HAMMAD`)

- **Tanggal:** 2026-12-26
- **Pemilik:** Shilah
- **PR / Commit:** #5 (`99ca654`, memuat `078b0d3` + `fb0345b`)

### Perubahan yang Diterapkan
1. **Kamus UI dwibahasa (`src/data/translations.ts`):** 95+ kunci UI ID/EN terkunci ketat dengan `export type TranslationKey = keyof typeof id` dan `en: Record<TranslationKey, string>`, copy singkat untuk pelajar 15–18 tahun tanpa buzzword dan tanpa klaim AI.
2. **Skenario Culture Coach (`src/data/culture.ts`):** 8 skenario (2 per negara: `ID`, `JP`, `GB`, `SG`), masing-masing 3 opsi dengan tepat 1 jawaban benar beserta umpan balik sopan dan non-stereotip dalam ID & EN.
3. **Unit test & perbaikan catatan `S1`:** 2 tes baru di `src/data/i18n-culture.test.ts` (validasi 8 skenario + kesejajaran kunci ID/EN), serta perbaikan `src/data/countries.ts:13` (`te-ri-ma ka-sih`) dan `src/data/checklist.ts:6` (aturan masa berlaku paspor sering kali minimal 6 bulan).

### Hasil Verifikasi Nyata (`S2`)

| Perintah | Status | Ringkasan |
|---|---|---|
| `npm ci` | **LULUS** | 331 paket terpasang bersih di mesin pengawas |
| `npm run typecheck` | **LULUS** | `tsc --noEmit`, 0 error |
| `npm run lint` | **LULUS** | `eslint .`, 0 error, 0 warning |
| `npm test` | **LULUS** | 6 file, 38/38 tes lulus (`i18n-culture` 2, `cost` 5, `progress` 14, `squads` 5, `format` 4, `ui` 8) |
| `npm run build` | **LULUS** | `dist/` JS 91.34 kB gzip, CSS 4.19 kB gzip |

### Keterbatasan yang Diketahui
- Beberapa kunci tambahan untuk halaman tahap berikutnya (`skipLink`, 404, `form.interestsRequired`, label kalkulator) belum termasuk di 95 kunci awal dan dapat ditambahkan via handoff saat integrasi `M2`/`S3`/`A3`.
- `S3` masih `🔒 TERKUNCI` menunggu `A2` (`useApp()`) dan `M2` (layout global).

---

## Tugas `A2` — AppContext, Storage Tervalidasi & `t()` (`✅ DISETUJUI HAMMAD`)

- **Tanggal:** 2026-12-28
- **Pemilik:** Alghifary
- **PR / Commit:** #6 (`66cf09e`, memuat `2b8192f`)

### Perubahan yang Diterapkan
1. **Persistensi tervalidasi (`src/utils/storage.ts`, `src/utils/storage.test.ts`):** `loadState()` & `saveState()` pada key `nomadscholar_state_v1` dengan `try/catch`, runtime type guards tanpa `any`/`as`, validasi terhadap seluruh ID resmi di `src/data/*`, batas `maxLength` 40/60, deduplikasi ID, dan fallback aman ke state default saat storage rusak/penuh/tidak tersedia.
2. **State global & i18n (`src/context/AppContext.tsx`, `src/context/AppContext.test.tsx`, `src/hooks/useApp.ts`):** `AppProvider` dengan seluruh 9 aksi (`setProfile`, `setLanguage`, `toggleStep`, `completeTrack` idempoten & wajib semua langkah tercentang, `toggleBookmark`, `toggleChecklist`, `joinSquad`, `leaveSquad`, `resetAll`), auto-save ke `localStorage`, sinkronisasi `document.documentElement.lang`, nilai turunan dari `src/utils/`, `t(key: TranslationKey)`, `L(LocalizedText)`, serta hook `useApp()` dengan guard error di luar provider.

### Hasil Verifikasi Nyata (`A2`)

| Perintah | Status | Ringkasan |
|---|---|---|
| `npm run typecheck` | **LULUS** | `tsc --noEmit`, 0 error |
| `npm run lint` | **LULUS** | `eslint .`, 0 error, 1 warning non-blocking (`react-refresh/only-export-components` pada `AppContext`) |
| `npm test` | **LULUS** | 8 file, 49/49 tes lulus (`storage` 6, `AppContext` 5, `i18n-culture` 2, `cost` 5, `progress` 14, `squads` 5, `format` 4, `ui` 8) |
| `npm run build` | **LULUS** | `dist/` JS 91.34 kB gzip, CSS 4.19 kB gzip |

### Keterbatasan yang Diketahui
- `<AppProvider>` dipasang pada root aplikasi oleh Malik di `M2` (`src/main.tsx`).
- 1 warning ESLint `react-refresh/only-export-components` pada `export const AppContext` bersifat non-blocking.
- Demi mengejar deadline 30 Des, `M2` (Malik), `S3` (Shilah), dan `A3` (Alghifary) dibuka paralel setelah PR #6 merge karena tidak saling tumpang tindih file.

---

## Tugas `M2` — Layout Global, Toggle Bahasa & Routing (`✅ DISETUJUI HAMMAD`)

- **Tanggal:** 2026-12-28
- **Pemilik:** Malik Ibrahim
- **PR / Commit:** #7 (`6b6c97b`, memuat `31e9ac7` + revisi `07d19bd`)

### Perubahan yang Diterapkan
1. **Root state & layout global:** `<AppProvider>` dipasang di `src/main.tsx`; komponen `Navbar`, `MobileNav`, `Footer` (dengan modal Ringkasan Pengurus contoh), `SkipLink`, `LanguageToggle` (`ID | EN`, `aria-pressed`), dan `NotFoundPage` terhubung ke `useApp()`.
2. **Perbaikan review (`07d19bd`):** `toastKey` memperbaiki toast ganti bahasa agar tampil dalam bahasa terbaru; satuan `weeklyGrowth` modal Footer diubah menjadi `{t('common.xp')}`; spacing `Navbar` mobile dirapatkan untuk viewport 360px; urutan `docs/AI_USAGE.md` dirapikan.
3. **Unit/integration test:** 4 tes baru di `src/components/layout/layout.test.tsx` (ganti bahasa tanpa reload + toast, eksklusivitas Tab `Navbar`/`MobileNav`, `SkipLink`, modal Footer, 404 dwibahasa).

### Hasil Verifikasi Nyata (`M2`)

| Perintah | Status | Ringkasan |
|---|---|---|
| `npm run typecheck` | **LULUS** | `tsc --noEmit`, 0 error |
| `npm run lint` | **LULUS** | `eslint .`, 0 error (1 warning pre-existing di `AppContext.tsx`) |
| `npm test` | **LULUS** | 9 file, 53/53 tes lulus |
| `npm run build` | **LULUS** | `dist/` JS 101.45 kB gzip, CSS 4.46 kB gzip |

---

## Tugas `H2` — ACC Tahap 2 & Cek Kontrak (`✅ DISETUJUI HAMMAD`)

- **Tanggal:** 2026-12-28
- **Pemilik:** Hammad (Tech Lead / Pengawas)
- **Hasil:** Seluruh Tahap 2 (`S2` PR #5 `99ca654`, `A2` PR #6 `66cf09e`, `M2` PR #7 `6b6c97b`) terverifikasi & merge ke `main`. Memulai `H3` dan membuka `M3` (melengkapi `S3` & `A3` yang sudah aktif paralel).

---

## Tugas `A3` — Kalkulator Biaya Hidup & Halaman Study Squad (`✅ DISETUJUI HAMMAD`)

- **Tanggal:** 2026-12-28
- **Pemilik:** Alghifary
- **PR / Commit:** #8 (`e427f91`, memuat `b30100f` + resolusi merge 1 baris `docs/AI_USAGE.md`)

### Perubahan yang Diterapkan
1. **Kalkulator Biaya Hidup (`src/components/track/CostCalculator.tsx`):** pilihan negara (default non-ID `JP` atau prop `defaultCountryId`), 3 gaya hidup (`0.8×`/`1×`/`1.3×`, `aria-pressed`), sanitasi input kosong/non-angka/negatif nol `NaN`, rincian + bar visual, total IDR, status surplus/seimbang/kurang (warna + ikon + teks), `aria-live="polite"`, dan label `Estimasi contoh`.
2. **Study Squad (`src/components/squad/SquadPodium.tsx`, `SquadRow.tsx`, `src/pages/SquadsPage.tsx`):** podium top 3 semantik (`<ol>` #1–#3), baris peringkat responsif (kartu 360px → grid desktop), XP pengguna masuk ke ranking squad, badge `Squad kamu`, toast `aria-live`, dan kartu ajakan profil saat `profile === null`.
3. **Unit/component test:** 7 tes baru (`CostCalculator.test.tsx` 5 tes, `SquadsPage.test.tsx` 2 tes).

### Hasil Verifikasi Nyata (`A3`, gabungan di `main` pasca `M2`)

| Perintah | Status | Ringkasan |
|---|---|---|
| `npm run typecheck` | **LULUS** | `tsc --noEmit`, 0 error |
| `npm run lint` | **LULUS** | `eslint .`, 0 error (1 warning pre-existing di `AppContext.tsx`) |
| `npm test` | **LULUS** | 11 file, 60/60 tes lulus |
| `npm run build` | **LULUS** | `dist/` JS 101.45 kB gzip, CSS 5.07 kB gzip |

### Keterbatasan yang Diketahui
- `<SquadsPage />` belum disambungkan ke rute `/squads` di `src/App.tsx` (handoff ke Malik di `M3`), dan `<CostCalculator />` dipasang di Detail Track saat `M4`.
- `A4` dibuka (`🟡 SIAP DIKERJAKAN`) untuk Alghifary pasca `A3` ACC.

---

## Tugas `M3` — Peta Peluang Interaktif & Halaman Explore (`✅ DISETUJUI HAMMAD`)

- **Tanggal:** 2026-12-28
- **Pemilik:** Malik Ibrahim
- **PR / Commit:** #9 (`0eddb1c`, memuat `44e0931`)

### Perubahan yang Diterapkan
1. **Peta & filter Explore (`src/components/explore/*`, `src/pages/ExplorePage.tsx`):** `OpportunityMap` (SVG ringan, 4 pin persen `mapPosition`, preview biaya hidup via `livingCost()`/`formatRupiah()`, daftar tombol keyboard), `CountryPills`, `FilterBar` (search + 3 filter `aria-pressed` + reset), `OpportunityCard` (progress + `toggleBookmark`), `TrackCard` (dots 1–3, *Cocok untukmu* / *Track selesai*, link `/tracks/:id`), dan `ExplorePage` (`?country=`, grid 1/2/3 kolom, state kosong).
2. **Integrasi rute & responsif tablet:** memasang `<ExplorePage />` di `/explore` dan `<SquadsPage />` di `/squads` pada `src/App.tsx` (handoff PR #8), serta menyesuaikan breakpoint `Navbar`/`MobileNav` ke `lg` (1024px) agar layar 768px bebas overflow.
3. **Unit/integration test:** 5 tes baru di `src/components/explore/explore.test.tsx`.

### Hasil Verifikasi Nyata (`M3`)

| Perintah | Status | Ringkasan |
|---|---|---|
| `npm run typecheck` | **LULUS** | `tsc --noEmit`, 0 error |
| `npm run lint` | **LULUS** | `eslint .`, 0 error (1 warning pre-existing di `AppContext.tsx`) |
| `npm test` | **LULUS** | 12 file, 65/65 tes lulus |
| `npm run build` | **LULUS** | `dist/` JS 109.49 kB gzip, CSS 5.47 kB gzip |

---

## Tugas `A4` — Scholar Dossier, Visa Stamp & Readiness Ring (`✅ DISETUJUI HAMMAD`)

- **Tanggal:** 2026-12-28
- **Pemilik:** Alghifary
- **PR / Commit:** #10 (`b8ac02d`, memuat `823a3dd` + resolusi merge 1 baris `docs/AI_USAGE.md`)

### Perubahan yang Diterapkan
1. **Komponen Dossier (`src/components/dossier/*`):** `VisaStamp` (cap bulat warna kategori, tilt deterministik ±6° via `getStampTilt`, siluet putus-putus terkunci + ikon `Lock` + teks status, animasi 2.2→1 ~500ms mati saat `prefers-reduced-motion`), `DossierCard` (inisial, rank, XP, progress `nextRank`, nomor dossier mono deterministik `buildDossierNumber`), `ReadinessRing` (`role="progressbar"` SVG), dan `GlobalChecklist` (6 dokumen global).
2. **Halaman Dossier (`src/pages/DossierPage.tsx`):** kartu ajakan profil inline saat `profile === null`, `DossierCard`, `ReadinessRing` global & bookmark (empty state → `/explore`), progress bar 3 kategori, grid 12 stempel 2→6 kolom ke `/tracks/:id`, `GlobalChecklist`, serta tombol reset data dengan Modal konfirmasi + Toast.
3. **Unit/component test:** 9 tes baru (`VisaStamp.test.tsx` 4 tes, `DossierPage.test.tsx` 5 tes).

### Hasil Verifikasi Nyata (`A4`, gabungan di `main` pasca `M3`)

| Perintah | Status | Ringkasan |
|---|---|---|
| `npm run typecheck` | **LULUS** | `tsc --noEmit`, 0 error |
| `npm run lint` | **LULUS** | `eslint .`, 0 error (3 warning non-blocking `react-refresh/only-export-components`) |
| `npm test` | **LULUS** | 14 file, 74/74 tes lulus |
| `npm run build` | **LULUS** | `dist/` JS 109.49 kB gzip, CSS 5.97 kB gzip |

### Keterbatasan yang Diketahui
- `<DossierPage />` disambungkan ke rute `/dossier` di `src/App.tsx` oleh Malik di `M4`.
- `A5` masih `🔒 TERKUNCI` menunggu `M4` dan `S4` selesai agar uji lintas browser mencakup seluruh 6 halaman.

---

## Tugas `S3` — Culture Coach & Halaman Beranda (`✅ DISETUJUI HAMMAD`)

- **Tanggal:** 2026-12-29
- **Pemilik:** Shilah
- **PR / Commit:** #11 (`4afbdd7`, memuat `3b6c145` + sinkron `71d3bcd` + revisi `c023a1d`)

### Perubahan yang Diterapkan
1. **Komponen Culture Coach (`src/components/culture/*`):** `ScenarioCard` (tombol keyboard-accessible `aria-pressed`, umpan balik ikon + teks `role="status" aria-live="polite"`, nol klaim AI), `CultureCoach` (mendukung prop opsional `countryCode?: CountryCode` + fallback aman), `PhraseList` (mendukung prop opsional `countryCode?: CountryCode`), dan `DailyPhrase` (rotasi harian + tombol *Frasa lain* dengan `flex-wrap`).
2. **Halaman Beranda & kamus UI (`src/pages/HomePage.tsx`, `src/data/translations.ts`):** hero dwibahasa dengan CTA ganda (`/explore` & `/dossier`), `<OpportunityMap />` interaktif dari `M3`, 3 kartu masalah → solusi, `CultureCoach` + `DailyPhrase`, dan alur 5 langkah; seluruh token warna memakai `text-teal-ink` & `text-amber-ink` berkontras WCAG AA.
3. **Unit/component test:** 6 tes baru (`culture.test.tsx` 4 tes termasuk filter `countryCode="JP"`, `HomePage.test.tsx` 2 tes termasuk verifikasi `<OpportunityMap />`).

### Hasil Verifikasi Nyata (`S3`)

| Perintah | Status | Ringkasan |
|---|---|---|
| `npm run typecheck` | **LULUS** | `tsc --noEmit`, 0 error |
| `npm run lint` | **LULUS** | `eslint .`, 0 error (3 warning pre-existing `react-refresh/only-export-components`) |
| `npm test` | **LULUS** | 16 file, 80/80 tes lulus |
| `npm run build` | **LULUS** | `dist/` JS 109.96 kB gzip, CSS 6.10 kB gzip |

### Keterbatasan yang Diketahui
- `<HomePage />` belum disambungkan ke rute `/` di `src/App.tsx` dan `<CultureCoach countryCode={country.code} />` belum menggantikan kartu sementara di `TrackDetailPage` (area kepemilikan Malik, disambungkan setelah `M4`/`S4` pada `M5`).

---

## Tugas `H3` — ACC Tahap 3 (`✅ DISETUJUI HAMMAD`)

- **Tanggal:** 2026-12-29
- **Pemilik:** Hammad (Tech Lead / Pengawas)
- **Hasil:** Seluruh Tahap 3 (`A3` PR #8 `e427f91`, `M3` PR #9 `0eddb1c`, `S3` PR #11 `4afbdd7`) lulus verifikasi lokal (16 file, 80/80 tes) dan merge ke `main`. Membuka `S4` (`🟡 SIAP DIKERJAKAN`) sehingga seluruh tugas Tahap 4 aktif (`A4` ✅, `M4` `🔴 REVISI`, `S4` `🟡 SIAP`).

---

## Tugas `S4` — Onboarding Profil & Halaman Tentang YEN (`✅ DISETUJUI HAMMAD`)

- **Tanggal:** 2026-12-29
- **Pemilik:** Shilah
- **PR / Commit:** #13 (`56cec9d`, memuat `19b45ca`)

### Perubahan yang Diterapkan
1. **Onboarding profil (`src/components/profile/ProfileForm.tsx`, `ProfilePrompt.tsx`, `index.ts`):** form nama (`maxLength` 40), sekolah (`maxLength` 60), bahasa (`id`/`en`), minat (min. 1) dengan validasi error `role="alert"` dan pemindahan fokus otomatis ke field kosong pertama; `ProfilePrompt` reusable (mode callback `onEdit` atau tautan ke `/about`).
2. **Halaman Tentang YEN (`src/pages/AboutPage.tsx`):** latar YEN, 3 tantangan utama, tabel pemetaan 5 fitur wajib brief (`overflow-x-auto`), 3 kartu tema/sub-tema, penjelasan privasi `localStorage`, form profil + toast konfirmasi, dan kredit tim.
3. **Kerangka riset & unit test (`docs/proposal/riset.md`, `profile.test.tsx`, `AboutPage.test.tsx`):** metode wawancara 3–5 pelajar & template pembanding (nol angka fiktif) + 3 tes komponen/halaman baru.

### Hasil Verifikasi Nyata (`S4`)

| Perintah | Status | Ringkasan |
|---|---|---|
| `npm run typecheck` | **LULUS** | `tsc --noEmit`, 0 error |
| `npm run lint` | **LULUS** | `eslint .`, 0 error (3 warning pre-existing `react-refresh/only-export-components`) |
| `npm test` | **LULUS** | 18 file, 83/83 tes lulus |
| `npm run build` | **LULUS** | `dist/` JS 109.96 kB gzip, CSS 6.21 kB gzip |

### Keterbatasan yang Diketahui (Dicatat untuk `S5` & `M5`)
- Hammad tidak mengedit `src/` sesuai kontrak `AGENTS.md`, sehingga 2 perbaikan minor dicatat sebagai tindak lanjut wajib Shilah di `S5`: (1) `ProfileForm.tsx:46,73,130` memakai `L(...)` dari `useApp()` agar sinkron real-time saat toggle Navbar + hapus `as Language`; (2) 3 kartu sub-tema di `AboutPage.tsx:157-182` diselaraskan ke **Technology**, **Language**, **Leadership** (dok. 01 bag. 4).
- `docs/proposal/riset.md` masih berupa kerangka wawancara & pembanding generik; wajib diisi catatan wawancara nyata + 2 pembanding resmi sebelum `S6`.
- Wiring rute `/about` ke `<AboutPage />` di `src/App.tsx` dilakukan Malik di `M5`.

---

## Tugas `M4` — Halaman Detail Action Track & Claim (`✅ DISETUJUI HAMMAD`)

- **Tanggal:** 2026-12-29
- **Pemilik:** Malik Ibrahim
- **PR / Commit:** #12 (`51869fa`, memuat `3044482` + revisi `a2c42b0`)

### Perubahan yang Diterapkan
1. **Detail Action Track (`src/pages/TrackDetailPage.tsx`, `StepChecklist.tsx`, `ClaimPanel.tsx`):** layout 2 kolom desktop / 1 kolom mobile; `StepChecklist` dengan target sentuh `min-h-11`, `ProgressBar`, dan `focus-within:outline` (`a2c42b0`); `ClaimPanel` sticky menampilkan `<VisaStamp />` (Alghifary), pratinjau kenaikan `readinessScore()`, tombol Klaim terkunci sampai seluruh langkah tercentang, lalu memanggil `completeTrack()` + toast `+XP`; widget `<CostCalculator />` untuk `widget === 'cost-calculator'`, kartu frasa sementara untuk `culture-coach`, tautan track berikutnya, dan state ramah 404 untuk ID tidak valid.
2. **Routing & tes integrasi (`src/App.tsx`, `TrackDetailPage.test.tsx`, `ui.test.tsx`):** menyambungkan `<TrackDetailPage />` pada `/tracks/:id` dan `<DossierPage />` pada `/dossier` di `src/App.tsx`, ditambah 3 tes integrasi (kunci klaim + persistensi `localStorage`, widget kalkulator/frasa, state invalid ID + rute `/dossier`).

### Hasil Verifikasi Nyata (`M4`)

| Perintah | Status | Ringkasan |
|---|---|---|
| `npm run typecheck` | **LULUS** | `tsc --noEmit`, 0 error |
| `npm run lint` | **LULUS** | `eslint .`, 0 error (3 warning pre-existing `react-refresh/only-export-components`) |
| `npm test` | **LULUS** | 19 file, 86/86 tes lulus |
| `npm run build` | **LULUS** | `dist/` JS 120.43 kB gzip, CSS 6.30 kB gzip |

### Keterbatasan yang Diketahui (Dilanjutkan di `M5`)
- Wiring `<HomePage />` (`/`), `<AboutPage />` (`/about`), `<CultureCoach countryCode={country.code} />` + `<PhraseList />`, serta `<ProfilePrompt />` di `TrackDetailPage.tsx` dilanjutkan Malik di `M5`.

---

## Tugas `H4` — ACC Tahap 4 (`✅ DISETUJUI HAMMAD`)

- **Tanggal:** 2026-12-29
- **Pemilik:** Hammad (Tech Lead / Pengawas)
- **Hasil:** Seluruh Tahap 4 (`A4` PR #10 `b8ac02d`, `S4` PR #13 `56cec9d`, `M4` PR #12 `51869fa`) lulus verifikasi lokal (19 file, 86/86 tes) dan merge ke `main`. Memulai `H5` dan membuka seluruh Tahap 5 secara paralel (`M5`, `S5`, `A5` semua `🟡 SIAP DIKERJAKAN`).

---

## Tugas `M5` (Bagian 1) & `S5` (Bagian 1) — Integrasi 6 Rute, `vercel.json` & Polishing Copy (`🔵 SEDANG DIKERJAKAN`)

- **Tanggal:** 2026-12-29
- **Pemilik:** Malik Ibrahim (`M5` PR #14 `bdb676d`, memuat `c616033`) & Shilah (`S5` PR #15 `315093b`, memuat `72caf2d`)

### Perubahan yang Diterapkan
1. **Integrasi penuh 6 halaman & SPA rewrite (`M5` PR #14):** `src/App.tsx` kini merender `<HomePage />` (`/`), `<ExplorePage />` (`/explore`), `<TrackDetailPage />` (`/tracks/:id`), `<DossierPage />` (`/dossier`), `<SquadsPage />` (`/squads`), `<AboutPage />` (`/about`), dan `<NotFoundPage />` (`*`); `src/pages/TrackDetailPage.tsx` memakai `<ProfilePrompt />`, `<CultureCoach countryCode={country.code} />`, dan `<PhraseList countryCode={country.code} />`; menambah `vercel.json` rewrite SPA (`/(.*) -> /index.html`); memperbarui struktur folder & perintah lokal `README.md` serta tes integrasi `TrackDetailPage.test.tsx`.
2. **Polishing & konsistensi copy (`S5` PR #15):** `src/components/profile/ProfileForm.tsx` kini memakai `L(...)` dari `useApp()` agar ikut berubah real-time saat toggle bahasa Navbar dan menghapus cast `as Language` (ditambah tes bilingual di `profile.test.tsx`); `src/pages/AboutPage.tsx` menyelaraskan 3 sub-tema resmi (**Technology**, **Language**, **Leadership**); `docs/proposal/riset.md` mencantumkan status pengumpulan data wawancara & pembanding secara transparan.

### Hasil Verifikasi Nyata (Gabungan PR #14 + PR #15)

| Perintah | Status | Ringkasan |
|---|---|---|
| `npm run typecheck` | **LULUS** | `tsc --noEmit`, 0 error |
| `npm run lint` | **LULUS** | `eslint .`, 0 error (3 warning pre-existing `react-refresh/only-export-components`) |
| `npm test` | **LULUS** | 19 file, 87/87 tes lulus |
| `npm run build` | **LULUS** | `dist/` JS 128.51 kB gzip, CSS 6.29 kB gzip |

### Sisa Pekerjaan Tahap 5 (`M5` Bag. 2, `S5` Bag. 2, `A5`)
- **Malik (`M5` Bag. 2):** deploy publik ke Vercel, verifikasi refresh rute SPA di live URL, pasang live URL + screenshot asli di `README.md`, dan perbaiki bug milik Malik dari `A5` bila ada.
- **Shilah (`S5` Bag. 2):** ambil screenshot 375px & 1280px dari live URL ke `docs/proposal/screenshots/` dan lengkapi catatan wawancara 3–5 pelajar + verifikasi 2 pembanding resmi di `docs/proposal/riset.md` sebelum `S6`.
- **Alghifary (`A5`):** pasang `<ProfilePrompt />` di `DossierPage`/`SquadsPage`, jalankan QA 3 browser × 3 ukuran di seluruh 6 halaman nyata, dan susun `docs/TEST_REPORT.md`.

---

## Pembaruan Arsitektur v2 — Desain Baru (`src/desain/**`) & Fondasi Backend (`api/**`) (`🔵 INTEGRASI TAHAP 5`)

- **Tanggal:** 2026-12-29
- **Catatan:** Pembaruan desain visual baru dari Claude Design / Claude Code serta kode backend Vercel Functions + Neon Postgres (`docs/11_BACKEND_DAN_API.md`) dimasukkan ke `main` agar seluruh tim langsung menyambungkan fitur tersisa di Tahap 5. Kode aplikasi awal (`src/App.tsx`, `src/pages/*`, `src/components/*`) tetap dipertahankan sebagai arsip dan seluruh tesnya tetap lulus.

### Perubahan yang Diterapkan
1. **Frontend v2 (`src/desain/**`, `public/gambar/**`, `public/globe/**`, `src/main.tsx`, `index.html`, `public/favicon.svg`, `package.json`):** entry point `src/main.tsx` kini merender `src/desain/Aplikasi.tsx` (10 rute: `/`, `/explore`, `/checklist`, `/tracks/:id`, `/dossier`, `/komunitas`, `/squads`, `/masuk`, `/about`, `*`), Globe 3D Three.js (`three`, `three-conic-polygon-geometry`), 17 negara + 57 aset gambar/tekstur, dan 9 tes baru di `src/desain/desain.test.tsx`.
2. **Backend Serverless Neon (`api/**`, `db/schema.sql`, `src/api/client.ts`, `docs/11_BACKEND_DAN_API.md`, `vercel.json`):** endpoint auth (`scrypt` + cookie `HttpOnly` + rate limit), `/api/me`, `/api/threads`, `/api/threads/:id`, `/api/react`, dan `vercel.json` dengan rewrite `/((?!api/).*) -> /index.html`.

### Hasil Verifikasi Nyata (v2 + API di `main`)

| Perintah | Status | Ringkasan |
|---|---|---|
| `npm install` | **LULUS** | +26 paket (`three`, `three-conic-polygon-geometry`, `@neondatabase/serverless`, `@types/node`) |
| `npm run typecheck` | **LULUS** | `tsc --noEmit`, 0 error |
| `npx tsc --noEmit -p api/tsconfig.json` | **LULUS** | 0 error |
| `npm run lint` | **LULUS** | `eslint .`, 0 error (3 warning pre-existing di file lama) |
| `npm test` | **LULUS** | 20 file, 96/96 tes lulus (87 tes tim + 9 tes `desain.test.tsx`) |
| `npm run build` | **LULUS** | `dist/` JS 143.60 kB gzip + chunk Globe 3D `mesin` 530.68 kB gzip, CSS 2.33 kB gzip |

### Kekurangan Terbuka yang Wajib Dibereskan Tim di Tahap 5
1. **Tombol `ID | EN` belum berfungsi** di `src/desain/**` (**PRIORITAS #1 — Shilah `S5` bag. 2**, fitur wajib brief #4).
2. **Login & forum belum tersambung ke Neon (`api/**`)** dan belum ada tombol Keluar (**Malik `M5` bag. 2** + **Alghifary `A5`**; cut-off 30 Des 12.00 WIB bila belum stabil).
3. **Globe 3D belum diuji di HP asli** (**Alghifary `A5`** QA lintas browser & HP asli).
4. **Dokumen `docs/05`, `docs/06`, `docs/08`** perlu diselaraskan dengan `docs/11_BACKEND_DAN_API.md` sebelum proposal final (`S6`/`M6`/`A6`).

---

## Pembaruan Dwibahasa v2 (`ID | EN` Penuh di `src/desain/**`) (`🔵 INTEGRASI TAHAP 5`)

- **Tanggal:** 2026-12-29
- **Catatan:** Implementasi bahasa Inggris penuh untuk seluruh antarmuka, 17 negara, 16 langkah checklist, stempel, dan forum contoh pada desain v2 (`src/desain/bahasa.ts`, `src/desain/data/inggris.ts`, dan 16 file `src/desain/**`), termasuk toggle `ID | EN` di menu hamburger layar HP serta persistensi pilihan bahasa di browser.

### Hasil Verifikasi Nyata (v2 Dwibahasa `ID | EN`)

| Perintah | Status | Ringkasan |
|---|---|---|
| `npm run typecheck` | **LULUS** | `tsc --noEmit`, 0 error |
| `npx tsc --noEmit -p api/tsconfig.json` | **LULUS** | 0 error |
| `npm run lint` | **LULUS** | `eslint .`, 0 error (3 warning pre-existing di file lama) |
| `npm test` (`--maxWorkers=2`) | **LULUS** | 20 file, 106/106 tes lulus (termasuk 19 tes `src/desain/desain.test.tsx`) |
| `npm run build` | **LULUS** | `dist/` JS 173.95 kB gzip + chunk Globe 3D `mesin` 530.68 kB gzip, CSS 2.38 kB gzip |

### Tindak Lanjut Tim
- **Shilah (`S5` bag. 2):** proofread seluruh terjemahan di `src/desain/data/inggris.ts` & `src/desain/bahasa.ts` (konteks pelajar Indonesia tetap jelas untuk juri internasional), lengkapi `docs/proposal/riset.md`, dan ambil screenshot ID/EN di live URL.
- **Malik (`M5` bag. 2) & Alghifary (`A5` bag. 2):** deploy live URL Vercel + keputusan sambung/cut-off Neon (`api/**`) + tombol Keluar + QA 3 browser & HP asli (Globe 3D + toggle `ID | EN` menu mobile).

---

## Tugas `A5` (Bagian 1) — Integrasi `<ProfilePrompt />`, Perbaikan Kontras WCAG AA & Baseline `TEST_REPORT.md` (`🔵 SEDANG DIKERJAKAN`)

- **Tanggal:** 2026-12-29
- **Pemilik:** Alghifary
- **PR / Commit:** #16 (`4c59bc5`, merge lokal + resolusi 1 baris `docs/AI_USAGE.md`)

### Perubahan yang Diterapkan
1. **Integrasi & kebersihan komponen:** memasang `<ProfilePrompt />` pada `DossierPage.tsx` & `SquadsPage.tsx` + pembaruan tes (`href="/about"`); menghapus `opacity-90`/`opacity-85` pada `CostCalculator.tsx` & `VisaStamp.tsx` sehingga kontras WCAG AA ≥ 4.84:1; menambah `motion-reduce:transition-none`; menghapus properti mati `iconClass` (`SquadPodium.tsx`) dan export tak terpakai `buildDossierNumber` (`DossierCard.tsx`) sehingga warning ESLint turun `3 → 2`.
2. **Laporan QA awal (`docs/TEST_REPORT.md`):** matriks 3 browser × 4 lebar layar, checklist dok. 09, dan 12 baris tabel temuan → perbaikan pada rute v1.

### Hasil Verifikasi Nyata (Gabungan `main` v2 + `ID | EN` + PR #16)
- `npm run typecheck` + `api/tsconfig.json`: **LULUS** (`0` error)
- `npm run lint`: **LULUS** (`0` error, 2 warning pre-existing)
- `npm test`: **LULUS** (**20 file, 106/106 tes lulus**)
- `npm run build`: **LULUS**

### Sisa `A5` Bagian 2 (pada desain v2)
- Sambungkan `src/desain/rencana.ts` ↔ `api.me`/`api.updateMe` + tombol Keluar (`api.logout`), lalu perbarui `docs/TEST_REPORT.md` dengan hasil QA 3 browser + HP asli (Globe 3D + toggle `ID | EN` menu mobile) di live URL Vercel.

---

## Optimasi Performa Globe 3D, Loading Screen Portal & Footer Modern (`v2`)

- **Tanggal:** 2026-12-29
- **Catatan:** Mempercepat muat awal landing page (simulasi 4G: 12,4 detik → 2,6 detik), menambahkan loading screen portal dengan fallback 5 detik, memecah bundel per halaman (`React.lazy`), dan merombak footer global (`src/desain/komponen/Kaki.tsx`).

### Perubahan yang Diterapkan
1. **Optimasi aset & bundel Globe 3D:** pra-komputasi geometri 18 negara ke `public/globe/bentuk.bin` (324 KB) via `skrip/panggang-globe.mjs`; konversi tekstur bumi & poster ke WebP + `day-kecil.webp` (muat bertahap 4K di latar); hapus 6 file lama (`public/globe/*.jpg`, `public/gambar/poster.jpg`, `src/desain/globe/geo.json`); pindahkan `three-conic-polygon-geometry` ke `devDependencies`; code-splitting per halaman di `src/desain/Aplikasi.tsx` (chunk `mesin` turun **`530,68 kB → 131,87 kB` gzip**, `index` turun **`173,95 kB → 121,63 kB` gzip**).
2. **Loading screen portal (`src/desain/komponen/pembuka.ts`, `src/desain/globe/muat.ts`, `index.html`):** cincin portal mint/lila/koral mengikuti progres unduhan riil, transisi masuk saat siap, dan fallback buka halaman otomatis setelah 5 detik bila jaringan melambat.
3. **Footer modern (`src/desain/komponen/Kaki.tsx`):** wordmark besar `NomadScholar` interaktif mengikuti kursor, jam live 6 kota tujuan (klik langsung ke panduan negara), CTA checklist, navigasi, toggle bahasa, dan tombol kembali ke atas (tampil di semua halaman kecuali `/masuk`).

### Hasil Verifikasi Nyata (Optimasi Performa + Loading + Footer)

| Perintah | Status | Ringkasan |
|---|---|---|
| `npm install` | **LULUS** | Sinkron `package.json` (`three-conic-polygon-geometry` → `devDependencies`) |
| `npm run typecheck` + `api/tsconfig.json` | **LULUS** | 0 error |
| `npm run lint` | **LULUS** | 0 error, 2 warning pre-existing |
| `npm test` | **CATATAN (105/106)** | 19 file tim 87/87 LULUS + `desain.test.tsx` 18/19 LULUS; 1 tes lazy `/` (`desain.test.tsx:15`) melewati default timeout RTL `1000ms` di `1059ms` saat memuat chunk `Beranda` pertama kali (perlu `{ timeout: 4000 }`) |
| `npm run build` | **LULUS** | `index` 121,63 kB gzip, `mesin` 131,87 kB gzip, 10+ chunk halaman lazy (`Beranda` 8,39 kB gzip) |

### Catatan Pengujian Lanjutan (`A5` Bag. 2)
- Perbaiki timeout tes `findByRole('heading', { level: 1 }, { timeout: 4000 })` pada `src/desain/desain.test.tsx:15` agar cold-load `React.lazy()` untuk `/` tidak melebihi default `1000ms` di Windows.
- Uji kecepatan & rendering Globe 3D, loading screen portal, dan footer responsif di HP asli serta kondisi koneksi lambat/putus.

---

## Sistem Animasi Entrance Lintas Halaman (`v2`)

- **Tanggal:** 2026-12-29
- **Catatan:** Menambahkan sistem animasi masuk terpadu di seluruh halaman (`src/desain/komponen/animasiMasuk.ts`, `src/desain/gaya.css`, `Aplikasi.tsx`, `HalamanNegara.tsx`, `pembuka.ts`): judul naik dari balik garis (hero dimulai setelah portal loading selesai), kartu/daftar/FAQ/dokumen muncul bergantian (jeda 65ms), bendera & filter nge-pop, stempel paspor efek cap jatuh, batang progres & biaya memanjang saat terlihat, wordmark footer naik dari bawah, re-trigger saat ganti negara/tab, dan otomatis nonaktif pada `prefers-reduced-motion: reduce`.

### Hasil Verifikasi Nyata (Animasi Entrance)

| Perintah | Status | Ringkasan |
|---|---|---|
| `npm run typecheck` + `api/tsconfig.json` | **LULUS** | 0 error |
| `npm run lint` | **LULUS** | 0 error, 2 warning pre-existing |
| `npm test` (`--maxWorkers=2`) | **LULUS** | **20 file, 106/106 tes lulus** (termasuk 19/19 `desain.test.tsx`) |
| `npm run build` | **LULUS** | `dist/` terbundel bersih |

---

## Perbaikan UX Negara/Checklist/Tim, Kalkulator 15 Negara, Mobile 60 FPS & Meta OG per Halaman (`v2`)

- **Tanggal:** 2026-12-29
- **Catatan:** Menyelesaikan umpan balik pemakaian nyata (alur login pilih target negara, perbaikan sinkron dokumen Negara→Paspor, catatan isian otomatis di Checklist, tombol Keluar di Paspor, panduan & progres anggota Tim Belajar), mengintegrasikan kembali rumus Kalkulator Biaya Hidup buatan tim untuk 15 negara, menaikkan performa mobile (simulasi tanpa GPU: 4 → 60 FPS), serta menambahkan 5 gambar Meta OG per halaman + `apple-touch-icon.png` yang diinjeksi ke HTML statis saat build.

### Perubahan yang Diterapkan
1. **Alur Negara & sinkron Paspor (`HalamanNegara.tsx`, `Masuk.tsx`, `PerluAkun.tsx`, `rencana.ts`):** info tetap terbuka untuk tamu, pilih target wajib login dengan redirect balik otomatis; istilah "negara target" + penanda bendera target; perbaikan bug centang dokumen di Negara kini sinkron ke Paspor; tombol Keluar tersedia di Paspor.
2. **Checklist & Tim Belajar (`Checklist.tsx`, `DetailLangkah.tsx`, `Catatan.tsx`, `CaraKerja.tsx`, `pertanyaan.ts`, `TimBelajar.tsx`):** kotak tulis catatan otomatis per langkah (pertanyaan + contoh jawaban, wajib login); panduan cara kerja & progres anggota + langkah berikutnya pada Tim Belajar.
3. **Kalkulator Biaya Hidup (`HalamanBiaya.tsx`, `Kalkulator.tsx`, `biaya.ts`):** rute & menu Kalkulator + integrasi di tab Biaya Hidup menggunakan rumus `src/utils/cost.ts` buatan tim untuk 15 negara (RU & CO belum ikut karena data biaya belum lengkap).
4. **Optimasi Mobile & Globe (`Beranda.tsx`, `HalamanNegara.tsx`, `mesin.js`, `gaya.css`):** 1 globe di Beranda, globe utuh di atas + bar bendera 1 baris geser horizontal di Negara mobile, adaptive resolution & auto-pause idle render pada perangkat lemah (4 → 60 FPS di simulasi tanpa GPU).
5. **Meta OG per halaman (`public/og/*.jpg`, `public/apple-touch-icon.png`, `src/desain/data/meta.ts`, `skrip/meta-html.ts`, `vite.config.ts`):** 5 gambar 1200×630 (≤109 KB) untuk Beranda/Tentang, Negara, Checklist, Komunitas, dan Tim Belajar + X/Twitter card + judul tab per halaman + Apple Touch Icon.

### Hasil Verifikasi Nyata (UX + Kalkulator + Mobile 60 FPS + OG)

| Perintah | Status | Ringkasan |
|---|---|---|
| `npm run typecheck` + `api/tsconfig.json` | **LULUS** | 0 error |
| `npm run lint` | **LULUS** | 0 error, 3 warning non-blocking `react-refresh` |
| `npm test` (`--maxWorkers=2`) | **LULUS** | **20 file, 113/113 tes lulus** (`desain.test.tsx` 26/26, 24,86s) |
| `npm run build` | **LULUS** | `2,37s`; `HalamanNegara` 6,05 kB gzip, `Kalkulator` 28,62 kB gzip, `index` 126,47 kB gzip, `mesin` 132,39 kB gzip |

---

## Tiang Bendera 3D, Awan Melengkung & Globe 3D Interaktif Halaman Masuk (`v2`)

- **Tanggal:** 2026-12-29
- **Catatan:** Menambahkan 3 peningkatan visual Globe 3D berdasarkan masukan tim (`src/desain/komponen/BumiPutar.tsx`, `src/desain/globe/mesin.js`, `mesin.d.ts`, `src/desain/halaman/Masuk.tsx`, `gaya.css`, `inggris.ts`): tiang bendera 3D berkibar di ibu kota 17 negara, lapisan awan melengkung di sekeliling negara saat zoom (tanpa menutup pulau/label), dan globe 3D besar interaktif pada `/masuk` (dapat diputar mouse/sentuh/keyboard panah, otomatis mengarah ke negara target + menampilkan bendera, setengah bumi muncul dari bawah di layar HP), tetap 60 FPS dengan degradasi adaptif pada perangkat lemah.

### Hasil Verifikasi Nyata (Globe 3D Bendera, Awan & Halaman Masuk)

| Perintah | Status | Ringkasan |
|---|---|---|
| `npm run typecheck` + `api/tsconfig.json` | **LULUS** | 0 error |
| `npm run lint` | **LULUS** | 0 error, 3 warning non-blocking `react-refresh` |
| `npm test` (`--maxWorkers=2`) | **LULUS** | **20 file, 113/113 tes lulus** (`36,11s`) |
| `npm run build` | **LULUS** | `3,98s`; `Masuk` 4,12 kB gzip, `index` 126,55 kB gzip, `mesin` 135,17 kB gzip |

---

## Tugas `M5` & `S5` (Bagian 2 — Tuntas `✅ DISETUJUI HAMMAD`)

- **Tanggal:** 2026-12-29
- **Pemilik:** Malik Ibrahim (`M5` Bag. 2 PR #17 `a57c21a`, melengkapi PR #14) & Shilah (`S5` Bag. 2 PR #18 `e2fa800`, melengkapi PR #15)

### Perubahan yang Diterapkan
1. **`M5` Bag. 2 (PR #17):** verifikasi live URL `https://nomadscholar.vercel.app/` (9 rute mengembalikan HTTP 200 dengan `<title>` dan `og:image` per halaman di `https://nomadscholar.hammad.studio/og/*.jpg`), menambahkan tautan Live URL + 2 screenshot asli (`docs/screenshots/beranda-desktop-1280.png` & `beranda-mobile-375.png`) ke `README.md`.
2. **`S5` Bag. 2 (PR #18):** mengambil 40 screenshot full-page dari live URL (10 rute × ID/EN × 375px/1280px) + `docs/proposal/screenshots/MANIFEST.md`, serta menyusun `docs/proposal/riset.md` (3 masalah inti brief YEN + 2 pembanding resmi terverifikasi 29 Des 2026: Schoters by Ruangguru & AFS Indonesia).

### Status Lanjutan
- **`M5` ✅** → membuka **`M6`** (`🟡 SIAP DIKERJAKAN`: Proposal Bab 4–5 + edit video pitching).
- **`S5` ✅** → membuka **`S6`** (`🟡 SIAP DIKERJAKAN`: Proposal Bab 1–3, 6, 9–10 + gabung PDF + naskah video).
- **`H5`** tinggal menunggu **`A5` bag. 2** (Alghifary: QA live URL v2 & pembaruan `docs/TEST_REPORT.md`) untuk membuka `A6`.

---

## Animasi Portal Incursion + Pesawat & Kelengkapan 384 Foto Kampus (`v2`)

- **Tanggal:** 2026-12-29
- **Catatan:** Menindaklanjuti masukan Malik Ibrahim untuk membersihkan cincin permanen di pinggir bumi: portal kini hanya terbuka sementara saat bumi keluar lalu menutup menjadi bumi polos dengan pesawat kecil berjejak mengitari bumi, dilanjutkan animasi 3 bumi mendekat → tabrakan hancur menjadi kepingan berbatu → mengulang dengan jeda tenang 14 detik (batal otomatis saat user scroll/pilih negara; dilewati pada perangkat berat, 60 FPS di simulasi tanpa GPU). Seluruh 384 kampus kini memiliki foto (32 kampus kosong mendapat foto kampus asli, 25 sisanya memakai foto kota berlabel jelas, serta perbaikan 2 foto salah pasang pada Wonkwang & Hansung University).

### Hasil Verifikasi Nyata (Portal Incursion & 384 Foto Kampus)

| Perintah | Status | Ringkasan |
|---|---|---|
| `npm run typecheck` + `api/tsconfig.json` | **LULUS** | 0 error |
| `npm run lint` | **LULUS** | 0 error, 3 warning non-blocking `react-refresh` |
| `npm test` (`--maxWorkers=2`) | **LULUS** | **20 file, 113/113 tes lulus** (`desain.test.tsx` 26/26) |
| `npm run build` | **LULUS** | `dist/` terbundel bersih |

---

## Foto Ikonik 17 Negara, Bendera Berkibar & Kartu Kaca Halaman Masuk (`v2`, 30 Des)

- **Tanggal:** 2026-12-30
- **Catatan:** Mengganti latar maroon pemilih negara dengan 17 pasang foto ikonik Wikimedia Commons (`public/gambar/ikon/*{,-kecil}.webp`, 34 file lengkap nama tempat, fotografer & lisensi di `src/desain/data/ikon.ts` + `LatarNegara.tsx`), menaikkan baris bendera agar langsung terlihat di layar laptop, menambahkan animasi bendera berkibar (`BenderaKibar.tsx`), serta mengubah halaman `/masuk` menjadi kartu kaca transparan di atas Globe 3D layar penuh (`Masuk.tsx`, `BumiPutar.tsx`).

### Hasil Verifikasi Nyata (Foto Ikonik, Bendera Berkibar & Kartu Kaca)

| Perintah | Status | Ringkasan |
|---|---|---|
| `npm run typecheck` + `api/tsconfig.json` | **LULUS** | 0 error |
| `npm run lint` | **LULUS** | 0 error, 3 warning non-blocking `react-refresh` |
| `npm test` (`--maxWorkers=2`) | **LULUS** | **20 file, 113/113 tes lulus** |
| `npm run build` | **LULUS** | `dist/` terbundel bersih |

---

## Tugas `M6` (Bagian 1 — Proposal Bab 4 & Bab 5) (`🔵 SEDANG DIKERJAKAN`)

- **Tanggal:** 2026-12-30
- **Pemilik:** Malik Ibrahim
- **PR / Commit:** #19 (`b2eee06`)
- **Hasil:** Menyusun `docs/proposal/bab-04-fitur-teknologi.md` (pemetaan 5 fitur wajib brief, rincian 6 fitur utama v2, alasan 8 tech stack) dan `docs/proposal/bab-05-sitemap-arsitektur.md` (2 diagram Mermaid valid: sitemap 11 rute & arsitektur Browser SPA + Vercel/Neon, daftar rute, 5 karakteristik arsitektur) — siap digabung Shilah ke PDF final (`S6`). Sisa `M6` Bagian 2: edit video pitching ≤5 menit dan unggah ke YouTube publik.

---

<!-- Template entri berikutnya (Hammad salin saat memberi ACC):

## Tugas `XN` — <judul> (`✅ DISETUJUI HAMMAD`)
- **Tanggal:** 2026-12-..
- **Pemilik:** <nama>
- **PR / Commit:** #.. (`sha`)

### Perubahan yang Diterapkan
1. ...

### Hasil Verifikasi Nyata
| Perintah | Status | Ringkasan |
|---|---|---|
| `npm run typecheck` | LULUS | |
| `npm run lint` | LULUS | |
| `npm test` | LULUS | .. tes |
| `npm run build` | LULUS | |

### Keterbatasan yang Diketahui
- ...
-->
