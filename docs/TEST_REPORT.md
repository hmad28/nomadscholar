# Laporan Pengujian QA & Audit Anti-Slop (A5)

- **Tanggal:** 29 Desember 2026
- **Penguji:** Alghifary (State, Gamifikasi & Kualitas)
- **Branch:** `feat/alghifary-a5-qa`
- **Cakupan:** Integrasi `<ProfilePrompt />` di `DossierPage` & `SquadsPage`, audit anti-slop/unslop file milik Alghifary, uji build produksi otomatis (headless Chrome & Edge via CDP), dan penyusunan checklist QA `docs/09_CHECKLIST_FINAL_DAN_SUBMISSION.md`.
- **Acuan:** `docs/09_CHECKLIST_FINAL_DAN_SUBMISSION.md`, `DESIGN.md`, `docs/TASK_BOARD.md` (bagian `A5`), `docs/TEAM_WORKFLOW.md`.

---

## 1. Lingkungan Uji Aktual

| Komponen | Nilai Aktual |
| :--- | :--- |
| Sistem Operasi | Windows |
| Runtime | Node.js `v24.20.0` |
| Google Chrome | Terpasang (`HeadlessChrome/159.0.0.0`) — diuji otomatis via CDP terhadap bundle `dist/` |
| Microsoft Edge | Terpasang (`Edg/159.0.0.0`) — diuji otomatis via CDP terhadap bundle `dist/` |
| Mozilla Firefox | **Tidak terpasang** di perangkat ini (`BELUM DIUJI MANUAL`) |
| Playwright / `@playwright/test` | **Tidak terpasang** (tidak ada dependensi baru ditambahkan ke `package.json`) |
| Status Rute Lokal (`src/App.tsx`) | Aktif: `/explore`, `/tracks/:id`, `/dossier`, `/squads`, fallback 404 (`*`). Masih placeholder (**menunggu M5**): `/` (`HomeShellView`) dan `/about` (`RoutePlaceholderView`). |

> **Catatan Kejujuran QA:**
> - Tidak ada klaim `PASS` untuk browser **Firefox**, uji visual/keyboard manual manusia, atau rute **`/` (`HomePage`)**, **`/about` (`AboutPage`)**, dan **live URL Vercel** yang masih menunggu tugas `M5`.
> - Pengujian headless Chrome & Edge dijalankan pada build produksi (`dist/`) lokal melalui server HTTP statis SPA fallback dan WebSocket CDP bawaan Node.js v24.

---

## 2. Verifikasi Otomatis Lokal

| Perintah | Hasil | Ringkasan Output |
| :--- | :--- | :--- |
| `npm.cmd run typecheck` | **PASS** | `tsc --noEmit` keluar kode 0, 0 error |
| `npm.cmd run lint` | **PASS** | `eslint .` — 0 error, 2 warning (`react-refresh/only-export-components` di `VisaStamp.tsx:47` dan `AppContext.tsx:50`; turun dari 3 warning setelah unexport `buildDossierNumber` di `DossierCard.tsx`) |
| `npm.cmd test` | **PASS** | `vitest run` — **19 test files passed (19)**, **86 tests passed (86)** (durasi 17.01s) |
| `npm.cmd run build` | **PASS** | `dist/index.html` 1.10 kB (gzip 0.58 kB), `dist/assets/index-Dl_3plEw.css` 31.32 kB (gzip 6.29 kB), `dist/assets/index-CSrxZcaX.js` 407.01 kB (gzip 120.35 kB) |

### Uji Interaksi Otomatis Headless Chrome & Edge (`dist/`)

| Skenario Uji | Chrome `159.0.0.0` | Edge `159.0.0.0` | Firefox |
| :--- | :--- | :--- | :--- |
| `console.error` & `pageerror` di rute aktif (`/explore`, `/tracks/tech-jp-budget`, `/dossier`, `/squads`, `/tracks/tidak-ada`) | **PASS** (0 error) | **PASS** (0 error) | BELUM DIUJI MANUAL |
| Target sentuh `<main>` (`a`, `button`, `select`, `input`) ≥ 44px di 360/375/768/1280px | **PASS** (0 target < 44px) | **PASS** (0 target < 44px) | BELUM DIUJI MANUAL |
| `<ProfilePrompt />` tampil di `/dossier` & `/squads` dengan tautan `href="/about"` ("Isi profil") | **PASS** | **PASS** | BELUM DIUJI MANUAL |
| `CostCalculator` mode `EN` di 360px (`Budget`, `Normal`, `Comfortable`) tanpa overflow | **PASS** (`clientW: 88, scrollW: 88`, doc `360/360`) | **PASS** (`clientW: 88, scrollW: 88`, doc `360/360`) | BELUM DIUJI MANUAL |
| `/dossier`: centang 1 dokumen `GlobalChecklist` → `Readiness` naik `0% → 5%` → bertahan `5%` setelah `reload` | **PASS** (`0 → 5 → 5`) | **PASS** (`0 → 5 → 5`) | BELUM DIUJI MANUAL |
| `/squads`: gabung `Rinjani Rangers` → toast tampil → status `Squad kamu` bertahan setelah `reload` | **PASS** | **PASS** | BELUM DIUJI MANUAL |

---

## 3. Matriks Pengujian 3 Browser × 3 Viewport (+ Ekstra 360px)

Rute aktif yang diuji otomatis: `/explore`, `/tracks/tech-jp-budget`, `/dossier`, `/squads`, `/tracks/tidak-ada`.
Rute menunggu `M5`: `/` (`HomePage` penuh), `/about` (`AboutPage` penuh + `ProfileForm`), dan `<CultureCoach />` di `/tracks/:id`.

| Browser | 360px *(ekstra)* | 375px | 768px | 1280px |
| :--- | :--- | :--- | :--- | :--- |
| **Google Chrome** (`159.0.0.0`, headless CDP) | **PASS** rute aktif (`360/360`, 0 overflow, 0 error) · **MENUNGGU M5** untuk `/` & `/about` | **PASS** rute aktif (`375/375`, 0 overflow, 0 error) · **MENUNGGU M5** untuk `/` & `/about` | **PASS** rute aktif (`753/753`–`768/768`, 0 overflow, 0 error) · **MENUNGGU M5** untuk `/` & `/about` | **PASS** rute aktif (`1265/1265`–`1280/1280`, 0 overflow, 0 error) · **MENUNGGU M5** untuk `/` & `/about` |
| **Microsoft Edge** (`159.0.0.0`, headless CDP) | **PASS** rute aktif (`360/360`, 0 overflow, 0 error) · **MENUNGGU M5** untuk `/` & `/about` | **PASS** rute aktif (`375/375`, 0 overflow, 0 error) · **MENUNGGU M5** untuk `/` & `/about` | **PASS** rute aktif (`753/753`–`768/768`, 0 overflow, 0 error) · **MENUNGGU M5** untuk `/` & `/about` | **PASS** rute aktif (`1265/1265`–`1280/1280`, 0 overflow, 0 error) · **MENUNGGU M5** untuk `/` & `/about` |
| **Mozilla Firefox** | **BELUM DIUJI MANUAL** (tidak terpasang) | **BELUM DIUJI MANUAL** (tidak terpasang) | **BELUM DIUJI MANUAL** (tidak terpasang) | **BELUM DIUJI MANUAL** (tidak terpasang) |

*Catatan: nilai `clientWidth` `753` pada 768px dan `1265` pada 1280px adalah lebar viewport dikurangi scrollbar vertikal 15px di desktop Windows; tidak ada scrollbar horizontal (`scrollWidth === clientWidth`).*
*Pemeriksaan visual manual (tipografi, kontras di layar asli, urutan fokus Tab, serta `prefers-reduced-motion` aktif) tetap berstatus **BELUM DIUJI MANUAL**.*

---

## 4. Checklist Pengujian Teknis (`docs/09_CHECKLIST_FINAL_DAN_SUBMISSION.md`)

### 4.1 Pengujian Teknis

| # | Item Checklist dok. 09 | Status | Bukti / Catatan |
| :-: | :--- | :--- | :--- |
| 1 | Seluruh 6 halaman bisa dibuka tanpa error di Console (F12) | **MENUNGGU M5 (live URL)** | 4 rute aktif (`/explore`, `/tracks/:id`, `/dossier`, `/squads`) + 404 **PASS** 0 error di Chrome & Edge headless. `/` & `/about` masih placeholder menunggu `M5`. |
| 2 | Alur utama: Profil → Peta Peluang → Action Track → Centang → Claim Visa Stamp → Dossier → Gabung Squad | **MENUNGGU M5 (live URL)** | Setiap potongan rute aktif lulus unit test Vitest (86/86) & persistensi Dossier/Squad lulus di Chrome & Edge headless. Alur utuh dari `<HomePage />` & `<ProfileForm />` di `/about` menunggu `M5`. |
| 3 | Ganti bahasa (`ID \| EN`) menerjemahkan seluruh navigasi, heading, tombol, konten track, dan Culture Coach tanpa reload | **SEBAGIAN PASS / MENUNGGU S5 & M5** | `layout.test.tsx`, `i18n-culture.test.ts`, `CostCalculator.test.tsx`, `HomePage.test.tsx` lulus. Ditemukan 2 catatan S4 di `ProfileForm.tsx` (status `MENUNGGU SERAH TERIMA` ke Shilah di `S5`). |
| 4 | Culture Coach: pilih jawaban → umpan balik muncul, keyboard-accessible, mobile & desktop | **PASS (unit) / MENUNGGU M5 (live URL)** | Lulus di `culture.test.tsx` & `HomePage.test.tsx`. Integrasi ke `/` dan `/tracks/:id` menunggu `M5`. |
| 5 | Kalkulator Biaya Hidup menghitung akurat saat input diubah | **PASS** | `cost.test.ts` (5 tes), `CostCalculator.test.tsx` (5 tes), serta uji EN 360px di Chrome & Edge headless lulus tanpa `NaN`/overflow. |
| 6 | Readiness Score sesuai rumus dok. 03 (70% track + 30% dokumen) | **PASS** | `progress.test.ts` (14 tes), `DossierPage.test.tsx` (`0% → 5%`), dan uji Chrome/Edge headless (`0 → 5 → 5` setelah reload). |
| 7 | Proposal memuat tabel pemetaan fitur wajib brief → fitur NomadScholar | **PASS (halaman) / MENUNGGU S6 (PDF)** | Sudah tersedia di `AboutPage.tsx` (teruji di `AboutPage.test.tsx`); menunggu `M5` untuk rute `/about` dan `S6` untuk penyusunan PDF proposal. |
| 8 | Data tetap tersimpan setelah halaman di-refresh (`localStorage`) | **PASS** | `storage.test.ts`, `AppContext.test.tsx`, `TrackDetailPage.test.tsx`, plus verifikasi `reload` nyata di Chrome & Edge headless (`/dossier` checklist & `/squads` join). |
| 9 | Responsif di mobile (~375px) & desktop (~1280px+), nol horizontal scroll | **PASS (rute aktif) / MENUNGGU M5** | Terverifikasi 0 overflow pada 360px, 375px, 768px, 1280px di Chrome & Edge headless untuk seluruh rute aktif. `/` & `/about` penuh menunggu `M5`. |
| 10 | Berjalan lancar di Google Chrome, Microsoft Edge, dan Mozilla Firefox | **SEBAGIAN PASS / BELUM DIUJI MANUAL** | Chrome & Edge (headless CDP) **PASS** untuk rute aktif. **Firefox** belum terpasang → `BELUM DIUJI MANUAL`. |

### 4.2 Berkas Wajib Pengumpulan (Deadline 30 Des 2026)

| Berkas | Status |
| :--- | :--- |
| Proposal PDF (`IDNFEST_WEBDEV_FinalSubmission_NamaTim.pdf`, ≤30 hal.) | MENUNGGU TAHAP 6 (`S6`, `M6`, `A6`) |
| Surat Pernyataan Orisinalitas (bertanda tangan + meterai) | MENUNGGU TAHAP 6 (`H6`) |
| Link Repository Publik + `README.md` lengkap | MENUNGGU `M5` (live URL & screenshot) |
| Live URL Vercel (SPA rewrite `/tracks/:id`, dll.) | MENUNGGU `M5` |
| Video Pitching YouTube (publik, ≤5 menit) | MENUNGGU TAHAP 6 (`A6` rekam, `M6` edit) |

---

## 5. Audit Anti-Slop & Unslop (File Milik Alghifary)

File yang diaudit: `src/pages/DossierPage.tsx`, `src/pages/SquadsPage.tsx`, `src/components/dossier/{DossierCard,GlobalChecklist,ReadinessRing,VisaStamp}.tsx`, `src/components/squad/{SquadPodium,SquadRow}.tsx`, `src/components/track/CostCalculator.tsx`.

| Kriteria | Status | Bukti |
| :--- | :--- | :--- |
| Nol `any` & nol `as` tidak aman | **PASS** | Hanya `as const` literal di `SquadPodium.tsx` & `CostCalculator.tsx`. |
| Nol `dangerouslySetInnerHTML` / akses `localStorage` langsung | **PASS** | 0 temuan di seluruh 9 file. |
| Nol gradasi ungu, glassmorphism, glow, atau emoji sebagai ikon | **PASS** | Seluruh ikon memakai `lucide-react`; warna memakai token `tailwind.config.js`. |
| Nol label "AI" pada Culture Coach / buzzword / angka sosial palsu | **PASS** | Data peluang, squad, dan biaya hidup berlabel `Contoh` / `Estimasi contoh`. |
| Kontras WCAG AA (≥ 4.5:1) | **PASS** *(setelah perbaikan)* | Sebelumnya ditemukan FAIL pada `opacity-90` (`CostCalculator.tsx`) dan `opacity-85` (`VisaStamp.tsx`) — sudah diperbaiki (lihat Bagian 6). |
| Target sentuh ≥ 44px | **PASS** | Terverifikasi `smallTargets: []` di Chrome & Edge headless (360–1280px). |
| `focus-visible` jelas & `prefers-reduced-motion` | **PASS** | Global `:focus-visible` & `@media (prefers-reduced-motion: reduce)` di `src/index.css`; kelas `motion-reduce:transition-none` dilengkapi di `CostCalculator.tsx`. |
| Nol overflow horizontal di 360px/375px/768px/1280px | **PASS** | Terverifikasi via CDP di Chrome & Edge (termasuk tombol `"Comfortable"` di 360px mode `EN`). |

### Verifikasi Rasio Kontras WCAG AA (Token Utama & Perbaikan)

| Pasangan Warna | Rasio | Status |
| :--- | :---: | :---: |
| `ink` (`#0F172A`) di atas `surface` (`#FFFFFF`) | `17.85:1` | PASS |
| `ink-muted` (`#475569`) di atas `surface-muted` (`#F1F5F9`) | `6.92:1` | PASS |
| `white` di atas `navy` (`#0F2942`) | `14.83:1` | PASS |
| `amber-bright` (`#F59E0B`) di atas `navy-light` (`#173A5E`) | `5.42:1` | PASS |
| `amber-ink` (`#B45309`) di atas `amber-light` (`#FFFBEB`) — *setelah hapus opacity* | `4.84:1` | PASS *(sebelumnya `4.06:1` @90%, `3.75:1` @85%)* |
| `teal-ink` (`#0F766E`) di atas `teal-light` (`#F0FDFA`) — *setelah hapus opacity* | `5.25:1` | PASS *(sebelumnya `4.31:1` @90%, `3.95:1` @85%)* |
| `sky-dark` (`#1D4ED8`) di atas `sky-light` (`#EFF6FF`) | `6.16:1` | PASS |
| `white` di atas `sky` (`#2563EB`, tautan `ProfilePrompt`) | `5.17:1` | PASS |
| `white` di atas `red-700` (`#B91C1C`) | `6.47:1` | PASS |

---

## 6. Tabel Temuan → Perbaikan → Lokasi → Status

| # | Temuan | Perbaikan | Lokasi | Status |
| :-: | :--- | :--- | :--- | :--- |
| 1 | Ajakan profil masih inline (duplikasi) di Dossier & Study Squad; CTA `DossierPage` mengarah ke `/explore` dan `SquadsPage` ke `/dossier` (bukan form profil). | Ganti kartu inline dengan `<ProfilePrompt />` milik Shilah (mengarah ke `/about`), hapus import `UserCircle2` & `Link` tak terpakai, serta perbarui assertion tes. | `src/pages/DossierPage.tsx`, `src/pages/DossierPage.test.tsx`, `src/pages/SquadsPage.tsx`, `src/pages/SquadsPage.test.tsx` | **SELESAI** |
| 2 | Deskripsi status surplus/kurang memakai `opacity-90` → kontras `amber-ink`/`amber-light` turun ke **4.06:1** dan `teal-ink`/`teal-light` ke **4.31:1** (FAIL WCAG AA). | Hapus `opacity-90` sehingga kontras kembali **4.84:1** (amber), **5.25:1** (teal), **6.16:1** (sky). | `src/components/track/CostCalculator.tsx:555` | **SELESAI** |
| 3 | Tanggal selesai pada `VisaStamp` memakai `opacity-85` → kontras `amber-ink` turun ke **3.75:1** dan `teal-ink` ke **3.95:1** (FAIL WCAG AA). | Hapus `opacity-85` agar kontras tanggal stempel memenuhi ≥4.5:1 di semua kategori. | `src/components/dossier/VisaStamp.tsx:161` | **SELESAI** |
| 4 | `select` & 2 `input` di `CostCalculator` memakai `transition-colors` tanpa `motion-reduce:transition-none` (tidak konsisten dengan tombol/komponen lain). | Tambahkan `motion-reduce:transition-none` pada ketiganya. | `src/components/track/CostCalculator.tsx:332,413,445` | **SELESAI** |
| 5 | Properti `iconClass` pada `RANK_STYLE` didefinisikan namun tidak pernah digunakan (kode mati). | Hapus properti `iconClass` dari `RANK_STYLE`. | `src/components/squad/SquadPodium.tsx` | **SELESAI** |
| 6 | Warning ESLint `react-refresh/only-export-components` karena `buildDossierNumber` diekspor meski hanya dipakai internal. | Ubah menjadi fungsi internal (hapus `export`). Warning ESLint berkurang dari 3 → 2. | `src/components/dossier/DossierCard.tsx:28` | **SELESAI** |
| 7 | Warning ESLint `react-refresh/only-export-components` masih tersisa pada `getStampTilt` (diimpor `VisaStamp.test.tsx`) dan `AppContext` (`src/context/AppContext.tsx:50`). | Dibiarkan agar tidak mengubah `src/context/**` (dilarang di scope A5) dan tidak membuat file util baru di luar kebutuhan. | `src/components/dossier/VisaStamp.tsx:47`, `src/context/AppContext.tsx:50` | **TERBUKA (minor, non-blocking)** |
| 8 | Rute `/` masih merender `HomeShellView`, rute `/about` masih merender `RoutePlaceholderView` sehingga tautan `Isi profil` dari `<ProfilePrompt />` belum sampai ke `<ProfileForm />`. | Lihat Permintaan Serah Terima ke Malik (`M5`). | `src/App.tsx` | **MENUNGGU SERAH TERIMA (M5)** |
| 9 | `TrackDetailPage` belum memasang `<CultureCoach />`, `<PhraseList />`, dan `<ProfilePrompt />` (tindak lanjut `M5`). | Lihat Permintaan Serah Terima ke Malik (`M5`). | `src/pages/TrackDetailPage.tsx` | **MENUNGGU SERAH TERIMA (M5)** |
| 10 | `ProfileForm` memakai kondisi state lokal `language === 'id'` (tidak ikut berubah saat toggle Navbar) dan cast `as Language`; `AboutPage` kartu sub-tema belum selaras dengan dok. 01 bagian 4. | Lihat Permintaan Serah Terima ke Shilah (`S5`). | `src/components/profile/ProfileForm.tsx:46,73,130`, `src/pages/AboutPage.tsx:157-182` | **MENUNGGU SERAH TERIMA (S5)** |
| 11 | Tautan `<Link to="/about">` di `ProfilePrompt` belum memiliki kelas `focus-visible:outline` eksplisit seperti komponen `Button` (saat ini masih mengandalkan global `:focus-visible` di `src/index.css` dengan warna sky yang sama dengan latar tombol `bg-sky`). | Catatan penyempurnaan minor aksesibilitas untuk Shilah (opsional). | `src/components/profile/ProfilePrompt.tsx:41-46` | **MENUNGGU SERAH TERIMA (minor, S5)** |
| 12 | Mozilla Firefox belum terpasang di perangkat uji sehingga pengujian silang Firefox belum berjalan. | Lakukan checklist manual Bagian 8 sebelum PR final / pada `A6`. | Browser Firefox | **BELUM DIUJI MANUAL** |

---

## 7. Permintaan Serah Terima (Lintas Area)

### Untuk Malik Ibrahim (`M5`)
```text
Untuk: Malik Ibrahim
File: src/App.tsx, src/pages/TrackDetailPage.tsx, vercel.json
Butuh:
1) Sambungkan <HomePage /> ke rute "/" dan <AboutPage /> ke rute "/about" di src/App.tsx
   (saat ini tautan "Isi profil" dari <ProfilePrompt /> di Dossier & Squads masih menuju placeholder /about).
2) Pasang <CultureCoach />, <PhraseList />, dan <ProfilePrompt /> di src/pages/TrackDetailPage.tsx.
3) Tambah vercel.json (SPA rewrite ke index.html) dan deploy live URL untuk QA penuh lintas rute.
Alasan: Menyelesaikan integrasi 6 halaman wajib & membuka verifikasi live URL untuk A5/S5/H5.
```

### Untuk Shilah (`S5`)
```text
Untuk: Shilah
File: src/components/profile/ProfileForm.tsx, src/pages/AboutPage.tsx, src/components/profile/ProfilePrompt.tsx (opsional), docs/proposal/riset.md
Butuh:
1) Ganti kondisi state lokal language === 'id' di ProfileForm.tsx:46,73 dengan L(...) dari useApp() dan hapus cast "as Language" di baris 130.
2) Selaraskan 3 kartu sub-tema di AboutPage.tsx:157-182 dengan dok. 01 bagian 4 (Technology, Language, Leadership).
3) Opsional: tambahkan focus-visible outline kontras tinggi (mis. outline-navy) pada <Link to="/about"> di ProfilePrompt.tsx:43 karena latarnya sudah bg-sky.
4) Lengkapi wawancara nyata & nama pembanding di docs/proposal/riset.md sebelum S6.
Alasan: Menutup temuan i18n/konsistensi dari S4 dan meningkatkan kejelasan fokus keyboard.
```

---

## 8. Checklist Uji Cepat Manual (Sebelum PR Final & Pasca Deploy `M5`)

Centang langsung di perangkatmu pada **Google Chrome**, **Microsoft Edge**, dan **Mozilla Firefox** untuk ukuran **375px**, **768px**, dan **1280px**:

### Pra-cek Lokal (Saat Ini)
- [ ] Buka `/dossier` (tanpa profil) → pastikan kartu **Lengkapi profil penjelajahmu** tampil dan tombol **Isi profil** fokus jelas saat menekan `Tab`.
- [ ] Buka `/squads` (tanpa profil) → klik **Gabung squad** pada salah satu squad → pastikan toast muncul, XP naik, lalu **refresh** (F5) → status **Squad kamu** bertahan.
- [ ] Buka `/dossier` → centang beberapa dokumen `GlobalChecklist` → pastikan `ReadinessRing` langsung berubah, lalu **refresh** (F5) → angka bertahan.
- [ ] Buka `/dossier` → klik **Hapus data di perangkat ini** → coba **Batal** dulu (data aman), lalu ulangi dan **Ya, hapus data** → semua reset ke 0 XP & profil kosong.
- [ ] Buka `/tracks/tech-jp-budget` → ubah negara, gaya hidup, durasi, tunjangan → pastikan tidak ada `NaN` dan tampilan rapi di 375px (mode `ID` & `EN`).
- [ ] Uji keyboard `Tab` / `Shift+Tab` / `Enter` / `Space` di semua kontrol utama & pastikan animasi klaim `VisaStamp` berhenti saat OS mengaktifkan *Reduce motion*.
- [ ] Buka di **Mozilla Firefox** (375px, 768px, 1280px) dan cek Console (F12) nol error & nol scroll horizontal.

### Pasca Deploy `M5` (Live URL Vercel)
- [ ] Refresh langsung (F5) di `/`, `/explore`, `/tracks/tech-jp-budget`, `/dossier`, `/squads`, `/about` → tidak ada halaman 404 server.
- [ ] Jalankan alur demo penuh dari awal: isi profil di `/about` → klik negara di Peta Peluang (`/`) → filter `/explore` → buka `/tracks/:id` → uji Culture Coach → centang semua langkah → **Claim Visa Stamp** → cek `/dossier` (XP, stempel, Readiness) → gabung `/squads`.
- [ ] Toggle `ID | EN` di semua 6 halaman tanpa reload → pastikan seluruh heading, label, dan pesan error `ProfileForm` ikut berubah.
- [ ] Cek ulang Console (F12) di Chrome, Edge, dan Firefox: **0 error**.
